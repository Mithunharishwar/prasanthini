/* ============================================================================
   PRASANTHINI — MY FAVOURITE STORY
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Change a name, a date, a caption or a paragraph here and the whole website
   updates. Nothing else has to be touched. Keep the quotes and the commas.
   ========================================================================== */

window.STORY = {

  /* --------------------------------------------------------------- 00 · LOCK
     The private door in front of the whole story.

     ▸ Change `password` to something only you know, before you share the link.
       It is stored exactly as you type it, so spaces and capitals matter.
       While it is still the placeholder below, the page shows a setup warning —
       but only on your own computer (localhost), never on the live site.

     ▸ If the repository is public, anyone who opens js/config.js can read the
       password. For a password that isn't readable in the file, paste a SHA-256
       hash into `hash` instead and leave `password` empty. README §8 shows the
       one-line browser command that produces it.

     ▸ Set `enabled: false` to remove the door entirely.                        */
  lock: {
    enabled: true,
    password: "ammu1203",
    hash: "",                       // e.g. "9f2c…" — used instead of password when filled
    eyebrow: "Private · until the third of December",
    title: "A story called us",
    sub: "Someone made this for you. He will give you the word on your birthday.",
    placeholder: "the word",
    wrong: "That is not the word. Try once more.",
    hint: "",                       // optional clue, e.g. "the day we began"
    setupNote: "Setup · this is still the placeholder password in js/config.js"
  },

  /* ---------------------------------------------------------------- 01 · HER */
  her: {
    name: "Prasanthini",
    // Shown in the opening screen, exactly as written:
    nameUpper: "PRASANTHINI",
    turning: 21,
    // Birthday at 00:00 IST on 3 December 2026
    birthday: "2026-12-03T00:00:00+05:30",
    birthdayLabel: "December 3, 2026"
  },

  /* ---------------------------------------------------------- 02 · OUR STORY */
  us: {
    // 7 May 2024 — the day it all began
    start: "2024-05-07T00:00:00+05:30",
    startLabel: "MAY 07, 2024",
    // The sentence shown in Scene 02.
    durationLine: "2 YEARS, 6 MONTHS AND 26 DAYS OF US.",
    // Timezone used for every date and countdown on the site.
    timezone: "Asia/Kolkata",
    utcOffsetMinutes: 330
  },

  /* --------------------------------------------------------------- 03 · BRAND */
  identity: {
    title: "PRASANTHINI",
    subtitle: "My Favourite Story. My Beautiful Goddess. My Forever Person.",
    name: "A Story Called Us",
    tagline: "One beautiful girl. Two hearts. Countless memories. One story that I never want to end."
  },

  /* ------------------------------------------------------ 04 · OPENING SCREEN */
  intro: {
    lines: [
      "Somewhere in this beautiful world...",
      "Among billions of people...",
      "I found someone who became my favourite part of life."
    ],
    kicker: "HER NAME IS",
    name: "PRASANTHINI",
    identity: "A STORY CALLED US",
    made: "Made with all my love, especially for you.",
    button: "OPEN YOUR BIRTHDAY SURPRISE",
    hint: "Best experienced with sound on · headphones, if you can"
  },

  /* ------------------------------------------- 05 · SCENE 02 — THE BEGINNING */
  beginning: {
    scene: "Scene 02",
    kicker: "The day my favourite story began",
    title: "The Day My Favourite Story Began",
    date: "MAY 07, 2024",
    paragraphs: [
      "I don't know whether that day looked special to the rest of the world.",
      "But to me, it became one of the most meaningful dates in my life.",
      "Because that was the beginning of us.",
      "And ever since then, I've had someone incredibly special to call mine."
    ],
    timeline: [
      { date: "MAY 07, 2024", label: "Us — day one", note: "The day my favourite story began." },
      { date: "EVERY DAY SINCE", label: "You, beside me", note: "A thousand ordinary days that stopped being ordinary." },
      { date: "DEC 03, 2026", label: "Chapter 21", note: "The day the world got its most beautiful person, twenty-one years ago." }
    ],
    counterLabel: "our story, still being written"
  },

  /* --------------------------------------- 06 · SCENE 03 — PORTRAITS OF HER */
  portraits: {
    scene: "Scene 03",
    kicker: "The most beautiful girl in my world",
    title: "My Beautiful Prasanthini",
    photos: [
      {
        src: "assets/photos/portrait-01.jpg",
        alt: "Prasanthini, looking at the camera",
        caption: "To the most beautiful girl my eyes have ever seen.",
        note: "You never believe me when I say it. I'll keep saying it anyway."
      },
      {
        src: "assets/photos/portrait-02.jpg",
        alt: "Prasanthini in a yellow dress",
        caption: "To the innocent soul who makes my world a little more beautiful.",
        note: "There is a softness in you that the world doesn't deserve."
      },
      {
        src: "assets/photos/portrait-03.jpg",
        alt: "Prasanthini resting her cheek on her hand",
        caption: "To the girl who is more precious to me than words can explain.",
        note: "I have tried to write this line a hundred times. It never gets big enough."
      },
      {
        src: "assets/photos/portrait-04.jpg",
        alt: "Prasanthini smiling at the camera",
        caption: "To my beautiful goddess, Prasanthini.",
        note: "And to the way you have no idea how lovely you are."
      }
    ],
    closing: "I could fill this page with photographs and still not explain it. That's what you do to me."
  },

  /* ---------------------------------------- 07 · SCENE 04 — MEMORY GALLERY */
  gallery: {
    scene: "Scene 04",
    kicker: "Our little world of memories",
    title: "Every Photograph Is a Feeling",
    intro: "These are the pictures I keep going back to. Some are loud and joyful. Some are quiet. All of them are you.",
    quote: "Every photograph has a memory. Every memory has a feeling. And somehow, you are in all my favourite ones.",
    // Add `date` and `place` once you want them shown (e.g. "Oct 2025", "Kodaikanal").
    memories: [
      { src: "assets/photos/memory-01.jpg", caption: "A rose in your hand, and my whole world standing in a garden.", date: "", place: "" },
      { src: "assets/photos/memory-02.jpg", caption: "Cake, candles, and that smile of yours.", date: "", place: "" },
      { src: "assets/photos/memory-03.jpg", caption: "You always find the prettiest views. I was looking at one.", date: "", place: "" },
      { src: "assets/photos/memory-04.jpg", caption: "A little closer to the sky, a little closer to you.", date: "", place: "" },
      { src: "assets/photos/memory-05.jpg", caption: "Wherever the road goes, I'm okay as long as you're on it.", date: "", place: "" },
      { src: "assets/photos/memory-06.jpg", caption: "Sea breeze, and my favourite person.", date: "", place: "" },
      { src: "assets/photos/memory-07.jpg", caption: "The way you look at me — I hope that never changes.", date: "", place: "" },
      { src: "assets/photos/memory-08.jpg", caption: "Celebrations feel different when you're beside me.", date: "", place: "" },
      { src: "assets/photos/memory-09.jpg", caption: "Just us, being us.", date: "", place: "" },
      { src: "assets/photos/memory-10.jpg", caption: "Arms wide open, like the whole world is already yours.", date: "", place: "" },
      { src: "assets/photos/memory-11.jpg", caption: "Dressed up, and still the most beautiful person in the room.", date: "", place: "" },
      { src: "assets/photos/memory-12.jpg", caption: "Candid, unplanned, and somehow my favourite kind of photograph.", date: "", place: "" }
    ],
    finale: "Twelve photographs out of thousands. I'm not done collecting them, and I don't plan to be."
  },

  /* ------------------------------------------ 08 · SCENE 05 — 21 REASONS */
  reasons: {
    scene: "Scene 05",
    kicker: "One for every year of you",
    title: "21 Reasons Why I Love You",
    intro: "Twenty-one years of you, and I could have written a hundred. Open them one by one — that's how I found them.",
    items: [
      "The way you smile — it changes the temperature of my whole day.",
      "Your innocence. You see the world softly, and I want to protect that forever.",
      "The way you look at me when you think I'm not noticing.",
      "Your laugh. Especially the one you try to hide.",
      "How you turn an ordinary afternoon into something I want to remember.",
      "Your kindness, even to people who will never know your name.",
      "That little crease between your brows when you're concentrating.",
      "How beautiful you are without even trying. Especially then.",
      "The way you say my name when you're happy — and the way you say it when you're not.",
      "Your stubbornness. It's the same thing that makes you strong.",
      "How you remember the smallest things I mention once.",
      "The way you fit under my arm, like you were designed to be there.",
      "Your eyes. I have never found the right word, and I've stopped trying.",
      "How you make me want to be a better man without ever asking me to be.",
      "The silence we can share without it ever feeling empty.",
      "Your voice on the phone at the end of a long day.",
      "How you cry at things that move you, then pretend you didn't.",
      "The way you take care of the people you love, quietly.",
      "Your excitement over small things. It's contagious.",
      "That you chose me. Out of everyone. I still don't fully understand it.",
      "Because after all this time, you are still my favourite person to do nothing with."
    ],
    outro: "And if you gave me twenty-one more years, I'd find twenty-one hundred more."
  },

  /* ------------------------------------------- 09 · SCENE 06 — THE LETTER */
  letter: {
    scene: "Scene 06",
    kicker: "A letter from my heart",
    title: "If I Could Tell You One Thing...",
    salutation: "My Dearest Prasanthini,",
    paragraphs: [
      "Happy 21st Birthday, my beautiful girl.",
      "I honestly don't know where to begin, because sometimes even a thousand words don't feel enough to explain how special you are to me.",
      "From May 7, 2024, until today, you have become such a beautiful part of my life. What started as our journey together has given me memories, happiness and moments that I will always treasure.",
      "You are genuinely the most beautiful and innocent goddess I have ever met. It is not just your beauty that makes you special, but the person you are. There is something about you that makes you so precious to me, and I hope you never forget how wonderful you are.",
      "As you turn 21, I wish you endless happiness, success, good health, peace and all the beautiful things your heart dreams about.",
      "I wish I could collect every beautiful moment we've shared and give them to you as a birthday gift. Since I cannot do that, I made this little world for you, filled with our story and everything I wanted to tell you.",
      "Of all the beautiful things life has given me, meeting you is one of the things I will always be grateful for.",
      "I don't know what every chapter of our future will look like, but I know that I want to keep making beautiful memories with you.",
      "Keep smiling, keep shining and never stop being the beautiful Prasanthini I fell in love with."
    ],
    closing: "Happy Birthday, my goddess. You deserve the whole universe and more.",
    signature: "Forever your person,",
    signed: "Your Boy.",
    skip: "Show the whole letter",
    replay: "Read it again"
  },

  /* ----------------------------------------- 10 · SCENE 07 — THE BIRTHDAY */
  birthday: {
    scene: "Scene 07",
    kicker: "Her beautiful new beginning",
    title: "Chapter 21",
    subtitle: "Twenty-one candles. One wish. All of it yours.",
    prompt: "MAKE YOUR WISH, PRASANTHINI",
    wishing: "Close your eyes. Count with me.",
    message: "21 looks beautiful on you, Prasanthini.",
    message2: "May this chapter of your life bring you everything your beautiful heart deserves.",
    relight: "Light the candles again"
  },

  /* ------------------------------------------- 11 · SCENE 08 — THE GIFT */
  gift: {
    scene: "Scene 08",
    kicker: "Open your little surprise",
    title: "One Little Thing I Want You To Know...",
    hint: "Tap the box",
    message: [
      "If I had to choose again, among all the people in this world, I would still want to find you.",
      "I want more photographs, more laughter, more adventures, more memories and more birthdays with you.",
      "Thank you for being my favourite person."
    ]
  },

  /* ----------------------------------------- 12 · SCENE 09 — THE BALLOONS */
  wishes: {
    scene: "Scene 09",
    kicker: "Little wishes for my girl",
    title: "A Few Things I Wish For You",
    intro: "Six balloons. Six wishes. Pop them all — I mean every one.",
    resolved: "That's all six. And I mean every word of them.",
    items: [
      { label: "Happiness", wish: "I hope you laugh so often this year that you forget what a heavy day feels like." },
      { label: "Dreams", wish: "I hope you chase the things you're scared to say out loud — and I hope they're even better than you imagined." },
      { label: "Success", wish: "I hope your work gives you the recognition you deserve, and never takes the softness out of you." },
      { label: "Health", wish: "I hope you sleep well, eat on time, and stay as healthy as you are beautiful. Please take care of yourself for me." },
      { label: "Peace", wish: "I hope your mind is quiet when you need it to be, and that you never carry anything heavy alone." },
      { label: "Us", wish: "And I hope we keep choosing each other — on the easy days, and especially on the difficult ones." }
    ]
  },

  /* -------------------------------------------- 13 · SCENE 10 — MY VOICE */
  voice: {
    scene: "Scene 10",
    kicker: "My voice, just for you",
    title: "If My Words Could Hug You...",
    line: "Six minutes of me, just for you. I speak first, the way I'd say it if you were beside me — then every song, in the order I sang them, cleaned up and joined end to end.",
    // Put your recording in assets/voice/ and write its filename here.
    // Leave it empty and the page will gently say it's still coming.
    src: "assets/voice/for-ammu.mp3",
    emptyTitle: "This part is still being recorded.",
    emptyNote: "A little voice note is on its way. For now, read the letter again — it says the same things.",
    footnote: "Recorded at home, on my phone. Best with headphones, when the house is quiet."
  },

  /* ------------------------------------------ 14 · SCENE 11 — THE COUNTERS */
  counters: {
    scene: "Scene 11",
    kicker: "Counting our beautiful moments",
    title: "Time, While I'm With You",
    birthdayTitle: "Until your 21st birthday",
    birthdayDone: "HAPPY 21ST BIRTHDAY, PRASANTHINI",
    relationshipTitle: "And how long I've been lucky",
    units: { days: "days", hours: "hours", minutes: "minutes", seconds: "seconds" },
    relUnits: { years: "years", months: "months", days: "days", hours: "hours", minutes: "minutes" }
  },

  /* ---------------------------------------- 14b · SCENE 11b — OUR LITTLE FILM */
  film: {
    kicker: "Something that moves",
    titleLead: "Our Little",
    titleScript: "Film",
    lede: "Thirty seconds of us. The rose, the kneel, the beach, the way you hide your smile — because some things a photograph can't hold.",
    src: "assets/video/our-film.mp4",
    poster: "assets/video/our-film-poster.jpg",
    caption: "Sound on, my love",
    duration: "0:30",
    playLabel: "Watch our film"
  },

  /* ----------------------------------------------- 15 · FINAL — THE ENDING */
  finale: {
    scene: "Final scene",
    photo: "assets/photos/final.jpg",
    lines: [
      "Among all the stories in this world...",
      "I AM LUCKY THAT I GET TO LIVE MINE WITH YOU."
    ],
    birthdayLine: "Happy 21st Birthday, Prasanthini.",
    forever: "YOU WILL ALWAYS BE MY FAVOURITE PERSON.",
    closing: "Here's to our story, our memories and all the beautiful chapters waiting for us.",
    signoff: "With all my love.",
    replay: "REPLAY OUR STORY"
  },

  /* ------------------------------------------------------------- 16 · SOUND */
  music: {
    src: "assets/music/tamil-love-theme.wav",
    title: "A little Tamil theme for us",
    // Shown if the file above is missing:
    missing: "Add your song to assets/music/ and update js/config.js"
  },

  /* ----------------------------------------------------------- 17 · CREDITS */
  credits: {
    line: "Made by hand, with all my love — November 2026.",
    for: "For Prasanthini, on her 21st birthday."
  }
};
