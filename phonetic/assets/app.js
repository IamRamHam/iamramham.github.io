(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const { sounds, notation } = window.PHONETIC_LESSON;
  const soundById = new Map(sounds.map(sound => [sound.id, sound]));
  const list = byId("sound-list");
  const detail = byId("sound-detail");
  const filterButtons = [...document.querySelectorAll(".filter")];
  const categories = [
    { id: "all", label: "すべて", sounds },
    { id: "vowel", label: "母音", sounds: sounds.filter(sound => sound.kind === "vowel") },
    { id: "consonant", label: "子音", sounds: sounds.slice(16) }
  ];
  const vowelGroups = [
    { label: "「ア」に似ている", sounds: sounds.slice(0, 6) },
    { label: "「イ」に似ている", sounds: sounds.slice(6, 8) },
    { label: "「ウ」に似ている", sounds: sounds.slice(8, 11) },
    { label: "二重母音", sounds: sounds.slice(11, 16) }
  ];
  let categoryId = "all";
  let selectedId = null;

  function setIcon(control, name) {
    control.querySelector("use").setAttribute("href", "#i-" + name);
  }

  function cardTitle(sound, part) {
    if (part === "sound") return "/" + sound.symbol + "/ の音を聴く";
    return sound.word + " を聴く";
  }

  function makeCard(sound) {
    const card = byId("sound-template").content.firstElementChild.cloneNode(true);
    card.dataset.id = sound.id;
    card.classList.add(sound.kind);
    card.classList.toggle("voiced", sound.voicing === "有声音");
    card.querySelector(".symbol-text").textContent = sound.symbol;
    card.querySelector(".example-ipa").textContent = "/" + sound.ipa + "/";

    const word = card.querySelector(".example-word");
    const offset = sound.word.indexOf(sound.highlight);
    if (offset >= 0) {
      const highlight = document.createElement("mark");
      highlight.textContent = sound.highlight;
      word.append(sound.word.slice(0, offset), highlight, sound.word.slice(offset + sound.highlight.length));
    } else {
      word.textContent = sound.word;
    }

    const tags = card.querySelector(".tags");
    const labels = sound.kind === "vowel"
      ? ["母音", vowelGroups.find(group => group.sounds.includes(sound)).label]
      : ["子音", sound.voicing];
    labels.forEach((label, index) => {
      const tag = document.createElement("span");
      tag.className = index === 0 ? "tag tag-kind" : "tag";
      tag.textContent = label;
      tags.append(tag);
    });
    const tips = card.querySelector(".card-tips");
    for (const line of sound.tips) {
      const span = document.createElement("span");
      span.textContent = line;
      tips.append(span);
    }
    return card;
  }

  function updateCategories() {
    for (const button of filterButtons) {
      const category = categories.find(item => item.id === button.dataset.category);
      button.querySelector("span").textContent = category.sounds.length;
      const active = category.id === categoryId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
  }

  function renderList() {
    const filtered = categories.find(category => category.id === categoryId).sounds;
    if (!filtered.some(sound => sound.id === selectedId)) {
      if (sample) stopSample();
      selectedId = null;
      detail.replaceChildren();
      detail.hidden = true;
    }
    list.replaceChildren(...filtered.map(sound => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sound-choice " + sound.kind;
      button.classList.toggle("voiced", sound.voicing === "有声音");
      button.dataset.id = sound.id;
      button.textContent = "/" + sound.symbol + "/";
      button.setAttribute("aria-label", "/" + sound.symbol + "/ の音を聴き、コツと例単語を表示");
      button.setAttribute("aria-controls", "sound-detail");
      button.setAttribute("aria-pressed", String(sound.id === selectedId));
      button.setAttribute("aria-expanded", String(sound.id === selectedId));
      return button;
    }));
    byId("list-count").textContent = filtered.length + " 音を表示";
    syncSampleButtons();
  }

  function chooseSound(id) {
    if (sample && sample.sound.id !== id) stopSample();
    selectedId = id;
    detail.replaceChildren(makeCard(soundById.get(id)));
    detail.hidden = false;
    for (const button of list.children) {
      const active = button.dataset.id === id;
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-expanded", String(active));
    }
    syncSampleButtons();
    const divider = byId("reader").getBoundingClientRect().top + window.scrollY;
    const target = divider - window.innerHeight;
    if (target > window.scrollY) {
      window.scrollTo({
        top: target,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
      });
    }
  }

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      categoryId = button.dataset.category;
      updateCategories();
      renderList();
    });
  }

  // Card audio is always either the isolated phoneme or the example word.
  const player = new Audio();
  let sample = null;

  function syncSampleButtons() {
    for (const card of detail.children) {
      const sound = soundById.get(card.dataset.id);
      const selected = sample?.sound === sound;
      card.classList.toggle("is-playing", selected);
      for (const control of card.querySelectorAll("[data-listen]")) {
        const active = Boolean(selected && sample.mode === control.dataset.listen);
        const label = active && control.dataset.listen === "word" ? "再生を停止" : cardTitle(sound, control.dataset.listen);
        control.classList.toggle("is-playing", active);
        control.setAttribute("aria-pressed", String(active));
        control.setAttribute("aria-label", label);
        control.title = label;
        if (control.dataset.listen === "word") {
          setIcon(control, active ? "stop" : "play");
          control.querySelector("span").textContent = active ? "停止" : "単語を聴く";
        }
      }
    }
  }

  function stopSample() {
    player.onended = null;
    player.onerror = null;
    player.pause();
    sample = null;
    syncSampleButtons();
  }

  function playSample(sound, mode, restart = false) {
    const same = sample?.sound === sound && sample.mode === mode;
    stopSample();
    if (same && !restart) return;
    if (speechMode !== "idle") stopReading(false, "英文の読み上げを停止しました。");
    byId("card-error").hidden = true;
    const selection = { sound, mode };
    sample = selection;
    syncSampleButtons();

    function failed() {
      if (sample !== selection) return;
      stopSample();
      const error = byId("card-error");
      error.textContent = "音声ファイルを再生できません。assets フォルダーを index.html と同じ場所に置いて開き直してください。";
      error.hidden = false;
    }
    function playPart(part) {
      player.onended = () => {
        if (sample !== selection) return;
        stopSample();
      };
      player.onerror = failed;
      player.src = "assets/" + part + "-" + sound.id + ".wav" + (part === "sound" ? "?v=recorded-1" : "");
      player.play().catch(failed);
    }
    playPart(mode === "word" ? "word" : "sound");
  }

  list.addEventListener("click", event => {
    const choice = event.target.closest(".sound-choice");
    if (choice) {
      chooseSound(choice.dataset.id);
      playSample(soundById.get(choice.dataset.id), "sound", true);
    }
  });
  detail.addEventListener("click", event => {
    const control = event.target.closest("[data-listen]");
    if (control) playSample(soundById.get(control.closest("article").dataset.id), control.dataset.listen, control.dataset.listen === "sound");
  });

  const input = byId("practice-text");
  const output = byId("ipa-output");
  const rate = byId("read-rate");
  const readButton = byId("read-play");
  const status = byId("speech-status");
  const synth = window.speechSynthesis;
  const supportsSpeech = Boolean(synth && window.SpeechSynthesisUtterance);
  const readerPlayer = new Audio();
  let cachedSpeech = null;
  let voices = [];
  let voice = null;
  let words = [];
  let currentWord = 0;
  let readingOrigin = null;
  let pausedWord = null;
  let speechMode = "idle";
  let run = 0;
  let utterance = null;
  let readEnd = 0;
  let backend = "device";
  let deviceFailed = false;
  let bundledFailed = false;
  let bundledPending = false;
  let progressFrame = 0;
  let readingSingle = false;
  let audioURL = null;
  let audioUnlocked = false;
  let startTimeout = 0;
  let startTimer = 0;
  const noVoiceMessage = "英語音声を利用できません。端末に英語（米国）の読み上げ音声を追加し、ブラウザーを開き直してください。";
  const tokenPattern = /[+\-＋－]?(?:[0-9０-９]{1,3}(?:[,，][0-9０-９]{3})+|[0-9０-９]+)(?:[.．][0-9０-９]+)?|(?:\p{Script=Latin}\.){2,}|\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:['’‘‐‑–-][\p{Script=Latin}\p{M}]+)*/gu;

  function message(text, error = false) {
    status.textContent = text;
    status.classList.toggle("has-error", error);
  }

  function readyMessage() {
    if (window.PhoneticFallback && !bundledFailed) message("同梱の米語音声 · オフライン");
    else if (voice && !deviceFailed) message("端末の音声 · " + voice.name);
    else message(noVoiceMessage, true);
  }

  function refreshVoices() {
    if (supportsSpeech) {
      voices = synth.getVoices();
      const english = voices.filter(candidate => candidate.localService && /^en(?:[-_]|$)/i.test(candidate.lang));
      const rank = candidate => (candidate.localService ? 2 : 0) + (/^en[-_]US/i.test(candidate.lang) ? 1 : 0);
      voice = english.sort((a, b) => rank(b) - rank(a))[0] || null;
    }
    if (speechMode === "idle") readyMessage();
  }

  function syncReaderControls() {
    const playing = speechMode === "playing";
    setIcon(readButton, playing ? "pause" : "play");
    readButton.querySelector("span").textContent = playing ? "一時停止" : speechMode === "paused" ? "続きから再生" : "読み上げる";
    readButton.disabled = !words.length || (!supportsSpeech && !window.PhoneticFallback);
    byId("read-start").disabled = !words.length;
    byId("read-stop").disabled = speechMode === "idle";
    output.classList.toggle("reading", playing);
  }

  function selectWord(index, reveal = false) {
    output.children[currentWord]?.removeAttribute("aria-current");
    currentWord = Math.max(0, Math.min(index, words.length - 1));
    if (words.length) output.children[currentWord]?.setAttribute("aria-current", "true");
    byId("word-position").textContent = words.length ? (currentWord + 1) + " / " + words.length + " 語" : "0 語";
    if (speechMode === "playing" || reveal) {
      const token = output.children[currentWord];
      if (token && output.scrollHeight > output.clientHeight) {
        const box = output.getBoundingClientRect();
        const activeBox = token.getBoundingClientRect();
        if (activeBox.bottom > box.bottom) output.scrollTop += activeBox.bottom - box.bottom + 8;
        if (activeBox.top < box.top) output.scrollTop += activeBox.top - box.top - 8;
      }
    }
  }

  function restoreReadingSelection() {
    if (readingOrigin !== null) selectWord(readingOrigin, true);
    readingOrigin = null;
    pausedWord = null;
  }

  function invalidateSpeech() {
    ++run;
    clearTimeout(startTimeout);
    clearTimeout(startTimer);
    cancelAnimationFrame(progressFrame);
    bundledPending = false;
    utterance = null;
    readerPlayer.onended = null;
    readerPlayer.onerror = null;
    readerPlayer.onplaying = null;
    readerPlayer.pause();
    readerPlayer.removeAttribute("src");
    readerPlayer.load();
    if (audioURL) URL.revokeObjectURL(audioURL);
    audioURL = null;
    if (supportsSpeech && (synth.speaking || synth.pending || synth.paused || speechMode !== "idle")) {
      synth.cancel();
      if (synth.paused) synth.resume();
    }
    speechMode = "idle";
  }

  function stopReading(rewind, text) {
    invalidateSpeech();
    restoreReadingSelection();
    if (rewind) selectWord(0);
    syncReaderControls();
    message(text);
  }

  function tokenAt(offset) {
    let low = 0;
    let high = words.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (words[mid].end <= offset) low = mid + 1;
      else high = mid;
    }
    return Math.min(low, words.length - 1);
  }

  function transcribe() {
    invalidateSpeech();
    readingOrigin = null;
    pausedWord = null;
    const text = input.value;
    words = Array.from(text.matchAll(tokenPattern), match => ({
      text: match[0], start: match.index, end: match.index + match[0].length
    }));
    const fragment = document.createDocumentFragment();
    words.forEach((word, index) => {
      const ipa = window.PhoneticDictionary.lookup(word.text, {
        previous: words[index - 1]?.text, next: words[index + 1]?.text
      });
      const token = document.createElement("button");
      token.type = "button";
      token.className = ipa ? "word-token" : "word-token unlisted";
      token.dataset.index = index;
      token.setAttribute("aria-label", word.text + "、" + (ipa ? "/" + ipa + "/" : "辞書未収録") + "。この単語を聴く");
      const en = document.createElement("span");
      en.lang = "en";
      en.className = "token-en";
      en.textContent = word.text;
      const pronunciation = document.createElement("span");
      pronunciation.className = "token-ipa";
      pronunciation.textContent = ipa ? "/" + ipa + "/" : "未収録";
      token.append(en, pronunciation);
      fragment.append(token);
    });
    if (!words.length) {
      const prompt = document.createElement("p");
      prompt.className = "output-prompt";
      prompt.textContent = text.trim() ? "英単語や数字を入力してください。" : "ここに発音記号が表示されます。";
      fragment.append(prompt);
    }
    output.replaceChildren(fragment);
    output.scrollTop = 0;
    selectWord(0);
    syncReaderControls();
    readyMessage();
  }

  function finishReading(id) {
    if (id !== run) return;
    invalidateSpeech();
    restoreReadingSelection();
    syncReaderControls();
    message(readingSingle ? "単語の再生が終わりました。" : "読み上げが終わりました。");
  }

  function failedReading(text) {
    invalidateSpeech();
    restoreReadingSelection();
    syncReaderControls();
    message(text, true);
  }

  function bundledAudio(text, sourceWords) {
    if (cachedSpeech?.text === text) return cachedSpeech.promise;
    const entry = { text, promise: null };
    entry.promise = window.PhoneticFallback.synthesizeTimed(text, 1, sourceWords).catch(error => {
      if (cachedSpeech === entry) cachedSpeech = null;
      throw error;
    });
    cachedSpeech = entry;
    return entry.promise;
  }

  // Unlock this same media element during the click, including on mobile.
  function unlockReaderAudio() {
    if (audioUnlocked) return;
    const bytes = new Uint8Array(204);
    const header = new DataView(bytes.buffer);
    const write = (offset, text) => [...text].forEach((char, i) => header.setUint8(offset + i, char.charCodeAt(0)));
    write(0, "RIFF"); header.setUint32(4, 196, true); write(8, "WAVEfmt ");
    header.setUint32(16, 16, true); header.setUint16(20, 1, true); header.setUint16(22, 1, true);
    header.setUint32(24, 8000, true); header.setUint32(28, 16000, true);
    header.setUint16(32, 2, true); header.setUint16(34, 16, true);
    write(36, "data"); header.setUint32(40, 160, true);
    const silence = URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }));
    readerPlayer.src = silence;
    readerPlayer.play().then(() => {
      audioUnlocked = true;
      if (readerPlayer.getAttribute("src") === silence) readerPlayer.pause();
      URL.revokeObjectURL(silence);
    }).catch(() => URL.revokeObjectURL(silence));
  }

  function readingText(index) {
    const end = readingSingle ? words[index].end : input.value.length;
    return input.value.slice(words[index].start, end).trimEnd();
  }

  async function playReaderBlob(blob, index, id, timings) {
    if (id !== run) return;
    if (audioURL) URL.revokeObjectURL(audioURL);
    audioURL = URL.createObjectURL(blob);
    readerPlayer.src = audioURL;
    readerPlayer.playbackRate = Number(rate.value);
    function followWords() {
      if (id !== run || speechMode !== "playing") return;
      let offset = 0;
      if (timings?.length) {
        let end = timings.length;
        while (offset + 1 < end) {
          const middle = Math.floor((offset + end) / 2);
          if (readerPlayer.currentTime >= timings[middle].start) offset = middle;
          else end = middle;
        }
      }
      if (currentWord !== index + offset) selectWord(index + offset);
      progressFrame = requestAnimationFrame(followWords);
    }
    readerPlayer.onplaying = () => {
      if (id !== run || speechMode !== "playing") return;
      selectWord(index);
      cancelAnimationFrame(progressFrame);
      followWords();
      message("読み上げ中 · 同梱の米語音声");
    };
    readerPlayer.onended = () => {
      if (id !== run) return;
      cancelAnimationFrame(progressFrame);
      finishReading(id);
    };
    readerPlayer.onerror = () => {
      if (id === run) failedReading("同梱音声を再生できません。assets フォルダーを確認して開き直してください。");
    };
    if (speechMode === "playing") await readerPlayer.play();
  }

  async function speakBundled(index, id) {
    if (!window.PhoneticFallback) {
      failedReading(noVoiceMessage);
      return;
    }
    bundledPending = true;
    try {
      const sourceWords = words.slice(index, readEnd).map(word => word.text);
      const result = await bundledAudio(readingText(index), sourceWords);
      if (id !== run) return;
      bundledPending = false;
      await playReaderBlob(result.blob, index, id, result.words);
    } catch (error) {
      if (id !== run) return;
      bundledPending = false;
      if (error.name === "AbortError" && speechMode === "paused") return;
      if (error.name !== "NotAllowedError" && voice && !deviceFailed) {
        bundledFailed = true;
        backend = "device";
        speakFrom(index, id);
        return;
      }
      failedReading(error.name === "NotAllowedError" ? "音声の準備ができました。もう一度「読み上げる」を押してください。" : "音声を作成できません。assets フォルダーを確認して開き直してください。");
    }
  }

  // Keep the remaining text in one recording or utterance. Replacing an
  // audio source after each word adds device-dependent loading gaps.
  function speakFrom(index, id) {
    if (id !== run || speechMode !== "playing") return;
    if (backend === "bundled") {
      speakBundled(index, id);
      return;
    }
    const offset = words[index].start;
    const part = new SpeechSynthesisUtterance(readingText(index));
    utterance = part;
    part.lang = voice?.lang || "en-US";
    if (voice) part.voice = voice;
    part.rate = Number(rate.value);
    const isCurrent = () => id === run && part === utterance;
    function useBundledVoice() {
      if (!isCurrent()) return;
      clearTimeout(startTimeout);
      utterance = null;
      deviceFailed = true;
      backend = "bundled";
      synth.cancel();
      message("同梱の米語音声を準備しています…");
      if (bundledFailed || !window.PhoneticFallback) {
        failedReading("音声を再生できませんでした。もう一度読み上げを開始してください。");
      } else {
        speakBundled(index, id);
      }
    }
    part.onstart = () => {
      if (!isCurrent()) return;
      clearTimeout(startTimeout);
      if (speechMode === "playing") {
        selectWord(index);
        message("読み上げ中" + (voice ? " · " + voice.name : ""));
      }
    };
    part.onboundary = event => {
      if (isCurrent() && speechMode === "playing" && event.name !== "sentence") {
        selectWord(Math.min(readEnd - 1, tokenAt(offset + event.charIndex)));
      }
    };
    part.onerror = useBundledVoice;
    part.onend = () => {
      if (!isCurrent()) return;
      clearTimeout(startTimeout);
      finishReading(id);
    };
    startTimeout = setTimeout(useBundledVoice, 6000);
    try {
      synth.speak(part);
    } catch {
      useBundledVoice();
    }
  }

  function startReading(index, wordOnly = false, origin = index) {
    if (!words.length) return;
    if (sample) stopSample();
    const replacing = speechMode !== "idle";
    invalidateSpeech();
    readingOrigin = origin;
    pausedWord = null;
    selectWord(index);
    refreshVoices();
    readEnd = wordOnly ? index + 1 : words.length;
    backend = window.PhoneticFallback && !bundledFailed ? "bundled" : voice && !deviceFailed ? "device" : "bundled";
    readingSingle = wordOnly;
    unlockReaderAudio();
    speechMode = "playing";
    syncReaderControls();
    message("読み上げを開始しています…");
    const id = run;
    if (replacing) startTimer = setTimeout(() => speakFrom(index, id), 45);
    else speakFrom(index, id);
  }

  readButton.addEventListener("click", () => {
    if (speechMode === "playing") {
      pausedWord = currentWord;
      speechMode = "paused";
      clearTimeout(startTimeout);
      clearTimeout(startTimer);
      if (backend === "bundled") readerPlayer.pause();
      else synth.pause();
      if (readingOrigin !== null) selectWord(readingOrigin, true);
      message("一時停止しました。");
      syncReaderControls();
    } else if (speechMode === "paused") {
      speechMode = "playing";
      selectWord(pausedWord ?? currentWord);
      pausedWord = null;
      if (backend === "bundled") {
        if (!bundledPending) {
          if (audioURL && !readerPlayer.ended) {
            const id = run;
            readerPlayer.play().catch(() => {
              if (id === run) failedReading("もう一度「読み上げる」を押してください。");
            });
          } else speakFrom(currentWord, run);
        }
      } else if (utterance && synth.paused) synth.resume();
      else speakFrom(currentWord, run);
      message("読み上げ中" + (voice ? " · " + voice.name : ""));
      syncReaderControls();
    } else {
      startReading(currentWord);
    }
  });
  byId("read-stop").addEventListener("click", () => stopReading(false, "読み上げを停止しました。"));
  byId("read-start").addEventListener("click", () => {
    if (speechMode === "playing") startReading(0);
    else stopReading(true, "先頭から読み上げられます。");
  });
  output.addEventListener("click", event => {
    const token = event.target.closest("button[data-index]");
    if (token) startReading(Number(token.dataset.index), true);
  });
  function chooseCaret() {
    if (!words.length) return;
    const index = tokenAt(input.selectionStart);
    if (index === currentWord && speechMode !== "paused") return;
    if (speechMode === "playing") startReading(index);
    else {
      if (speechMode === "paused") stopReading(false, "開始位置を変更しました。");
      selectWord(index);
    }
  }
  input.addEventListener("click", chooseCaret);
  input.addEventListener("keyup", event => {
    if (/^(Arrow|Home|End|Page)/.test(event.key)) chooseCaret();
  });
  input.addEventListener("select", () => {
    if (input.selectionStart !== input.selectionEnd) chooseCaret();
  });
  input.addEventListener("input", transcribe);
  byId("example-text").addEventListener("click", () => {
    input.value = "Listen to the sound of the rain.";
    input.focus();
    input.setSelectionRange(0, 0);
    transcribe();
  });
  function showRate() {
    const value = Number(rate.value);
    const label = (Number.isInteger(value * 10) ? value.toFixed(1) : value.toFixed(2)) + "×";
    byId("rate-value").textContent = label;
    rate.setAttribute("aria-valuetext", label.replace("×", "倍"));
  }
  rate.addEventListener("input", showRate);
  function applyRate() {
    showRate();
    if (backend === "bundled") readerPlayer.playbackRate = Number(rate.value);
    else if (speechMode !== "idle") {
      const index = pausedWord ?? currentWord;
      const origin = readingOrigin ?? index;
      const paused = speechMode === "paused";
      startReading(index, readingSingle, origin);
      if (paused) readButton.click();
    }
  }
  rate.addEventListener("change", applyRate);
  byId("reset-rate").addEventListener("click", () => {
    rate.value = 1;
    applyRate();
  });
  if (supportsSpeech) synth.addEventListener("voiceschanged", refreshVoices);
  window.addEventListener("pagehide", () => {
    stopSample();
    stopReading(false, "読み上げを停止しました。");
  });

  const navLinks = [...document.querySelectorAll(".nav-link")];
  let navFrame = 0;
  function updateNav() {
    const reading = byId("reader").getBoundingClientRect().top < window.innerHeight * .6;
    for (const link of navLinks) {
      const active = (link.hash === "#reader") === reading;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    navFrame = 0;
  }
  window.addEventListener("scroll", () => {
    if (!navFrame) navFrame = requestAnimationFrame(updateNav);
  }, { passive: true });
  byId("notation-note").textContent = notation;
  updateCategories();
  renderList();
  refreshVoices();
  transcribe();
  showRate();
  updateNav();
})();
