export const categories = [
  {
    id: "calculators",
    name: "Calculators",
    description: "Tax, percentage, and calendar math computed in your browser.",
    fill: "#FFB800",
    deep: "#8A5200",
    station: "receipt",
    icon: "Calculator",
  },
  {
    id: "text",
    name: "Text",
    description: "Counting, casing, and copy cleanup with zero server round-trips.",
    fill: "#FF5C8A",
    deep: "#9E1944",
    station: "editorial",
    icon: "Type",
  },
  {
    id: "developer",
    name: "Developer",
    description: "Strict JSON validation, identifiers, and structured inspection.",
    fill: "#3DDC97",
    deep: "#0B6E47",
    station: "terminal",
    icon: "Terminal",
  },
  {
    id: "everyday",
    name: "Everyday",
    description: "QR codes, local image compression, and focused timeboxing.",
    fill: "#FF7A2F",
    deep: "#A03B00",
    station: "sticker",
    icon: "Sparkles",
  },
];

export const taskChips = [
  { id: "all", label: "All tools" },
  { id: "money", label: "Money and maths" },
  { id: "writing", label: "Writing" },
  { id: "coding", label: "Coding" },
  { id: "media", label: "Images and QR" },
  { id: "focus", label: "Focus" },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
);
