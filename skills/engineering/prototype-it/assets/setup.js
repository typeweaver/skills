// The only file to fill in. The start page and the bar read everything from here.
// Write every text in the user's language.
window.PROTOTYPE = {
  language: "en",
  title: "Orders",
  question: "How does someone see at a glance which order needs them?",
  // The window the previews imitate.
  viewport: { width: 1440, height: 900 },
  labels: {
    overview: "Overview",
    variants: "Variants",
    open: "Open full screen",
    strength: "Strength",
    weakness: "Weakness",
    earlier: "Earlier rounds",
    hide: "Hide bar",
    show: "Show bar",
  },
  // Each variant lives in <id>/index.html.
  variants: [
    {
      id: "a",
      name: "Timeline",
      idea: "The day leads; orders sit where they are due.",
      strength: "Shows what is late without reading.",
      weakness: "Needs width.",
    },
    {
      id: "b",
      name: "Next one",
      idea: "One order at a time, the most urgent first.",
      strength: "No choice to make.",
      weakness: "Hides the whole.",
    },
  ],
  // Each switch is a URL parameter. The first option is the default.
  switches: [
    {
      parameter: "data",
      label: "Data",
      options: [
        { value: "usual", label: "Usual day" },
        { value: "empty", label: "First visit" },
        { value: "full", label: "Far too much" },
      ],
    },
  ],
  // { label: "Round 1", href: "../round-1/index.html" }
  earlier: [],
};
