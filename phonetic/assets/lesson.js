(() => {
  // The times point into the discussion of each sound in the original video.
  const vowels = [
    {
      id: "ae", symbol: "æ", group: "アに近い母音", readingSeconds: 80,
      word: "hat", ipa: "hæt", highlight: "a",
      tips: [
        "「ア」と「エ」の中間の音。",
        "日本語の「エ」の口に近い形で、「ア」を発音するイメージ。"
      ]
    },
    {
      id: "aa", symbol: "ɑ", group: "アに近い母音", readingSeconds: 120,
      word: "shot", ipa: "ʃɑt", highlight: "o",
      tips: [
        "日本語の「ア」とほとんど同じ。",
        "口を大きく開いて、喉の奥から声を出すイメージ。"
      ]
    },
    {
      id: "ao", symbol: "ɔ", group: "オに近い母音", readingSeconds: 160,
      word: "law", ipa: "lɔ", highlight: "aw",
      tips: [
        "「オ」よりちょっと「ア」に近い音。",
        "日本語の「オ」よりも少し口を開いて発音するイメージ。"
      ]
    },
    {
      id: "ax", symbol: "ə", group: "アに近い母音", readingSeconds: 200,
      word: "about", ipa: "əˈbaʊt", highlight: "a",
      tips: [
        "アクセントをつけない。",
        "脱力して弱く発音するイメージ。"
      ]
    },
    {
      id: "ah", symbol: "ʌ", group: "アに近い母音", readingSeconds: 240,
      word: "up", ipa: "ʌp", highlight: "u",
      tips: [
        "アクセントをつける。",
        "「ə」と比較し強く発音するイメージ。"
      ]
    },
    {
      id: "er", symbol: "ɝ", group: "Rを含む母音", readingSeconds: 270,
      word: "work", ipa: "wɝk", highlight: "or",
      tips: [
        "米語だと必ず「r」が続くときにしかでない。",
        "「ʌ」を口の前側で発音するイメージ。"
      ]
    },
    {
      id: "ih", symbol: "ɪ", group: "イに近い母音", readingSeconds: 320,
      word: "ship", ipa: "ʃɪp", highlight: "i",
      tips: [
        "「イ」と「エ」の中間の音。",
        "日本語の「イ」をよりも脱力して発音するイメージ。"
      ]
    },
    {
      id: "iy", symbol: "i", group: "イに近い母音", readingSeconds: 360,
      word: "sheep", ipa: "ʃip", highlight: "ee",
      tips: [
        "日本語の「イ」とほとんど同じ。",
        "日本語の「イ」よりほんの少し横に開くイメージ。"
      ]
    },
    {
      id: "uh", symbol: "ʊ", group: "ウに近い母音", readingSeconds: 400,
      word: "book", ipa: "bʊk", highlight: "oo",
      tips: [
        "「ウ」よりちょっと「オ」に近い音。",
        "喉の奥から出すイメージ。"
      ]
    },
    {
      id: "uw", symbol: "u", group: "ウに近い母音", readingSeconds: 440,
      word: "goose", ipa: "ɡus", highlight: "oo",
      tips: [
        "日本語の「ウ」とほとんど同じ。",
        "日本語の「ウ」よりほんの少し口をすぼめて発音するイメージ。"
      ]
    },
    {
      id: "eh", symbol: "ɛ", group: "エに近い母音", readingSeconds: 480,
      word: "bed", ipa: "bɛd", highlight: "e",
      tips: [
        "日本語の「エ」とほとんど同じ。",
        "日本語の「エ」より少し脱力して発音するイメージ。"
      ]
    },
    {
      id: "ay", symbol: "aɪ", group: "二重母音", readingSeconds: 520,
      word: "light", ipa: "laɪt", highlight: "igh",
      tips: [
        "アクセントがある場合「/a/」が伸びる。",
        "脱力した状態で、「アィ」と発音するイメージ。"
      ]
    },
    {
      id: "aw", symbol: "aʊ", group: "二重母音", readingSeconds: 550,
      word: "cloud", ipa: "klaʊd", highlight: "ou",
      tips: [
        "アクセントがある場合「/a/」が伸びる。",
        "脱力した状態で、「アゥ」と発音するイメージ。"
      ]
    },
    {
      id: "ey", symbol: "eɪ", group: "二重母音", readingSeconds: 570,
      word: "say", ipa: "seɪ", highlight: "ay",
      tips: [
        "長母音で発音しないように気を付ける。",
        "脱力した状態で、「エィ」と発音するイメージ。"
      ]
    },
    {
      id: "oy", symbol: "ɔɪ", group: "二重母音", readingSeconds: 600,
      word: "boy", ipa: "bɔɪ", highlight: "oy",
      tips: [
        "アクセントがある場合「/ɔ/」が伸びる。",
        "脱力した状態で、「オィ」と発音するイメージ。"
      ]
    },
    {
      id: "ow", symbol: "oʊ", group: "二重母音", readingSeconds: 630,
      word: "boat", ipa: "boʊt", highlight: "oa",
      tips: [
        "長母音で発音しないように気を付ける。",
        "脱力した状態で、「オゥ」と発音するイメージ。"
      ]
    }
  ];

  const consonants = [
    {
      id: "p", symbol: "p", group: "破裂音", voicing: "無声音", readingSeconds: 760,
      word: "pan", ipa: "pæn", highlight: "p",
      tips: [
        "無声音のため喉を震わせない。",
        "両唇を軽く閉じて息をためぱっと開くイメージ。"
      ]
    },
    {
      id: "b", symbol: "b", group: "破裂音", voicing: "有声音", readingSeconds: 770,
      word: "born", ipa: "bɔrn", highlight: "b",
      tips: [
        "有声音のため喉を震わせる。",
        "両唇を軽く閉じて息をためぱっと開くイメージ。"
      ]
    },
    {
      id: "t", symbol: "t", group: "破裂音", voicing: "無声音", readingSeconds: 810,
      word: "top", ipa: "tɑp", highlight: "t",
      tips: [
        "無声音のため喉を震わせない。",
        "日本語の「タ」を発音するときのように、舌先を上の前歯のすぐ奥につけて発音するイメージ。"
      ]
    },
    {
      id: "d", symbol: "d", group: "破裂音", voicing: "有声音", readingSeconds: 820,
      word: "down", ipa: "daʊn", highlight: "d",
      tips: [
        "有声音のため喉を震わせる。",
        "日本語の「タ」を発音するときのように、舌先を上の前歯のすぐ奥につけて発音するイメージ。"
      ]
    },
    {
      id: "k", symbol: "k", group: "破裂音", voicing: "無声音", readingSeconds: 860,
      word: "key", ipa: "ki", highlight: "k",
      tips: [
        "無声音のため喉を震わせない。",
        "日本語の「カ行」と同じ要領で、下の根元を上あごにつけて息をため開放するイメージ。"
      ]
    },
    {
      id: "g", symbol: "ɡ", group: "破裂音", voicing: "有声音", readingSeconds: 870,
      word: "get", ipa: "ɡɛt", highlight: "g",
      tips: [
        "有声音のため喉を震わせる。",
        "日本語の「カ行」と同じ要領で、下の根元を上あごにつけて息をため開放するイメージ。"
      ]
    },
    {
      id: "f", symbol: "f", group: "摩擦音", voicing: "無声音", readingSeconds: 900,
      word: "fly", ipa: "flaɪ", highlight: "f",
      tips: [
        "無声音のため喉を震わせない。",
        "上の前歯が下唇の内側に軽く触れる状態で摩擦を意識して発音するイメージ。"
      ]
    },
    {
      id: "v", symbol: "v", group: "摩擦音", voicing: "有声音", readingSeconds: 910,
      word: "view", ipa: "vju", highlight: "v",
      tips: [
        "有声音のため喉を震わせる。",
        "上の前歯が下唇の内側に軽く触れる状態で摩擦を意識して発音するイメージ。"
      ]
    },
    {
      id: "th", symbol: "θ", group: "摩擦音", voicing: "無声音", readingSeconds: 980,
      word: "bath", ipa: "bæθ", highlight: "th",
      tips: [
        "無声音のため喉を震わせない。",
        "上下の歯の間に少し隙間を作りそこに舌の先を軽く当て、その隙間から息を出すイメージ。"
      ]
    },
    {
      id: "dh", symbol: "ð", group: "摩擦音", voicing: "有声音", readingSeconds: 990,
      word: "that", ipa: "ðæt", highlight: "th",
      tips: [
        "有声音のため喉を震わせる。",
        "上下の歯の間に少し隙間を作りそこに舌の先を軽く当て、その隙間から息を出すイメージ。"
      ]
    },
    {
      id: "s", symbol: "s", group: "摩擦音", voicing: "無声音", readingSeconds: 1070,
      word: "slow", ipa: "sloʊ", highlight: "s",
      tips: [
        "無声音のため喉を震わせない。",
        "歯を閉じたい状態の上下の歯の隙間に舌の先を軽く当て、その隙間から息を出すイメージ。"
      ]
    },
    {
      id: "z", symbol: "z", group: "摩擦音", voicing: "有声音", readingSeconds: 1080,
      word: "zoo", ipa: "zu", highlight: "z",
      tips: [
        "有声音のため喉を震わせる。",
        "歯を閉じたい状態の上下の歯の隙間に舌の先を軽く当て、その隙間から息を出すイメージ。"
      ]
    },
    {
      id: "sh", symbol: "ʃ", group: "摩擦音", voicing: "無声音", readingSeconds: 1110,
      word: "brush", ipa: "brʌʃ", highlight: "sh",
      tips: [
        "無声音のため喉を震わせない。",
        "日本語の「シ」に近い要領で、舌を盛り上げて空気を出すイメージ。"
      ]
    },
    {
      id: "zh", symbol: "ʒ", group: "摩擦音", voicing: "有声音", readingSeconds: 1110,
      word: "vision", ipa: "ˈvɪʒən", highlight: "s",
      tips: [
        "有声音のため喉を震わせる。",
        "日本語の「シ」に近い要領で、舌を盛り上げて空気を出すイメージ。"
      ]
    },
    {
      id: "ch", symbol: "tʃ", group: "破擦音", voicing: "無声音", readingSeconds: 1180,
      word: "charge", ipa: "tʃɑrdʒ", highlight: "ch",
      tips: [
        "無声音のため喉を震わせない。",
        "「t」の舌のポジションから、「ʃ」を発音するイメージ。"
      ]
    },
    {
      id: "jh", symbol: "dʒ", group: "破擦音", voicing: "有声音", readingSeconds: 1190,
      word: "age", ipa: "eɪdʒ", highlight: "ge",
      tips: [
        "有声音のため喉を震わせる。",
        "「d」の舌のポジションから、「ʒ」を発音するイメージ。"
      ]
    },
    {
      id: "l", symbol: "l", group: "流音", voicing: "有声音", readingSeconds: 1270,
      word: "like", ipa: "laɪk", highlight: "l",
      tips: [
        "この発音は母音の前にある「light L」と母音の後にある「dark L」の２種類ある。※発音しているのは「light L」",
        "「light L」は舌先を上あごの裏側につけて発音するイメージ。「dark L」は必ずしもその裏側につけなくてもよい。"
      ]
    },
    {
      id: "r", symbol: "r", group: "流音", voicing: "有声音", readingSeconds: 1400,
      word: "right", ipa: "raɪt", highlight: "r",
      tips: [
        "喉の奥で発音し、少しガラガラした印象。",
        "舌を少し巻き盛り上がる状態をつくるイメージ。"
      ]
    },
    {
      id: "m", symbol: "m", group: "鼻音", voicing: "有声音", readingSeconds: 1490,
      word: "man", ipa: "mæn", highlight: "m",
      tips: [
        "鼻音という種類で発音すると鼻が振動する。",
        "両唇を軽く合わせた状態で喉を振動させるイメージ。"
      ]
    },
    {
      id: "n", symbol: "n", group: "鼻音", voicing: "有声音", readingSeconds: 1530,
      word: "nose", ipa: "noʊz", highlight: "n",
      tips: [
        "鼻音という種類で発音すると鼻が振動する。",
        "日本語の「ナ行」と同じ要領で、舌で上下の歯の隙間をふさぐイメージ。"
      ]
    },
    {
      id: "ng", symbol: "ŋ", group: "鼻音", voicing: "有声音", readingSeconds: 1610,
      word: "sing", ipa: "sɪŋ", highlight: "ng",
      tips: [
        "鼻音という種類で発音すると鼻が振動する。",
        "舌の奥で喉をふさいだ状態で「n」の発音をするイメージ。"
      ]
    },
    {
      id: "h", symbol: "h", group: "摩擦音", voicing: "無声音", readingSeconds: 1630,
      word: "help", ipa: "hɛlp", highlight: "h",
      tips: [
        "日本語の「ハ」に近い音。",
        "ただ喉に息がこすれるイメージ。"
      ]
    },
    {
      id: "y", symbol: "j", group: "半母音", voicing: "有声音", readingSeconds: 1670,
      word: "yellow", ipa: "ˈjɛloʊ", highlight: "y",
      tips: [
        "日本語の「ヤ」に近い音。",
        "舌が盛り上がり、空気の通る道が狭くなり、息が震えるイメージ。"
      ]
    },
    {
      id: "w", symbol: "w", group: "半母音", voicing: "有声音", readingSeconds: 1720,
      word: "way", ipa: "weɪ", highlight: "w",
      tips: [
        "口をすぼめて発音する。",
        "「ゥワ」と弾むような音を喉の奥から出すイメージ。"
      ]
    }
  ];

  window.PHONETIC_LESSON = {
    source: {
      author: "Atsueigo",
      title: "【永久保存版】たった30分で発音記号を完全攻略【速習まとめ】",
      url: "https://www.youtube.com/watch?v=Qe3EmiFWgGM",
      guideUrl: "https://knowledge.atsueigo.com/phonetics-basics/",
      durationSeconds: 1868
    },
    notation: "米国英語の表記です。動画の bed の /e/ はここでは /ɛ/、work の母音と R の組み合わせは /ɝ/ と書きます。sister の弱い語尾は /ɚ/ です。ˈ は主強勢、ˌ は副強勢を示します。",
    chapters: [
      { title: "ア・オに近い母音と R の響き", seconds: 70 },
      { title: "イ・ウ・エに近い母音", seconds: 300 },
      { title: "二重母音", seconds: 500 },
      { title: "子音と有声・無声のペア", seconds: 690 },
      { title: "L と R の舌の位置", seconds: 1240 },
      { title: "鼻から息を通す音", seconds: 1450 },
      { title: "H・Y・W の発音", seconds: 1630 }
    ],
    sounds: [
      ...vowels.map(sound => ({ ...sound, kind: "vowel", tags: ["母音", sound.group] })),
      ...consonants.map(sound => ({ ...sound, kind: "consonant", tags: ["子音", sound.group, sound.voicing] }))
    ]
  };
})();
