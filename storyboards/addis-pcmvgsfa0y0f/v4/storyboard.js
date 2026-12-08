/* Addis · "Someone is waiting on a reply" · v4: the WhatsApp-for-work script
   v4 is its own film. It shares nothing with v1, v2 or v3: change only files in this folder.

   THE STORY ON SCREEN: one customer message ("Can you do 50 pieces by Friday?") runs through the whole film.
   It arrives (01), sits unread (02-04), gets buried in the chat list (05-08), goes unanswered while the
   deadline closes (09-11), and is found again by Addis and put at the top of the daily update (12-14).
   Every asset is chosen to show that event, not just a nice move.

   acts  = the script's beats. The script has no pacing notes yet, so every beat reads at 150 wpm for now.
   lines = what the narrator says: [direction or null, words]. { pause: s } is a pause.
   moves = how the shot moves, timed in seconds: [from, to, what happens]. Empty until designed.
   fa/fb = what we see at the start and the end of the shot, in story terms.
   rv    = the reference move: a short low-res loop of the reference window, shown on the left.
   ma/mb = our A/B frames (Remotion stills). Once a shot is built (built: true), its B frame shows on the right.
   more  = extra reference frames (kept as data, not shown).
   ref   = where the reference comes from. Only its move description is shown, never the film.
   lotties[n] = { feel, anims: [...] }. A shot can play more than one. A shot with no entry shows none. */
