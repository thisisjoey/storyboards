/* Addis · "Four days for a simple yes" · script and reference board
   One entry per shot. clip = the library clip in assets/NN.mp4 (seconds).
   fit: match = shows the same thing as the script, close = same kind of UI, motion = motion only.
   web = outside references (links only, they open in a new tab). */
window.BOARD = {
  client: "Addis",
  version: "v2",
  title: "Four days for a simple yes",
  date: "3 December 2026",
  lede: "A 70 second film told in chat messages. No voiceover. Press play for a rough cut of the references, or scroll through every shot.",
  music: { status: "To be chosen", note: "Upbeat, around 110 BPM" },
  acts: [
    { k: "Part 1 · Monday", h: "The question goes looking for someone", p: "A customer asks something simple. It gets passed along until it reaches someone who is asleep.", day: 0 },
    { k: "Part 2 · Tuesday", h: "The trail goes cold", p: "The one person who knew has left. The team digs through old messages. The customer waits.", day: 1 },
    { k: "Part 3 · Thursday", h: "The answer, a day too late", p: "They find it. They send it. It no longer matters.", day: 3 },
    { k: "Part 4 · The point", h: "Nobody knew who had it", p: "Say it plainly, then Addis.", day: -1 }
  ],
  films: {
    "01": "Seeklab SaaS explainer (Solair)",
    "02": "Backboard.io launch (Beliv8 Motion)",
    "04": "Doks AI ad (Zelios)",
    "05": "Google Vids intro (Google Workspace)",
    "06": "Google AI Mode montage (Google)"
  },
  lotties: {
    "01": {"file": "assets/lottie/01.json", "t": "Question mark", "by": "Pavan Koli", "url": "https://lottiefiles.com/free-animation/question-mark-MkwhigK8EP", "feel": "Curiosity. A question hangs in the chat.", "speed": 1},
    "03": {"file": "assets/lottie/03.json", "t": "Message icon", "by": "Ulan Omorov", "url": "https://lottiefiles.com/free-animation/message-icon-JFgcFpQlsP", "feel": "Hopeful. Sent, waiting for a reply.", "speed": 1},
    "04": {"file": "assets/lottie/04.json", "t": "Shrug", "by": "Bryan Vogel", "url": "https://lottiefiles.com/free-animation/shrug-zPEgcYu0aZ", "feel": "Unsure. A shrug, and it gets passed on.", "speed": 1},
    "05": {"file": "assets/lottie/05.json", "t": "Paper airplane", "by": "Quanda Lah", "url": "https://lottiefiles.com/free-animation/paper-airplane-HWLW3EDcu3", "feel": "Sending it on, one more hop.", "speed": 1},
    "06": {"file": "assets/lottie/06.json", "t": "Bedtime", "by": "Tony Wan", "url": "https://lottiefiles.com/free-animation/bedtime-wPM61Kzjo9", "feel": "Stillness. Night where he is.", "speed": 0.8},
    "08": {"file": "assets/lottie/08.json", "t": "Empty ghost", "by": "naiandersonbruno", "url": "https://lottiefiles.com/free-animation/empty-ghost-jefFBa5UsX", "feel": "A jolt. The person who knew is gone.", "speed": 1},
    "09": {"file": "assets/lottie/09.json", "t": "Search file", "by": "LottieFiles community", "url": "https://lottiefiles.com/free-animation/search-file-jj12r2FYwO", "feel": "Overwhelm. Too much to dig through.", "speed": 0.7},
    "10": {"file": "assets/lottie/10.json", "t": "Chat typing indicator", "by": "bady qb", "url": "https://lottiefiles.com/free-animation/chat-typing-indicator-S3mtGJygid", "feel": "Impatience. Still waiting on a reply.", "speed": 1},
    "11": {"file": "assets/lottie/11.json", "t": "Checkmark", "by": "Looply", "url": "https://lottiefiles.com/free-animation/looply-03-checkmark-minimal-uMfGgQPq1F", "feel": "Relief. Found it.", "speed": 1},
    "12": {"file": "assets/lottie/12.json", "t": "Sent", "by": "Patrick Teixeira", "url": "https://lottiefiles.com/free-animation/untitled-file-kgb230inbj", "feel": "Eager. Sent, done.", "speed": 1},
    "13": {"file": "assets/lottie/13.json", "t": "Heartbreak", "by": "茜陈", "url": "https://lottiefiles.com/free-animation/heartbreak-1dhGKdD2BF", "feel": "Deflation. Too late.", "speed": 0.45},
    "14": {"file": "assets/lottie/14.json", "t": "Sandclock line", "by": "Inna Shevchenko", "url": "https://lottiefiles.com/free-animation/sandclock-line-WDhh4E8diM", "feel": "Time wasted. Four days run out.", "speed": 1},
    "15": {"file": "assets/lottie/15.json", "t": "Idea", "by": "Billy The Goat", "url": "https://lottiefiles.com/free-animation/idea-8pb2LF5fzi", "feel": "Realization. It was there all along.", "speed": 1},
    "16": {"file": "assets/lottie/16.json", "t": "People", "by": "Joyet George", "url": "https://lottiefiles.com/free-animation/people-nlMykWVw6B", "feel": "Confusion. Who has it?", "speed": 0.8}
  },
  shots: [
    { a: 0, lines: [[null, "How long does it take to answer a simple question?"]],
      mv: "The question types into one plain field on white, letter by letter, then holds.",
      ref: { f: "02", name: "Backboard", scene: "S01", win: "2.2–5.0s", fit: "close", what: "A question typed into a search field" }, clip: 2.8,
      web: [{ t: "Parisian Love", by: "Google", url: "https://www.youtube.com/watch?v=nnsSUqgkDwU", note: "Opens on a query typed into an empty field." }],
      fa: "The question types in", fb: "It holds" },

    { a: 0, lines: [[null, "Monday"]],
      mv: "One word fills the frame. It holds, then cuts to the chat.",
      ref: { f: "01", name: "Seeklab", scene: "S03", win: "7.1–8.1s", fit: "match", what: "One word, “Today”, as a card" }, clip: 1.0,
      web: [
        { t: "Paterson", by: "Jarmusch, 2016", url: "https://www.davidbordwell.net/blog/2016/10/08/poets-summer-paterson-a-quiet-passion/print/", note: "Each workday opens on a plain day title." },
        { t: "The Shining", by: "Kubrick, 1980", url: "https://www.idyllopuspress.com/idyllopus/film/shining_tuesday.htm", note: "Hard cut “TUESDAY” card at 40:28." }
      ],
      fa: "Monday", fb: "Cut to the chat" },

    { a: 0, lines: [["Customer", "hi, did you ever fix the problem we told you about in march?"]],
      mv: "A message card slides up: avatar, name, time, then the question.",
      ref: { f: "05", name: "Google Vids", scene: "S18", win: "50.6–51.9s", fit: "match", what: "Comment card: name, “12:17 PM March 20”, a question" }, clip: 1.3,
      web: [{ t: "Noah", by: "2013", url: "https://vimeo.com/65935223", note: "Messages landing in a real chat window." }],
      fa: "The card slides up", fb: "The question lands" },

    { a: 0, lines: [["Sales → Manager", "do you know about this?"], ["Manager", "not sure, ask the engineers"]],
      mv: "The thread scrolls. Sales tags the Manager. The Manager’s reply lands below.",
      ref: { f: "05", name: "Google Vids", scene: "S18", win: "51.6–52.7s", fit: "match", what: "“@Fionna Bennett WDYT?”, a question passed to a colleague" }, clip: 1.1,
      web: [],
      fa: "Sales tags the Manager", fb: "not sure, ask the engineers" },

    { a: 0, lines: [["Manager → Engineer", "did we fix this?"]],
      mv: "A direct message. The Manager’s bubble goes out on the right.",
      ref: { f: "04", name: "Doks AI", scene: "S05", win: "7.4–9.1s", fit: "match", what: "A left and right chat thread. Layout only, not the dark look" }, clip: 1.7,
      web: [],
      fa: "The DM opens", fb: "did we fix this? sent" },

    { a: 0, lines: [[null, "Engineer is asleep. It’s 3 am where he is."]],
      mv: "A clock sweeps to 3:00. A small grey local time sits under his name. The message stays unread.",
      ref: { f: "02", name: "Backboard", scene: "S03", win: "7.8–10.5s", fit: "match", what: "A clock face, hands sweeping" }, clip: 2.7,
      web: [
        { t: "Searching", by: "Chaganty, 2018", url: "https://www.youtube.com/watch?v=3Ro9ebQxEOY", note: "Calls go unanswered while he sleeps." },
        { t: "Teams local time", by: "Microsoft", url: "https://support.microsoft.com/en-US/viva/insights/schedule-send-suggestions-in-teams-chat", note: "The real “outside working hours” cue." },
        { t: "Slack Do Not Disturb", by: "Slack", url: "https://slack.com/intl/en-ca/help/articles/214908388-Pause-notifications-with-Do-Not-Disturb", note: "The paused badge beside a name." }
      ],
      fa: "The clock reaches 3:00", fb: "Unread" },

    { a: 1, lines: [[null, "Tuesday"], ["Engineer", "ask sam, he worked on it"]],
      mv: "“Tuesday” cuts in like Monday. The Engineer’s reply lands in the thread.",
      ref: { f: "05", name: "Google Vids", scene: "S18", win: "52.6–53.6s", fit: "match", what: "A reply card landing in a thread" }, clip: 1.0,
      web: [{ t: "(500) Days of Summer", by: "Imaginary Forces, 2009", url: "https://imaginaryforces.com/project/500-days-of-summer", note: "Day cards that count time." }],
      fa: "Tuesday", fb: "ask sam, he worked on it" },

    { a: 1, lines: [["Manager → Sam", "hey sam, quick question"], [null, "Sam has left the company"]],
      mv: "The message goes out. Sam’s name greys out. One plain line: account deactivated. The bubble stays undelivered.",
      ref: { f: "02", name: "Backboard", scene: "S19", win: "61.1–63.4s", fit: "motion", what: "A word struck out and replaced" }, clip: 2.3,
      web: [
        { t: "Slack deactivated account", by: "Slack", url: "https://sorens.beehiiv.com/p/slack-deactivation-reasons", note: "The real state: “This account is deactivated.”" },
        { t: "iMessage Not Delivered", by: "Apple", url: "https://support.apple.com/en-us/118433", note: "The failed delivery mark under a bubble." }
      ],
      fa: "hey sam, quick question", fb: "Deactivated" },

    { a: 1, lines: [[null, "Searching old messages… 412 results"]],
      mv: "The search field fills. A results count appears, then a long list.",
      ref: { f: "01", name: "Seeklab", scene: "S14", win: "57.2–60.5s", fit: "match", what: "A search page: “About 16.800 results”" }, clip: 3.3,
      web: [{ t: "Searching", by: "Chaganty, 2018", url: "https://www.youtube.com/watch?v=3Ro9ebQxEOY", note: "Digging through old accounts and messages." }],
      fa: "Searching old messages…", fb: "412 results" },

    { a: 1, lines: [["Customer", "any update?"], ["Customer", "hello?"]],
      mv: "The customer’s follow ups stack up. No typing dots. No reply.",
      ref: { f: "02", name: "Backboard", scene: "S13", win: "41.9–44.1s", fit: "close", what: "Questions piling up, unanswered" }, clip: 2.2,
      web: [
        { t: "Life in Text", by: "2013", url: "https://vimeo.com/78705082", note: "Timestamps doing the storytelling." },
        { t: "Noah", by: "2013", url: "https://vimeo.com/65935223", note: "Silence in a chat window." }
      ],
      fa: "any update?", fb: "hello?" },

    { a: 2, lines: [[null, "Thursday"], [null, "Found it: fixed in April."]],
      mv: "“Thursday”. One result is clicked and a tick fills in: fixed in April.",
      ref: { f: "05", name: "Google Vids", scene: "S15", win: "43.8–45.4s", fit: "close", what: "One row picked, a check fills" }, clip: 1.6,
      web: [],
      fa: "Thursday", fb: "Fixed in April" },

    { a: 2, lines: [["Sales", "Yes! We fixed it in April."]],
      mv: "Typing dots, then Sales’ reply lands.",
      ref: { f: "04", name: "Doks AI", scene: "S04", win: "5.4–7.0s", fit: "match", what: "Typing dots, then the answer lands" }, clip: 1.6,
      web: [],
      fa: "Typing", fb: "Sent" },

    { a: 2, lines: [["Customer", "we cancelled our account yesterday."]],
      mv: "Everything else clears. The reply sits alone, small, in silence.",
      ref: { f: "06", name: "Google AI Mode", scene: "S11", win: "34.4–36.9s", fit: "motion", what: "A busy page falls away, one line is left" }, clip: 2.5, hold: 3.2,
      web: [],
      fa: "The reply arrives", fb: "It holds" },

    { a: 3, lines: [[null, "Four days for a simple yes."]],
      mv: "The words resolve one at a time. “Four days” weighs against “a simple yes”.",
      ref: { f: "06", name: "Google AI Mode", scene: "S15", win: "52.4–53.9s", fit: "close", what: "“Even 10 questions” becomes “in 1 question”. Type only" }, clip: 1.5,
      web: [],
      fa: "Four days", fb: "for a simple yes." },

    { a: 3, lines: [[null, "The answer was there all along."]],
      mv: "The line builds word by word on white.",
      ref: { f: "02", name: "Backboard", scene: "S01", win: "0.0–2.2s", fit: "close", what: "“Your AI Forgets.” built word by word" }, clip: 2.2,
      web: [{ t: "It’s a Team Changer", by: "Atlassian, 2025", url: "https://shots.net/news/view/atlassians-a-real-team-changer", note: "Most team questions are about info that already exists." }],
      fa: "The answer", fb: "was there all along." },

    { a: 3, lines: [[null, "Nobody knew who had it."]],
      mv: "Sales, Manager, Engineer and Sam circle the line on a dashed ring. None of them reaches it.",
      ref: { f: "01", name: "Seeklab", scene: "S08", win: "25.2–28.5s", fit: "motion", what: "Labelled dots orbit a phrase" }, clip: 3.3,
      web: [],
      fa: "Four names circle", fb: "Nobody knew who had it." },

    { a: 3, lines: [[null, "Addis. Coming soon."]],
      mv: "Back to white. The glyph draws on, the wordmark settles, “Coming soon” types in.",
      ref: { f: "02", name: "Backboard", scene: "S19–S20", win: "64.0–67.4s", fit: "match", what: "A line becomes the logo, a tagline types in" }, clip: 3.4, hold: 3.5,
      web: [{ t: "Parisian Love", by: "Google", url: "https://www.youtube.com/watch?v=nnsSUqgkDwU", note: "Ends on one plain line: “Search on.”" }],
      fa: "The glyph draws on", fb: "Addis. Coming soon." }
  ]
};
