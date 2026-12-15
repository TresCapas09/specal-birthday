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
    pinCode: true,    // Set to false to turn off the 4-digit PIN lock screen
    candles: true     // Set to false to turn off the cake / blow-out candle screen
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
  // 2. GATE 1 — LOCK SCREEN
  // --------------------------------------------------------------------------
  lockScreen: {
    badge: "DELIVERY • DEC 16",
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
    songTitle: "Happy Birthday",
    // If this file is missing, the built-in lullaby plays automatically.
    audioFile: "./assets/audio/happy-birthday",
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
        "./assets/photos/random/IMG_1042.jpg",
        "./assets/photos/random/IMG_1065.jpg",
        "./assets/photos/random/IMG_1160.jpg",
        "./assets/photos/random/myday.jpg",
        "./assets/photos/random/IMG_1044.jpg",
        "./assets/photos/random/IMG_1178.jpg",
        "./assets/photos/random/IMG_1179.jpg",
        "./assets/photos/random/IMG_4321.jpg",
        "./assets/photos/random/IMG_4353.jpg",
        "./assets/photos/random/IMG_1053.jpg",
        "./assets/photos/random/IMG_1181.jpg",
        "./assets/photos/random/IMG_0736.jpg",
        "./assets/photos/random/IMG_1172.jpg",
      ],
      caption: "From post-oath-taking hangouts to endless 'asa ta mag kaon?' or 'asa ta mag laag?' loopsl; Ketkai, SM Downtown, and especially Ayala quietly became our favorite spot.",
      backNote:
        "Some of my favorite days with you happened right here in Ayala with zero grand plans. " +
        "Whether we're walking in circles deciding where to eat, sitting down talking for hours, seeing you laugh in person already makes my whole week. " +
        "Funny how a regular mall turned into a place full of my favorite memories, and we're still adding more to it today.",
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
    subtitle: "Five pocket letters for today or whenever you need a quick reminder that I'm always in your corner."
  },

  envelopes: [
    {
      id: "env-busy",
      label: "Open when our schedules get too busy",
      stamp: "SOON",
      salutation: "Hi Ziaaaaaa,",
      body: [
        "Between your new chapter as an RN and my final stretch of school stuff, there are definitely going to be weeks where our schedules don't line up easily.",
        "Whenever we miss a hangout or only get a few minutes to talk, just know you're still my favorite person to catch up with. Even a quick coffee run at Ketkai or a short call at the end of the day already makes my week."
      ],
      signOff: "See you on our next break"
    },
    {
      id: "env-duty",
      label: "Open when you're drained after duty, RN",
      stamp: "FOR MY RN",
      salutation: "Hey Nurse Zia,",
      body: [
        "Nurse Zia reporting for duty! 🫡🫡🫡",
        "If you're opening this after a heavy shift with zero social battery left, first of all, drink some water, sit down, and give yourself a break.",
        "Even on days that feel exhausting or thankless, the patience and care you bring to your work really matter. You don't have to reply with full sentences tonight. Just rest up, and message me whenever you wake up."
      ],
      signOff: "Proud of you, even on tough shifts"
    },
    {
      id: "env-pickmeup",
      label: "Open when you're having a slow or stressful day",
      stamp: "PICK-ME-UP",
      salutation: "Hellooo,",
      body: [
        "If today felt a little heavy, annoying, or just plain exhausting, take this as your reminder not to carry the whole day on your own.",
        "Take a breather, e hug permente si Lotso if you're at home, and message me if you want to vent or just get distracted with random stories. I'm always down to help turn a bad day around."
      ],
      signOff: "Cheering you up anytime."
    },
    {
      id: "env-career",
      label: "Open when you're nervous about a new step",
      stamp: "NEW CHAPTER",
      salutation: "Hey there Ziaa,",
      body: [
        "Whether you're prepping for hospital interviews, waiting on callbacks, or dealing with first-day jitters as a newly licensed RN, it's completely normal to feel nervous stepping into something unfamiliar.",
        "Just remember the exact same work ethic and grit that carried you through review season and the boards is already in you. You earned that license—take it one step at a time, and know I'm always rooting for you.",
        "Everybody makes mistakes sometimes, and sometimes those mistake can help us to grow better as a person to be in role with a good shape of heart just like you save other people."
      ],
      signOff: "Cheering for you always"
    },
    {
      id: "env-admire",
      label: "Open when you wonder why you're special to me",
      stamp: "ALWAYS",
      salutation: "Dear Zia.",
      body: [
        "It isn't just the big milestones, though watching you earn that RN title was unforgettable. It's your humor, how grounded and kind you are even when you're tired, and how effortless it feels just walking around and talking with you.",
        "From our first chats back on March 17 to courting you since September 1, getting to know you has easily been my favorite part of this year."
      ],
      signOff: "Grateful for you every day"
    }
  ],

  // Final birthday letter
  finalLetter: {
    dateLine: "December 16, 2026",
    greeting: "Happy Birthday, Zia Chloe,",
    paragraphs: [
      "Happy birthday Ziaaaaaaaaaaaaa! Looking back at how our 2026 went. From our very first chats on March 17 that quietly became my favorite daily routine, all the way to today. I'm honestly just really grateful you came into my life when you did.",
      "Watching you grind through review season made me admire your work ethic more than you know. Even when you were exhausted and buried in nursing reviewers, getting to sit across from you during quick coffee shop study dates or catch a short call at the end of the day already meant a lot to me. Seeing all those late nights finally pay off when you passed the boards and took your oath as Zia Chloe, RN was easily one of the best moments of my year. Super proud gyud ko nimo pirmi.",
      "Thank you for trusting me on September 1 and giving me the chance to court you. Whether it's that Lotso bear keeping you company at home, walking around sa Ayala for the hundredth time trying to decide where to eat, or playing ML, the simplest hangouts with you always beat any grand plan.",
      "As you start this new chapter as a newly licensed RN, I hope this year brings you good rest, fulfilling shifts, and plenty of reasons to smile. Ayaw kalimot ug pahuway ug tarong ha? You take care of everyone else so well, so make sure you take care of yourself too.",
      "Take things at your own pace, enjoy every bit of your day today, and know that I'm always right here cheering you on."
    ],
    closing: "Happy Birthday again, Zia.",
    signature: "James"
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
        photo: "./assets/photos/pics-of-her/before.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/after.jpg"
      },
      {
        photo: "./assets/photos/pics-of-her/3.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/2.jpg"
      },
      {
        photo: "./assets/photos/pics-of-her/IMG_0675.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/ice-cream.jpg"
      },
      {
        photo: "./assets/photos/pics-of-her/mirror.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/selfie.jpg"
      },
      {
        photo: "./assets/photos/pics-of-her/google.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/IMG_1046.jpg"
      },
      {
        photo: "./assets/photos/pics-of-her/second-to-last.jpg",
        date: " ",
        caption: " ",
        photo2: "./assets/photos/pics-of-her/last.jpg"
      },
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
      "Unlimited free refills!",
      "Well now, come on in. There's always room for one more hug.",
      "Strawberry department checking in: you're looking berry special today, Zia.",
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
