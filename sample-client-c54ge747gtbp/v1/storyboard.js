// Storyboard content. Edit this file only; app.js renders it.
// media: a file in assets/ (.mp4 .webm .mov play as looping video, anything else shows as an image).
// Leave media empty ("") to show a blank placeholder frame.
// Any field can be left out; keep text short.

window.STORYBOARD = {
  client: "Sample Client",
  version: "v1",
  title: "NOIR launch film",
  summary: "A 30 second launch film for a new fragrance.",

  frames: [
    {
      time: "0:00 – 0:05",
      title: "Hook",
      text: "Slow push in on the bottle as light hits the glass.",
      vo: "Some scents arrive quietly.",
      media: "assets/01.jpg"
    },
    {
      time: "0:05 – 0:12",
      title: "Mood",
      text: "Cut to the model, hard side light.",
      vo: "And stay all night.",
      media: "assets/02.jpg"
    },
    {
      time: "0:12 – 0:22",
      title: "Reveal",
      text: "Full product shot, name fades in.",
      vo: "NOIR. Velvet Orchid.",
      media: "assets/03.jpg"
    },
    {
      time: "0:22 – 0:30",
      title: "End card",
      text: "Brand logo and launch date.",
      vo: "",
      media: "assets/04.jpg"
    }
  ]
};