window.BOARD = {
  client: "Addis",
  version: "v4",
  title: "Someone is waiting on a reply",
  date: "4 December 2026",
  lede: "A film told by one narrator. One customer’s message runs through every shot: it arrives, gets buried, and is found again. On each shot, the reference move plays on the left and our frame is on the right.",
  music: { note: "To come.", tracks: [] },
  acts: [
    { k: "Beat 1 · Hook", h: "Someone is waiting", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 2 · The ask", h: "Fifty pieces by Friday", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 3 · The noise", h: "Lost in WhatsApp", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 4 · The problem", h: "Hard to manage", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 5 · The cost", h: "They’ll find another vendor", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 6 · What if", h: "A chief of staff", p: "Pacing to come.", day: -1, wpm: 150 },
    { k: "Beat 7 · Reveal", h: "Addis", p: "Pacing to come.", day: -1, wpm: 150 }
  ],
  films: {
    "01": "Seeklab SaaS explainer (Solair)",
    "02": "Backboard.io launch (Beliv8 Motion)",
    "03": "Heygrow SaaS launch (Juan Blanco)",
    "04": "Doks AI ad (Zelios)",
    "05": "Google Vids intro (Google Workspace)",
    "08": "Wix Harmony launch (Wix)",
    "09": "Grammarly 3D product explainer (Paniv)"
  },
  lotties: {
    "01": {"feel": "Someone waiting on you, getting impatient.", "anims": [
      {"file": "assets/lottie/01-e1.json", "t": "Waiting impatiently", "url": "https://lottiefiles.com/animations/waiting-impatiently-CVYoNeiT2s"}]},
    "02": {"feel": "Lost in her music, no idea.", "anims": [
      {"file": "assets/lottie/02-e1.json", "t": "Lost in her music", "url": "https://lottiefiles.com/animations/listen-to-music-fQbQjzJJj1"}]},
    "03": {"feel": "A burst of question marks: can you do it by Friday?", "anims": [
      {"file": "assets/lottie/03-e1.json", "t": "A burst of question marks", "url": "https://lottiefiles.com/animations/what-to-do-enpGDUGyRx"}]},
    "04": {"feel": "Hand on his chin, waiting on one word.", "anims": [
      {"file": "assets/lottie/04-e1.json", "t": "Thoughtful guy (base for a custom)", "url": "https://lottiefiles.com/animations/thoughtful-guy-9GOFXKE517"}]},
    "05": {"feel": "Slumped and scrolling while messages pile up; dizzy with it.", "anims": [
      {"file": "assets/lottie/05-e1.json", "t": "Slumped, scrolling, messages piling up", "url": "https://lottiefiles.com/animations/procrastination-IRi4gfqbJa"},
      {"file": "assets/lottie/05-e2.json", "t": "Dizzy, stars circling", "url": "https://lottiefiles.com/animations/dizzy-7SjbCFaGSt"}]},
    "06": {"feel": "Stunned as it keeps coming.", "anims": [
      {"file": "assets/lottie/06-e1.json", "t": "Stunned as it keeps coming", "url": "https://lottiefiles.com/animations/man-chatting-on-his-mobile-phone-9OHzssWurx"}]},
    "07": {"feel": "It slipped past: a scratch of the head, then elsewhere.", "anims": [
      {"file": "assets/lottie/07-e1.json", "t": "Scratching his head, it slipped past", "url": "https://lottiefiles.com/animations/not-found-vjmLa04mZi"},
      {"file": "assets/lottie/07-e2.json", "t": "Chin in hand, elsewhere", "url": "https://lottiefiles.com/animations/developer-AUNc4qDJk8"}]},
    "08": {"feel": "Stressed, in a knot of worry.", "anims": [
      {"file": "assets/lottie/08-e1.json", "t": "Stressed at work", "url": "https://lottiefiles.com/animations/stressed-woman-at-work-bB7DYso3Ci"},
      {"file": "assets/lottie/08-e2.json", "t": "Knot of worry", "url": "https://lottiefiles.com/animations/aaa-uKssNT5uw2"}]},
    "09": {"feel": "Still waiting: asleep at the desk.", "anims": [
      {"file": "assets/lottie/09-e1.json", "t": "Asleep at the desk", "url": "https://lottiefiles.com/animations/young-man-asleep-in-front-of-a-computer-DDXmitAoae"},
      {"file": "assets/lottie/09-e2.json", "t": "Dozed off in the chair", "url": "https://lottiefiles.com/animations/girl-relaxing-while-error-404-ezEg1TXxm6"}]},
    "11": {"feel": "Deal done, with another vendor.", "anims": [
      {"file": "assets/lottie/11-e1.json", "t": "Deal done", "url": "https://lottiefiles.com/animations/deal-done-clients-VLGd0Dvile"}]},
    "12": {"feel": "Six arms, calmly; calm grows back.", "anims": [
      {"file": "assets/lottie/12-e1.json", "t": "Six arms, calmly", "url": "https://lottiefiles.com/animations/multitasking-woman-cXemV9hnxc"},
      {"file": "assets/lottie/12-e2.json", "t": "Leaves of calm", "url": "https://lottiefiles.com/animations/better-mental-health-TDVqFXC8wU"}]},
    "13": {"feel": "Held up and covered.", "anims": [
      {"file": "assets/lottie/13-e1.json", "t": "Relaxing in a giant hand", "url": "https://lottiefiles.com/animations/relaxing-animation-8LpMH18iGL"},
      {"file": "assets/lottie/13-e2.json", "t": "Holding the umbrella", "url": "https://lottiefiles.com/animations/sharp-umbrella-6NbldERoXi"}]},
    "14": {"feel": "A tea moment, calm among the noise.", "anims": [
      {"file": "assets/lottie/14-e1.json", "t": "Herbal tea moment", "url": "https://lottiefiles.com/animations/relaxing-herbal-tea-moment-v67fM5qfqP"},
      {"file": "assets/lottie/14-e2.json", "t": "Calm among the noise", "url": "https://lottiefiles.com/animations/work-and-life-balance-WqlvBqY8gD"}]}
  },
  shots: [
    /* Beat 1 · Hook */
    { a: 0, lines: [[null, "You run your business on WhatsApp, and right now, someone on it is waiting on a reply from you,"]], built: true,
      moves: [[0, 1.85, "Asha Traders’ WhatsApp Business notification turns in and settles square to camera"],
              [1, 1.85, "The light slides off her avatar as it lands: the customer, hands on hips"],
              [1.85, 7.85, "Holds on the message. In the avatar she puts a hand to her head: still waiting"]],
      fa: "A WhatsApp message lands from a customer", fb: "“Can you do 50 pieces by Friday?” It waits",
      ma: "assets/01a.jpg", mb: "assets/01b.jpg", rv: "assets/01ref.mp4", more: [],
      ref: { f: "09", name: "Grammarly", scene: "S01", win: "2.5–4.4s, the notification card turns in and settles" } },

    { a: 0, lines: [[null, "and you have no idea."]], built: true,
      moves: [[0, 1.25, "The camera pushes in on Asha Traders’ notification (reference 5.42–6.67 s); the card’s left end smears as it swings past"],
              [0, 0.6, "Behind the card the owner bobs to her music, eyes shut, notes in the air, then the push leaves her above frame"],
              [0.55, 1.25, "Everything but “now” fades and softens; “now” sharpens, a teal band runs through it and a soft cyan bloom rises behind it"],
              [1.25, 2.25, "Holds on “now”. The message is still unread"]],
      fa: "The message sits on your phone while you’re lost in your music", fb: "Marked “now”, and still unread",
      ma: "assets/02a.jpg", mb: "assets/02b.jpg", rv: "assets/02ref.mp4", more: [],
      ref: { f: "09", name: "Grammarly", scene: "S01–S02", win: "5.9–6.7s, the push-in on the card and its “now” stamp" } },

    /* Beat 2 · The ask */
    { a: 1, lines: [[null, "They need fifty pieces by this Friday,"]], built: true,
      moves: [[0, 1.2, "The camera drifts back over Asha Traders’ chat, tilted away; “50 pieces” and “Friday” stand up off her faded message (reference 13.9–15.1 s)"],
              [0.05, 0.4, "A teal underline grows out from the centre of “50 pieces”"],
              [0.15, 0.55, "Then one under “Friday”"],
              [0.2, 1.35, "Below the bubble, her sticker: question marks burst over her head"],
              [1.2, 3.05, "Holds on the two asks, underlined"]],
      fa: "Close on the customer’s message, and her sticker", fb: "“50 pieces” and “Friday” are underlined",
      ma: "assets/03a.jpg", mb: "assets/03b.jpg", rv: "assets/03ref.mp4", more: ["assets/03r1.jpg"],
      ref: { f: "09", name: "Grammarly", scene: "S04", win: "13.9–15.1s, key phrases in the message get underlined" } },

    { a: 1, lines: [[null, "and all they need from you is a yes."]], built: true,
      moves: [[0, 1.0, "The pill “Reply to Asha Traders”, WhatsApp Business icon in it, sits on the soft gradient. He stands to its left, hand on his chin, looking up at it"],
              [1.0, 1.12, "The pill dips, as if tapped (no pointer: nobody presses it)"],
              [1.12, 1.4, "It opens into WhatsApp’s reply box: the glass panel grows out of the pill, the dot grid comes in, the empty Message field, the quoted “Can you do 50 pieces by Friday?” and the green Send settle. He shifts back to the left to make room"],
              [1.4, 3.85, "Holds on the empty box: the caret blinks in “Message”, nothing is typed, Send is never pressed. He keeps thinking"]],
      fa: "A reply box opens", fb: "It stays empty. No yes is sent",
      ma: "assets/04a.jpg", mb: "assets/04b.jpg", rv: "assets/04ref.mp4", more: ["assets/04r1.jpg"],
      ref: { f: "08", name: "Wix Harmony", scene: "S30", win: "68.2–68.8s, an empty input box opens with its button, before any typing" } },

    /* Beat 3 · The noise */
    { a: 2, lines: [[null, "But you run your business on WhatsApp."]], built: true,
      moves: [[0, 0.4, "Close on the customer’s row: their message is now its preview"],
              [0.4, 2.2, "Pull back to the whole Chats list"],
              [1.2, 1.9, "The customer’s green unread badge pulses once. It is the only badge that moves"],
              [1.4, 3.05, "As the list fills the frame, you appear either side of it: slumped and scrolling while messages pile up on the left, dizzy with it on the right"],
              [2.2, 3.05, "Holds on WhatsApp Business: family, the customer, a supplier, the staff group, the courier"]],
      fa: "Close on the customer’s chat, one row", fb: "Pull back: WhatsApp Business, with customers, suppliers, staff and family in one list, and you, swamped and dizzy beside it",
      ma: "assets/05a.jpg", mb: "assets/05b.jpg", rv: "assets/05ref.mp4", more: [],
      ref: { f: "05", name: "Google Vids", scene: "S13–S14", win: "41.3–43.0s, one list row close up, and the whole list (played close to wide)" } },

    { a: 2, lines: [[null, "So their message landed between a supplier, the staff group, and forty good-mornings from family,"]], built: true,
      moves: [[0, 0.3, "A supplier, Ravi Fabrics, lands on top and takes the focus; the customer’s message slides down and fades"],
              [0.45, 0.75, "The staff group lands on top of it"],
              [0.9, 4.6, "Good-mornings keep landing, about one every 0.45 s (the reference’s pace): Sunrise Society, then the family group with 40 unread"],
              [1.2, 4.6, "In the strip on the left, he stares at his phone as the alerts pile up around him"],
              [4.6, 6.25, "Holds on the family group’s 40 good-mornings; Asha Traders sits below, faded, still unread"]],
      fa: "New chats land on top: a supplier, the staff group", fb: "Forty good-mornings push the customer down the list",
      ma: "assets/06a.jpg", mb: "assets/06b.jpg", rv: "assets/06ref.mp4", more: ["assets/06r1.jpg", "assets/06r2.jpg"],
      ref: { f: "05", name: "Google Vids", scene: "S18", win: "51.2–52.5s, a thread where each new message pushes the last one down" } },

    { a: 2, lines: [[null, "and you never saw it."]], built: true,
      moves: [[0, 1.55, "Holds close and low on the WhatsApp Business chat list: Asha Traders’ row is the last in view, “…pieces by Friday?” runs up to the big green glass unread badge “1”, 10:14 in green above it. Over the card, the owner scratches his head (07-e1)"],
              [1.55, 1.7, "The list starts to slide away to the right (reference 12.83–12.96s)"],
              [1.7, 1.8, "Whip: the whole list smears sideways, the customer’s row, teal avatar and badge going with it (reference 12.96–13.04s; measured blur 88px at 3.7°)"],
              [1.8, 2.25, "Settles further down the list, the customer’s row gone from view, still unread. The owner, chin in hand, looks elsewhere (07-e2), sharp, not watching"]],
      fa: "The customer’s message, for a moment", fb: "The list whips on and it slips out of view, unread",
      ma: "assets/07a.jpg", mb: "assets/07b.jpg", rv: "assets/07ref.mp4", more: [],
      ref: { f: "09", name: "Grammarly", scene: "S03–S04", win: "12.8–13.1s, the sharp message whips into a blur" } },

    /* Beat 4 · The problem */
    { a: 3, lines: [[null, "Because when everything happens on WhatsApp, it gets hard to manage any of it within WhatsApp."]], built: true,
      moves: [[0, 1.2, "Her tile holds centre, ten lines a side converging on it, dots streaming in along them"],
              [1.2, 1.8, "The tile lifts to the top and three lanes of chats slide in under it"],
              [1.8, 6.65, "Holds while the lanes stream sideways: every chat alike, Asha Traders' one of them"]],
      fa: "Every chat, from everyone, streams in to her", fb: "Rows and rows of them, all asking for you",
      ma: "assets/08a.jpg", mb: "assets/08b.jpg", rv: "assets/08ref.mp4", more: [],
      ref: { f: "02", name: "Backboard", scene: "S13", win: "42.5–44.1s, lanes of identical message pills stream past" } },

    /* Beat 5 · The cost */
    { a: 4, lines: [[null, "So they’re still waiting."]], built: true,
      moves: [[0, 1.45, "The camera drops: the clock sinks to the bottom of frame as the customer’s chat comes in above it, with their other chats fading in around"],
              [0, 1.45, "The hands sweep round to 1:50"],
              [1.45, 1.85, "Holds: their question still on two grey ticks, no reply under it"]],
      fa: "On the customer’s side, the clock runs", fb: "Their message is still unanswered",
      ma: "assets/09a.jpg", mb: "assets/09b.jpg", rv: "assets/09ref.mp4", more: ["assets/09r1.jpg"],
      ref: { f: "02", name: "Backboard", scene: "S03", win: "8.4–9.7s, the clock’s hands sweep over the waiting threads" } },

    { a: 4, lines: [[null, "To ship fifty pieces on Friday, they need your commitment on Wednesday,"]], built: true,
      moves: [[0, 1.95, "The working week as a strip of cards over the WhatsApp chat, with Asha Traders’ “Can you do 50 pieces by Friday?” above it. The pointer rests on Friday, the black card: “50 pieces due”"],
              [1.95, 2.75, "The strip slides one day to the right (Monday comes in from the left) while the pointer drifts left across Thursday, the red card: “Too late”"],
              [2.75, 5.05, "The pointer lands on Wednesday, the one teal card: “Last day for a yes”. Holds"]],
      fa: "The week, laid out day by day", fb: "Wednesday is the last day for a yes",
      ma: "assets/10a.jpg", mb: "assets/10b.jpg", rv: "assets/10ref.mp4", more: [],
      ref: { f: "08", name: "Wix Harmony", scene: "S25", win: "59.0–59.5s, a strip of cards slides and the cursor lands on one" } },

    { a: 4, lines: [[null, "so soon, they’ll find another vendor."]], built: true,
      moves: [[0, 0.45, "The customer’s own chat list. Your business sits at the bottom: your question, two grey ticks, Monday"],
              [0.45, 0.7, "Fast push in onto the second row, Noor Garments, as the hand cursor comes in"],
              [0.7, 0.95, "The hand presses Noor’s picture; the circle dips"],
              [0.95, 1.15, "The circle returns to full size and the picture plays on: they shake hands, its tick draws"],
              [1.15, 1.65, "The hand moves off downward"],
              [1.65, 2.65, "Holds on Noor Garments: “Yes, by Friday.” The deal is done, with another vendor"]],
      fa: "The customer’s own chat list; you are at the bottom, unread since Monday", fb: "They pick another vendor, and the deal is done",
      ma: "assets/11a.jpg", mb: "assets/11b.jpg", rv: "assets/11ref.mp4", more: [],
      ref: { f: "05", name: "Google Vids", scene: "S13–S15", win: "42.5–44.7s, the cursor moves down the list and picks a different row" } },

    /* Beat 6 · What if */
    { a: 5, lines: [[null, "What if there was an easier way to manage all your supplier, staff and customer chats?"]], built: true,
      moves: [[0, 0.45, "The WhatsApp Business tile slides in beside the Addis hub; the line draws between them, a dot riding it"],
              [0.45, 3.75, "Holds: every chat on one line into the hub; in it she juggles it all with six arms, calmly"],
              [3.75, 4.7, "The one tile splits in two, Suppliers above and Customers below, their lines curving into one"],
              [4.75, 5.25, "Staff comes in between them; the merged line runs on into the hub"],
              [3.75, 5.25, "In the hub, the six arms settle into a calm head as leaves grow back"],
              [5.25, 6.65, "Holds on the three groups flowing into one calm hub, dots riding every line"]],
      fa: "The chats start to sort", fb: "Three groups: suppliers, staff, customers",
      ma: "assets/12a.jpg", mb: "assets/12b.jpg", rv: "assets/12ref.mp4", more: [],
      ref: { f: "02", name: "Backboard", scene: "S17", win: "53.7–56.1s, one source becomes three labelled sources, joined to a hub" } },

    { a: 5, lines: [[null, "What if you had a chief of staff for your WhatsApp Business,"]], built: true,
      moves: [[0, 1.9, "Holds on the Addis desktop app with the owner’s WhatsApp Business inside: every chat in one list, Asha Traders sixth (10:14, unread). In the picture slot a giant hand holds someone at rest (13-e1)"],
              [1.9, 2.25, "Pushes in toward the chat list (reference move 25.24–25.60s)"],
              [2.25, 2.85, "Cut: every element boxed and tagged; Asha Traders’ chat is picked out with the ink selection box, tagged Customer, “Can you do 50 pieces by Friday?” open (reference 25.64–26.24s)"],
              [2.45, 2.85, "Addis’s three actions come in beside it: Draft a reply, Remind me Wednesday, Add to daily update (all in by 26.24s in the reference)"],
              [2.85, 5.05, "Holds on the picked message. In the You picture an umbrella is held over the two (13-e2)"]],
      fa: "Addis reads through every chat", fb: "It stops on the customer’s message",
      ma: "assets/13a.jpg", mb: "assets/13b.jpg", rv: "assets/13ref.mp4", more: ["assets/13r1.jpg", "assets/13r2.jpg"],
      ref: { f: "08", name: "Wix Harmony", scene: "S08", win: "25.6–26.3s, from the whole page to one item picked out with a selection box and actions" } },

    { a: 5, lines: [[null, "one that reads every chat and gives you your daily update?"]], built: true,
      moves: [[0, 0.7, "Close on the update as its lines sweep in and land one under another: Courier, Payments, Ravi Fabrics, Shop staff, Meena Stores"],
              [0.8, 1.1, "The camera pulls back to the whole card: Asha Traders’ line comes into view at the top, and the tea moment and calm among the noise appear in the open space either side"],
              [1.1, 1.5, "The card settles; the cursor comes in and rests on “Reply to Asha”"],
              [1.5, 4.65, "Holds on the whole update, “50 pieces by Friday. Needs your yes.” at the top"]],
      fa: "Your daily update builds, line by line", fb: "At the top: “50 pieces by Friday. Needs your yes.”",
      ma: "assets/14a.jpg", mb: "assets/14b.jpg", rv: "assets/14ref.mp4", more: [],
      ref: { f: "05", name: "Google Vids", scene: "S05", win: "15.5–17.3s, a list card builds row by row and settles with its button" } },

    /* Beat 7 · Reveal */
    { a: 6, lines: [[null, "Addis. WhatsApp for work. Coming soon."]], built: true,
      moves: [[0, 1.14, "The Addis lockup settles as “WhatsApp for work.” types in under it"],
              [0.27, 1.14, "The teal “Coming soon” pill flips in under the line and lands"],
              [1.14, 2.65, "Holds on Addis, WhatsApp for work, Coming soon"]],
      fa: "Addis. WhatsApp for work.", fb: "Coming soon",
      ma: "assets/15a.jpg", mb: "assets/15b.jpg", rv: "assets/15ref.mp4", more: ["assets/15r1.jpg"],
      ref: { f: "02", name: "Backboard", scene: "S20", win: "66.2–69.0s, the logo settles, then its line and a pill appear under it" } }
  ]
};
