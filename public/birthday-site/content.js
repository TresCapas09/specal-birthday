/**
 * ============================================================================
 * ZIA CHLOE'S BIRTHDAY WEBSITE CONTENT FILE (content.js)
 * ============================================================================
 * This .js script contains the text and message to be inserted/replaced without
 * touching any of the HTML, CSS, or react components.
 *
 * HOW TO SWAP PHOTOS:
 * Put your real .jpg /.png /.webp photos inside `assets/photos/` and update
 * the `image` path below (or overwrite hero.jpg, march-17.jpg, etc. directly).
 *
 * HOW TO ADD YOUR SONG:
 * Drop an MP3 file at `assets/audio/bgm.mp3`! If no MP3 file is there yet,
 * the site automatically plays a warm built-in music-box lullaby while testing.
 * ============================================================================
 */

window.BIRTHDAY_CONFIG = {
  // --------------------------------------------------------------------------
  // 0. DEBUG / GATE SWITCHES (set to false to skip straight to the main page)
  // --------------------------------------------------------------------------
  gates: {
    pinCode: true,   // Set to false to turn off the 4-digit PIN lock screen
    candles: true    // Set to false to turn off the cake / blow-out candle screen
  },

  // --------------------------------------------------------------------------
  // 1. BASIC DETAILS & DATES
  // --------------------------------------------------------------------------
  recipientFullName: "Zia Chloe",
  recipientShortName: "Zia",
  nickname: "zia putot",
  credentialTitle: "RN",
  birthdayDateDisplay: "December 16, 2026",

  // ISO dates (YYYY-MM-DD) used for the milestone day counters
  dates: {
    metDate: "2026-03-17",        // Talking stage / when we met
    courtshipDate: "2026-09-01",  // Accepted courtship
    birthdayDate: "2026-12-16"    // Birthday celebration date
  },

  // --------------------------------------------------------------------------
  // 2. GATE 1 — LOCK SCREEN (0317 & 0901)
  // --------------------------------------------------------------------------
  lockScreen: {
    badge: "PRIVATE DELIVERY • DEC 16",
    title: "For Zia Only",
    subtitle: "Enter one of our 4-digit dates (MMDD) to open your birthday diary.",
    acceptedPins: {
      "0317": "March 17 — where our conversations began. Opening your surprise...",
      "0901": "September 1 — my favorite 'yes' of the year. Opening your surprise..."
    },
    wrongPinHints: [
      "Not quite! Try the day we started talking in March or September.",
      "Hint: Starts with 03 or 09!",
      "Almost there, RN!"
    ],
    manualHintText: "Clue: Either the day our talking stage started."
  },

  // --------------------------------------------------------------------------
  // 3. GATE 2 — INTERACTIVE BIRTHDAY CAKE & CANDLES INTRO
  // --------------------------------------------------------------------------
  candleIntro: {
    eyebrow: "BIRTHDAY WISH",
    title: "Close your eyes for a second and make a wish.",
    subtitle: "Tap the candles to blow them out, or turn on your mic and gently blow toward your phone.",
    wishSuccessText: "Happy Birthday, Zia Chloe! May every quiet wish you made tonight come true."
  },

  // --------------------------------------------------------------------------
  // 4. COZY MUSIC PLAYER
  // --------------------------------------------------------------------------
  music: {
    songTitle: "Cozy Birthday Note for Zia",
    // Drop your MP3 into assets/audio/bgm.mp3 — if missing, built-in lullaby plays automatically!
    audioFile: "./assets/audio/bgm.mp3",
    autoPlayAfterCandles: true
  },

  // --------------------------------------------------------------------------
  // 5. SECTION 1 — HERO GREETING
  // --------------------------------------------------------------------------
  hero: {
    badge: "DECEMBER 16 • HAPPY BIRTHDAY, RN",
    headline: "Happy Birthday Zia Chloe, RN!!!",
    leadParagraph:
      "I wanted to build something just for you, something you can open whenever you want a reminder of how deeply appreciated you are. " +
      "Today is all about celebrating you the Registered Nurse you worked so hard to become, and how grateful I am for the day I met you.",
    subNote: "Take your time. Just a small space made for you.",
    polaroidImage: "./assets/photos/oath-taking/RN.jpg",
    polaroidCaption: "My favorite birthday girl, RN",
    polaroidStamp: "DEC 16, 2026"
  },

  // --------------------------------------------------------------------------
  // 6. SECTION 2 — POLAROID SCRAPBOOK TIMELINE (March 17 -> Recent Favorites)
  // --------------------------------------------------------------------------
  timelineSection: {
    eyebrow: "OUR HIGHLIGHT REEL",
    title: "From March to Recent Favorites",
    subtitle: "Tap any Polaroid to zoom in and read the note written on the back."
  },

  timeline: [
    {
      id: "march-17",
      date: "March 17, 2026",
      tag: "Day One",
      title: "Where It All Started",
      image: "./assets/photos/march-17/meet-2.jpg",
      images: [
        "./assets/photos/march-17/meet-2.jpg",
        "./assets/photos/march-17/meet.jpg"
      ],
      caption: "What felt like an ordinary mid-March day quietly turned into my favorite plot twist of the year.",
      backNote:
        "Looking back, watching you lock in during review season notes everywhere, coffee on the table, made me admire your discipline long before the boards even happened." +
        " It all started with just a normal reply, and somehow talking to you quietly became the best part of my day.",
      sticker: "coffee",
      tilt: "-2.2deg"
    },
    {
      id: "getting-to-know",
      date: "Spring - Summer 2026",
      tag: "Talking Stage",
      title: "Late Replies & Review SZN",
      image: "./assets/photos/late-calls/IMG_0519.jpg",
      images: [
        "./assets/photos/late-calls/IMG_0519.jpg",
        "./assets/photos/late-calls/IMG_0553.PNG",
        "./assets/photos/late-calls/IMG_0983.PNG",
        "./assets/photos/late-calls/IMG_0826.jpg"
      ],
      caption: "Review season, study dates, late replies; you buried in nursing reviewers while I tried my best not to distract you.",
      backNote:
        "Honestly, even watching you lock in during review season made me respect your work ethic so much. " +
        "Even when your schedule was packed and you were exhausted, I was just happy to sit across from you with a coffee or sometimes with a short call and keep you company. " +
        "\n\nI always tried my best not to add to your stress, because seeing how hard you worked for that license made me want to support you properly. " +
        "Still super proud that all those late nights and long review days finally paid off.",
      sticker: "phone",
      tilt: "1.9deg"
    },
    {
      id: "sept-01",
      date: "September 1, 2026",
      tag: "Core Memory",
      featured: true,
      title: "The Day You Let Me Court You",
      image: "./assets/photos/sep-1/IMG_0680.jpg",
      // Add extra photos for this memory here (Prev/Next arrows appear automatically when 2+ photos are listed)
      images: [
        "./assets/photos/sep-1/IMG_0680.jpg",
        "./assets/photos/sep-1/IMG_0685.jpg",
        "./assets/photos/sep-1/IMG_0763.jpg",
        "./assets/photos/sep-1/IMG_0685.jpg",
      ],
      caption: "The day you finally let me court you properly. Easily the best start to any month.",
      backNote:
        "September 1 will always be one of my favorite days this year, Zia. " +
        "Thank you for trusting me and letting me court you at a pace that feels comfortable for you. " +
        "Even with everything going on in your schedule, getting to show up for you consistently has been my favorite part of the week. " +
        "\n \nP.S. Hope the Miniso Lotso bear I gave you that day is still doing its job keeping you company.",
      sticker: "strawberry", // tiny strawberry sticker on the corner of this Polaroid (remove this line to hide it)
      tilt: "-1.6deg"
    },
    {
      id: "rn-milestone",
      date: "2026 Milestone",
      tag: "Registered Nurse",
      title: "Oath-Taking tas RN NAAAAAAA!!!",
      image: "./assets/photos/oath-taking/IMG_1001.jpg",
      images: [
        "./assets/photos/oath-taking/IMG_1001.jpg",
        "./assets/photos/oath-taking/IMG_1003.jpg",
        "./assets/photos/oath-taking/RN.jpg",
        "./assets/photos/oath-taking/IMG_1008.jpg",
        "./assets/photos/oath-taking/IMG_1035.jpg",
      ],
      // Small label on the bottom right of a specific photo in the zoomed view
      imageCaptions: { "./assets/photos/oath-taking/IMG_1035.jpg": "after oath taking, a gift by yours truly" },
      caption: "Zia Chloe, RN. All those long review days and late nights finally paid off.",
      backNote:
        "Zia Chloe, RN. Seeing your name on the board results and watching you take your oath made me so proud of you. " +
        "I saw how much time, sleep, and effort you put into getting here, even on the days you were exhausted or second-guessing yourself. " +
        "You earned every bit of this milestone, and I'm really grateful I got to witness it.",
      sticker: "stethoscope",
      tilt: "2.1deg"
    },
    {
      id: "ketkai-hangouts",
      date: "Our Go-To Spot",
      tag: "Core Memory",
      title: "Ketkai Walks & Food Debates",
      image: "./assets/photos/random/IMG_1051.jpg",
      images: [
        "./assets/photos/random/IMG_1051.jpg",
        "./assets/photos/random/IMG_1177.jpg",
        "./assets/photos/random/IMG_1065.jpg",
        "./assets/photos/random/IMG_1160.jpg",
        "./assets/photos/random/myday.jpg",
        "./assets/photos/random/IMG_1044.jpg",
        "./assets/photos/random/IMG_1178.jpg",
        "./assets/photos/random/IMG_1179.jpg",
      ],
      caption: "Wandering around Ketkai, grabbing food, and realizing even the simplest errands feel special when you're beside me.",
      backNote:
        "It doesn't even have to be a grand plan — walking around Ketkai, debating where to eat, and making you laugh in person beats everything else.",
      sticker: "sneaker",
      tilt: "-2.0deg"
    }
  ],

  // --------------------------------------------------------------------------
  // 7. SECTION 3 — "OPEN WHEN..." DIGITAL ENVELOPES
  // --------------------------------------------------------------------------
  envelopesSection: {
    eyebrow: "POCKET LETTERS",
    title: "Open When...",
    subtitle: "Six little stationery envelopes you can revisit today or weeks after December 16."
  },

  envelopes: [
    {
      id: "env-bday",
      label: "Open first on December 16",
      stamp: "DEC 16",
      salutation: "Dearest Birthday Girl,",
      body: [
        "Happy, happy birthday, Zia Chloe! Before the day gets busy with greetings and notifications, I hope you take one deep breath and let yourself feel proud of how far you've come this year.",
        "You studied hard, passed the nursing boards, took your oath as an RN, and handled everything life threw at you with quiet grace. Today, you don't have to take care of anyone else — let today take care of you."
      ],
      signOff: "Cheering for you always"
    },
    {
      id: "env-duty",
      label: "Open when you're drained after duty, RN",
      stamp: "FOR MY RN",
      salutation: "Hey Nurse Zia,",
      body: [
        "If you're opening this with sore feet, tired eyes, and zero social battery left after a heavy shift — first of all, drink some water and sit down.",
        "Second, even on shifts that feel thankless or overwhelming, the patience and care you bring matter more than you realize. You don't even have to reply with full sentences tonight. Rest well; I'm right here whenever you wake up."
      ],
      signOff: "Proud of you, even on tough shifts"
    },
    {
      id: "env-overthinking",
      label: "Open when you're overthinking late at night",
      stamp: "BREATHE",
      salutation: "Hey Zia Chloe,",
      body: [
        "Pause for ten seconds and unclench your shoulders. Whatever your mind is trying to solve all at once tonight doesn't need to be figured out before sunrise.",
        "You never have to perform, rush, or have everything sorted out around me. Take things one gentle step at a time — and if you want company or just quiet reassurance, message me anytime."
      ],
      signOff: "Always in your corner"
    },
    {
      id: "env-asleep",
      label: "Open when you fell asleep before saying goodnight",
      stamp: "SLEEPYHEAD",
      salutation: "Good morning to my favorite early sleeper,",
      body: [
        "Let me guess: you woke up at 5 AM holding your phone, saw our unfinished chat from last night, and felt slightly guilty for knocking out mid-sentence again.",
        "Zero apologies needed! Honestly, knowing you got real rest makes me happy. Hope you slept peacefully, putot — tell me about your dream over coffee."
      ],
      signOff: "Zero goodnight penalties ever"
    },
    {
      id: "env-5050",
      label: "Open when you try to insist on 50/50",
      stamp: "OVERRULED",
      salutation: "Official Birthday Notice,",
      body: [
        "I know how independent and thoughtful you are (and how quickly you reach for your wallet every time we're out), which is actually one of the things I respect about you.",
        "Still, under Birthday & Courtship Law, your 50/50 privileges are temporarily suspended whenever I want to treat you. Let yourself be spoiled every once in a while — you deserve it completely."
      ],
      signOff: "Management (No refunds allowed)"
    },
    {
      id: "env-admire",
      label: "Open when you wonder why you're special to me",
      stamp: "ALWAYS",
      salutation: "Dear Zia Chloe,",
      body: [
        "It isn't just the big milestones — though watching you become an RN was unforgettable. It's your humor, your kindness when nobody's watching, the way you carry yourself, and how natural it feels just walking beside you.",
        "Since March 17, and especially since September 1, getting to know you has been the warmest part of my 2026."
      ],
      signOff: "Grateful for you every day"
    }
  ],

  // Final birthday letter
  finalLetter: {
    dateLine: "December 16, 2026",
    greeting: "Dear Zia Chloe,",
    paragraphs: [
      "Happy Birthday! Looking back at everything this year held for you — from our very first conversations around March 17, to watching you conquer the nursing boards and take your oath as a Registered Nurse, to September 1 when you allowed me to court you — 2026 has genuinely been unforgettable because you were in it.",
      "More than anything, I hope this new year of your life feels light, rewarding, and kind to you. As you step further into your journey as an RN, I hope you always remember to give yourself the same patience and care you give everyone else.",
      "Thank you for being exactly who you are — funny, hardworking, thoughtful, occasionally sleepy at 9 PM, and effortlessly worth every effort. No rush on anything ahead of us; I'm just really happy I get to walk alongside you and celebrate you today."
    ],
    closing: "Happy Birthday, Zia Chloe.",
    signature: "With a lot of care (and strictly no 50/50 today)"
  },

  // --------------------------------------------------------------------------
  // Mini Photo Diary: set enabled to false to remove the sticker entirely.
  // Edit, add, or remove pages here; no HTML or app.js changes needed.
  miniDiary: {
    enabled: true,
    showTitle: false,
    position: "letter-corner",
    pages: [
      {
        photo: "./assets/photos/march-17.jpg",
        date: "March 17, 2026",
        caption: "Our first little chapter",
        note: "An ordinary day, an unexpected conversation. Who knew March 17 would become a date I would keep coming back to?"
      },
      {
        photo: "./assets/photos/sept-01.jpg",
        date: "September 1, 2026",
        caption: "A yes, and a strawberry bear",
        note: "The day you let me court you—and a little Miniso Lotso found his way to you. Thank you for trusting me with this chapter."
      },
      {
        photo: "./assets/photos/rn-oath.jpg",
        date: "Your RN milestone",
        caption: "Two letters, so much hard work",
        note: "Zia Chloe, RN. Behind those letters are so many quiet efforts. I hope you always remember how much you have earned this moment."
      },
      {
        photo: "./assets/photos/ketkai.jpg",
        date: "Our everyday favorites",
        caption: "Nowhere special, just with you",
        note: "A walk around Ketkai, deciding what to eat, laughing at something silly. The little days deserve their own pages, too."
      },
      {
        photo: "./assets/photos/early-sleep.jpg",
        date: "The sleepy chapters",
        caption: "Goodnight, even mid-sentence",
        note: "Some conversations end with a goodnight. Ours sometimes end with you already asleep. No apologies needed, putot—rest is important."
      },
      {
        photo: "./assets/photos/dec-16.jpg",
        date: "December 16, 2026",
        caption: "A whole page just for you",
        note: "Happy birthday, Zia Chloe. May the next pages hold gentle days, good sleep, little adventures, and plenty of reasons to smile."
      }
    ]
  },

  // 10. LOTSO HUGGING BEAR CUTOUT (sits beside the final letter)
  // --------------------------------------------------------------------------
  lotso: {
    // Optional: put a transparent PNG cutout of her real Miniso Lotso at assets/photos/lotso-cutout.png
    // and set this to "./assets/photos/lotso-cutout.png". The default SVG is bundled locally.
    stickerImage: "./assets/photos/lotso-bear.svg",
    // How long (in ms) Lotso holds his raised-arm, closed-eye smiling hug before gliding back to idle
    hugHoldMs: 2800,
    caption: "P.S. Somebody from September 1st came to give you a birthday hug.",
    hint: "Tap for a birthday bear hug",
    lines: [
      "September 1st Miniso Lotso, reporting for December 16 hug duty!",
      "Sending one big post-duty bear hug for my favorite RN.",
      "Zero 50/50 on bear hugs either. Unlimited free refills!",
      "Well now, birthday girl, come on in. There's always room for one more hug.",
      "Strawberry department checking in: you're looking berry special today, Zia Chloe.",
      "These little paws were made for big birthday squeezes. Ready? One, two… hug!",
      "That's my happy-bear shuffle. A little music, a little wiggle, a whole lot of birthday cheer.",
      "Long duty? Park those tired feet right here. This teddy's on comfort patrol.",
      "I've been keeping your September 1 memory warm. Some gifts come with forever hugs.",
      "No sad faces at this birthday picnic. Just cake, strawberries, and a smile at your own pace.",
      "If you fall asleep before goodnight, I'll keep your birthday wishes company.",
      "One last squeeze before you go, Zia Chloe. Come back whenever you need a little softness."
    ]
  }
};
