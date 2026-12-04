/* Addis · "Four days for a simple yes" · v2: the voiceover script, one animated scene per shot
   acts = the nine beats of "Addis · Voiceover with pacing". wpm sets the rough cut's timing for the beat.
   lines = what the narrator says: [direction or null, words]. { pause: s } is a pause; k and t label it.
   moves = how the shot moves, timed in seconds from the shot's first frame: [from, to, what happens].
     Each shot lasts as long as its voiceover at its beat's pace, and its moves are fitted inside that time:
     the move times are the reference's own, and only holds are stretched or trimmed to meet the voice.
   cut: true = the music cuts out from this shot on.
   ref = the reference the A/B frames are rebuilt from (data only, not shown on the board). */
window.BOARD = {
  client: "Addis",
  version: "v2",
  title: "Four days for a simple yes",
  date: "3 December 2026",
  lede: "A film of about a minute, told by one narrator in nine beats. Each beat has its own pace. Each shot has an animated scene for its feeling. Press play for a rough cut of the scenes, timed to the voiceover, with the music. Or scroll through every shot.",
  music: { note: "Epidemic Sound. Play a track on its own, or press play on the cut and the last track you picked plays with it. The music cuts out at the hard stop in shot 12, as the script asks.", tracks: [
    { name: "Red Lights", by: "Lvly", bpm: 110, file: "assets/music-red-lights.mp3" },
    { name: "Problem Solver", by: "Auxjack", bpm: 88, file: "assets/music-problem-solver.mp3" }
  ] },
  acts: [
    { k: "Beat 1 · Calm", h: "A question walks in", p: "Slow, about 120 words a minute. Warm, almost a storybook.", day: 0, wpm: 120 },
    { k: "Beat 2 · Building", h: "Passed along", p: "Normal pace, about 150 words a minute, with a little impatience creeping in. Slow down slightly for the last line.", day: 0, wpm: 150 },
    { k: "Beat 3 · The held breath", h: "It waits", p: "The slowest line in the film, then a one second pause.", day: 0, wpm: 80 },
    { k: "Beat 4 · Chaos", h: "The trail goes cold", p: "Fast, 180 words a minute or more. Clipped, the pitch rising, the words tumbling.", day: 1, wpm: 190, gap: "Wednesday. No reply. The film skips it." },
    { k: "Beat 5 · Peak", h: "Found it", p: "The fastest line in the film. Breathless, with relief.", day: 3, wpm: 210 },
    { k: "Beat 6 · Hard stop", h: "Silence", p: "A full stop. One and a half seconds of silence, and the music cuts out too.", day: 3 },
    { k: "Beat 7 · The drop", h: "A day too late", p: "Slow, low and flat. No emotion. Then a one second pause.", day: 3, wpm: 110 },
    { k: "Beat 8 · Reflection", h: "Nobody knew who had it", p: "The slowest and quietest part. Each line stands on its own.", day: -1, wpm: 90 },
    { k: "Beat 9 · Reset", h: "Addis", p: "Calm, clean and confident, after a one second pause.", day: -1, wpm: 110 }
  ],
  films: {
    "01": "Seeklab SaaS explainer (Solair)",
    "02": "Backboard.io launch (Beliv8 Motion)",
    "04": "Doks AI ad (Zelios)",
    "05": "Google Vids intro (Google Workspace)",
    "06": "Google AI Mode montage (Google)",
    "08": "Wix Harmony launch (Wix)"
  },
  lotties: {
    "01": {"file": "assets/lottie/01.json", "t": "CALENDER", "by": "ADIOLOGY OFFICIAL", "url": "https://lottiefiles.com/animations/calender-rNXIBf0sSp", "feel": "A fresh week. Monday starts on the calendar."},
    "02": {"file": "assets/lottie/02.json", "t": "using mobile phone", "by": "BatMan", "url": "https://lottiefiles.com/animations/using-mobile-phone-zpKAugmnkE", "feel": "Curious. A question walks in."},
    "03": {"file": "assets/lottie/03.json", "t": "Hand scrolls the messages on the phone", "by": "Lina Chekhovich", "url": "https://lottiefiles.com/animations/hand-scrolls-the-messages-on-the-phone-cECPCsBR15", "feel": "Hopeful. The customer’s message lands in the chat."},
    "04": {"file": "assets/lottie/04.json", "t": "Two colleagues discussing work", "by": "Abdul Latif", "url": "https://lottiefiles.com/animations/two-colleagues-discussing-work-WuXB8kwjmn", "feel": "Unsure. Sales asks the Manager, who doesn’t know either."},
    "05": {"file": "assets/lottie/05.json", "t": "Online communication concept using laptop", "by": "Abdul Latif", "url": "https://lottiefiles.com/animations/online-communication-concept-using-laptop-FEpS2KaanW", "feel": "One more hop. The question moves to engineering."},
    "06": {"file": "assets/lottie/06.json", "t": "Sleep with dream", "by": "Aravinth", "url": "https://lottiefiles.com/animations/sleep-with-dream-CXcj4M64Ct", "feel": "Stillness. It is 3 a.m. and he is fast asleep."},
    "07": {"file": "assets/lottie/07.json", "t": "Waiting", "by": "Rouben Teh", "url": "https://lottiefiles.com/animations/waiting-8c9Mie72C8", "feel": "Waiting. The sand runs and nobody replies."},
    "08": {"file": "assets/lottie/08.json", "t": "calendar - woman", "by": "Facundo", "url": "https://lottiefiles.com/animations/calendar-woman-m230iVhRHe", "feel": "Time slipping. Tuesday ticks over."},
    "09": {"file": "assets/lottie/09.json", "t": "Vacant Chair", "by": "Alex", "url": "https://lottiefiles.com/animations/vacant-chair-1NconRJEiO", "feel": "Empty. Sam has gone, and the answer with him."},
    "10": {"file": "assets/lottie/10.json", "t": "Searching through list", "by": "Lily Drake", "url": "https://lottiefiles.com/animations/searching-through-list-b4uf7jPu9Z", "feel": "Digging. Old threads and old chats, one by one."},
    "11": {"file": "assets/lottie/11.json", "t": "success", "by": "Ryda Rashid", "url": "https://lottiefiles.com/animations/success-gHhycGlG5S", "feel": "Relief. They finally found it."},
    "12": {"file": "assets/lottie/12.json", "t": "Customer Service Support Agent Animation", "by": "Motion Pixels Studio", "url": "https://lottiefiles.com/animations/customer-service-support-agent-animation-U4L492UuRQ", "feel": "Done, at last. The reply goes out, in silence."},
    "13": {"file": "assets/lottie/13.json", "t": "Sad guy is walking", "by": "konstaner", "url": "https://lottiefiles.com/animations/sad-guy-is-walking-8qw9i9BtHa", "feel": "Loss. The customer had already walked away."},
    "14": {"file": "assets/lottie/14.json", "t": "clock", "by": "Sanni", "url": "https://lottiefiles.com/animations/clock-Fv8SWxnQ0j", "feel": "Time adds up. Four days for one answer."},
    "15": {"file": "assets/lottie/15.json", "t": "Idea with books", "by": "Nima", "url": "https://lottiefiles.com/animations/idea-with-books-eygCMl3mEC", "feel": "It was all written down. The answer was already there."},
    "16": {"file": "assets/lottie/16.json", "t": "two-people-thinking", "by": "bitsbytes", "url": "https://lottiefiles.com/animations/two-people-thinking-qbMGY1r20L", "feel": "Nobody knew. Everyone looks at everyone else."},
    "17": {"file": "assets/lottie/17.json", "t": "startup", "by": "Manthan Patel", "url": "https://lottiefiles.com/animations/startup-jKzqDyZv6m", "feel": "A fresh start. Addis, coming soon."}
  },
  shots: [
    /* Beat 1 · Calm */
    { a: 0, lines: [[null, "On Monday,"]],
      moves: [[0, 0.45, "“Monday” blurs in, a little large, and settles sharp"],
              [0.45, 1.25, "Holds while the narrator says “On Monday,” then a hard cut"]],
      ref: { f: "01", name: "Seeklab", scene: "S03", win: "7.17–7.63s in, hold to 8.17s (trimmed to fit 1.25s)" },
      fa: "Monday blurs in", fb: "Monday holds",
      ma: "assets/01a.jpg", mb: "assets/01b.jpg", sa: "Seeklab S03 · 7.17s", sb: "Seeklab S03 · 7.63s" },

    { a: 0, lines: [[null, "a question walked into the company."], { pause: 0.5 }],
      moves: [[0, 0.55, "Cut on “a question”: the card swings square to camera as the question starts typing"],
              [0.55, 0.85, "The last letters land: “Was the problem from March ever fixed?”"],
              [0.85, 3.75, "Holds through “…walked into the company.” and the half-second pause"]],
      ref: { f: "02", name: "Backboard", scene: "S01", win: "2.17–5.43s, hold stretched 0.5s" },
      fa: "The question types in", fb: "It holds",
      ma: "assets/02a.jpg", mb: "assets/02b.jpg", sa: "Backboard S01 · 2.67s", sb: "Backboard S01 · 3.03s" },

    { a: 0, lines: [[null, "A customer wanted to know if the problem from March was ever fixed."]],
      moves: [[0, 0.5, "The chat composer settles in"],
              [0.5, 5.0, "The customer’s message types at about 13 letters a second and wraps to a second line, keeping pace with the narrator"],
              [5.0, 5.6, "The cursor moves to send and clicks"],
              [5.6, 6.75, "Sent. Holds as the line ends on “…was ever fixed.”"]],
      ref: { f: "08", name: "Wix Harmony", scene: "S06", win: "18.00–22.00s, typing slowed to 13 chars/s (the references type at 12–18)" },
      fa: "The customer types", fb: "Sent to support",
      ma: "assets/03a.jpg", mb: "assets/03b.jpg", sa: "Wix Harmony S06 · 19.80s", sb: "Wix Harmony S06 · 21.64s" },

    /* Beat 2 · Building */
    { a: 1, lines: [[null, "Sales didn’t know, so they asked a manager."]],
      moves: [[0, 0.5, "The hand clicks the bubble holding Sales and the Manager"],
              [0.5, 1.4, "Holds on the two of them"],
              [1.4, 2.7, "The thread scrolls up and the Manager’s reply comes into focus, on “so they asked a manager.”"],
              [2.7, 3.45, "Holds on the reply"]],
      ref: { f: "05", name: "Google Vids", scene: "S18", win: "49.88–52.55s, end hold 0.75s" },
      fa: "Sales tags the Manager", fb: "The Manager isn’t sure either",
      ma: "assets/04a.jpg", mb: "assets/04b.jpg", sa: "Google Vids S18 · 49.88s", sb: "Google Vids S18 · 52.55s" },

    { a: 1, lines: [[null, "He didn’t either, so he asked engineering."]],
      moves: [[0, 0.4, "The composer settles under the selected Engineer and the cursor clicks into the field"],
              [0.4, 1.0, "“did we fix this?” types in"],
              [1.0, 1.2, "The cursor goes to send"],
              [1.2, 3.05, "Holds on send through “…so he asked engineering.”"]],
      ref: { f: "08", name: "Wix Harmony", scene: "S21", win: "48.96–51.12s, hold stretched 0.9s" },
      fa: "The DM opens", fb: "Sent to engineering",
      ma: "assets/05a.jpg", mb: "assets/05b.jpg", sa: "Wix Harmony S21 · 49.36s", sb: "Wix Harmony S21 · 50.92s" },

    { a: 1, wpm: 135, lines: [["Slower", "But the engineer was asleep, because it was 3 a.m. where he lived."]],
      moves: [[0, 2.1, "“Engineer is Asleep” types in and the glass clock rises under it, the engineer asleep in its face. Its hands sweep as the view drops to the unread chat, over “But the engineer was asleep,”"],
              [2.1, 2.7, "The hands settle on 3:00 and the headline adds “It’s 3 a.m.”"],
              [2.7, 6.0, "Holds on 3:00 as the narrator slows: “because it was 3 a.m. where he lived.”"]],
      ref: { f: "02", name: "Backboard", scene: "S03", win: "7.03–9.73s sweep and settle, hold stretched to 3.3s" },
      fa: "The hands sweep", fb: "3:00, asleep",
      ma: "assets/06a.jpg", mb: "assets/06b.jpg", sa: "Backboard S03 · 8.30s", sb: "Backboard S03 · 9.73s" },

    /* Beat 3 · The held breath */
    { a: 2, lines: [[null, "So the question… waited."], { pause: 1 }],
      moves: [[0, 0.5, "Cut in close on the Manager’s message: the question, and the man by the hourglass. The thread pulls back quickly"],
              [0.5, 1.2, "It keeps easing back until the chat window sits small on the grey grid, empty under the message"],
              [1.2, 3.65, "Holds. No reply comes. Only the sand runs and he checks his phone, under the slowest line in the film"],
              [3.65, 4.65, "A second of quiet. Hard cut to Tuesday"]],
      ref: { f: "07", name: "Lovio", scene: "S03", win: "7.32–8.52s pull-back (its reply left out), hold stretched to 3.65s" },
      fa: "The question waits", fb: "Still unread",
      ma: "assets/07a.jpg", mb: "assets/07b.jpg", sa: "Lovio S03 · 7.32s", sb: "Lovio S03 · 8.52s" },

    /* Beat 4 · Chaos */
    { a: 3, lines: [[null, "On Tuesday, he pointed to Sam."]],
      moves: [[0, 0.45, "“Tuesday” blurs in, the same move as Monday, on “On Tuesday,”"],
              [0.45, 1.0, "Holds"],
              [1.0, 1.8, "Whips down into a cloud of names in depth. “Sam” lands sharp in the middle, on “he pointed to Sam.”"],
              [1.8, 2.15, "Holds"]],
      ref: { f: "01", name: "Seeklab", scene: "S03", win: "7.17–9.03s, the whole scene" },
      fa: "Tuesday", fb: "He points to Sam",
      ma: "assets/08a.jpg", mb: "assets/08b.jpg", sa: "Seeklab S03 · 7.63s", sb: "Seeklab S03 · 8.97s" },

    { a: 3, lines: [[null, "But Sam had left the company, and the answer seemed to have left with him."]],
      moves: [[0, 0.7, "“Sam · Engineer” swings in from an angle and settles, on “But Sam”"],
              [0.7, 1.8, "“Engineer” is struck through and “left the company” slides in after it, as the narrator says it"],
              [1.8, 5.0, "Holds through “…and the answer seemed to have left with him.”"]],
      ref: { f: "02", name: "Backboard", scene: "S19", win: "61.10–63.40s (“Integrating in months minutes”), hold stretched" },
      fa: "Sam · Engineer", fb: "Left the company",
      ma: "assets/09a.jpg", mb: "assets/09b.jpg", sa: "Backboard S19 · 61.57s", sb: "Backboard S19 · 63.40s" },

    { a: 3, lines: [[null, "So the question went digging. Old threads. Old chats. Four hundred and twelve messages deep."]],
      moves: [[0, 0.6, "The search page fades up, the March problem in its field, on “So the question went digging.”"],
              [0.6, 0.9, "Holds"],
              [0.9, 2.5, "The page tilts slowly in depth as old threads and old chats stack up"],
              [2.5, 4.6, "Holds on the count, 412 messages, as the narrator says it"],
              [4.6, 5.0, "The page dims away"]],
      ref: { f: "01", name: "Seeklab", scene: "S14", win: "57.27–61.37s, hold stretched 0.9s" },
      fa: "Digging", fb: "412 messages deep",
      ma: "assets/10a.jpg", mb: "assets/10b.jpg", sa: "Seeklab S14 · 57.90s", sb: "Seeklab S14 · 60.43s" },

    /* Beat 5 · Peak */
    { a: 4, lines: [[null, "On Thursday, it found the answer! Fixed, back in April."]],
      moves: [[0, 0.45, "“Thursday” blurs in, the same move as Monday and Tuesday, on “On Thursday,”"],
              [0.45, 0.8, "Holds"],
              [0.8, 1.25, "Cut to the results, on “it found the answer!”"],
              [1.25, 2.0, "One row is picked and its tick fills"],
              [2.0, 3.1, "Holds on “Fixed, back in April.”"]],
      ref: { f: "05", name: "Google Vids", scene: "S15", win: "Seeklab S03 7.17–7.98s (hold trimmed), then Google Vids S15 43.84–45.01s" },
      fa: "Thursday", fb: "Fixed in April",
      ma: "assets/11a.jpg", mb: "assets/11b.jpg", sa: "Seeklab S03 · 7.63s", sb: "Google Vids S15 · 44.74s" },

    /* Beat 6 · Hard stop */
    { a: 5, cut: true, lines: [{ pause: 1.5, k: "Silence", t: "The music cuts out too" }],
      moves: [[0, 0.3, "Typing dots"],
              [0.3, 0.6, "Sales’ reply lands: “Yes! We fixed it in April.”"],
              [0.6, 1.5, "Holds in silence"]],
      ref: { f: "04", name: "Doks AI", scene: "S04", win: "5.47–6.67s, hold stretched 0.2s" },
      fa: "Typing", fb: "Sent",
      ma: "assets/12a.jpg", mb: "assets/12b.jpg", sa: "Doks AI S04 · 5.97s", sb: "Doks AI S04 · 6.67s" },

    /* Beat 7 · The drop */
    { a: 6, lines: [[null, "But the customer had cancelled the day before."], { pause: 1 }],
      moves: [[0, 0.6, "Everything else falls away, on “But the customer”"],
              [0.6, 1.25, "The customer’s message settles alone and small: “we cancelled our account yesterday.”"],
              [1.25, 5.6, "Holds through “…had cancelled the day before.” and the second of quiet after"]],
      ref: { f: "06", name: "Google AI Mode", scene: "S11", win: "34.46–38.42s, hold stretched 1.6s" },
      fa: "Everything falls away", fb: "It holds",
      ma: "assets/13a.jpg", mb: "assets/13b.jpg", sa: "AI Mode S11 · 34.46s", sb: "AI Mode S11 · 35.71s" },

    /* Beat 8 · Reflection */
    { a: 7, lines: [[null, "Four days… for a simple yes."], { pause: 0.5 }],
      moves: [[0, 0.7, "“Four days” builds on white, on “Four days…”"],
              [0.7, 1.7, "Holds through the pause"],
              [1.7, 2.1, "It turns into “for a simple yes.” as the narrator says it"],
              [2.1, 5.15, "Holds, then half a second of quiet"]],
      ref: { f: "06", name: "Google AI Mode", scene: "S15", win: "52.25–54.58s (“Even 10 questions” → “in 1 question”), holds stretched" },
      fa: "Four days", fb: "for a simple yes.",
      ma: "assets/14a.jpg", mb: "assets/14b.jpg", sa: "AI Mode S15 · 52.96s", sb: "AI Mode S15 · 53.92s" },

    { a: 7, lines: [[null, "The answer was there all along."], { pause: 0.5 }],
      moves: [[0, 4.0, "The line builds one word at a time on white, each word landing as the narrator says it"],
              [4.0, 4.75, "Holds, then half a second of quiet"]],
      ref: { f: "02", name: "Backboard", scene: "S01", win: "0.00–2.17s word move, staggered to the voice" },
      fa: "The answer", fb: "was there all along.",
      ma: "assets/15a.jpg", mb: "assets/15b.jpg", sa: "Backboard S01 · 0.67s", sb: "Backboard S01 · 2.17s" },

    { a: 7, lines: [[null, "Nobody knew who had it."]],
      moves: [[0, 0.75, "The line comes in with Sales, the Manager, the Engineer and Sam on a dashed ring around it"],
              [0.75, 3.6, "The four names circle slowly. None of them reaches the line"]],
      ref: { f: "01", name: "Seeklab", scene: "S08", win: "24.63–25.87s (the ring fades in, its names circle), held" },
      fa: "Four names circle", fb: "Nobody knew who had it.",
      ma: "assets/16a.jpg", mb: "assets/16b.jpg", sa: "Seeklab S08 · 24.67s", sb: "Seeklab S08 · 25.60s" },

    /* Beat 9 · Reset */
    { a: 8, hold: 3.5, lines: [{ pause: 1 }, [null, "Addis. Coming soon."]],
      moves: [[0, 1.0, "A second of quiet on white. A line draws across and folds into the Addis glyph"],
              [1.0, 1.9, "The wordmark settles beside it, on “Addis.”"],
              [1.9, 2.6, "“Coming soon” types in under it, as the narrator says it"],
              [2.6, 4.5, "Holds"]],
      ref: { f: "02", name: "Backboard", scene: "S19–S20", win: "64.00–64.83s, then 66.23–68.97s" },
      fa: "The glyph draws on", fb: "Addis. Coming soon.",
      ma: "assets/17a.jpg", mb: "assets/17b.jpg", sa: "Backboard S19 · 64.47s", sb: "Backboard S20 · 68.97s" }
  ]
};
