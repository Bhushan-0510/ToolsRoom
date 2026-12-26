export const categories = [
  {
    id: "calculators",
    name: "Calculators",
    description: "Tax, percentage, and calendar math computed in your browser.",
    fill: "#C8FF2E",
    textOnFill: "#111115",
    deep: "#3E5600",
    station: "receipt",
    icon: "Calculator",
  },
  {
    id: "text",
    name: "Text",
    description: "Counting, casing, and copy cleanup with zero server round-trips.",
    fill: "#FF6B4A",
    textOnFill: "#111115",
    deep: "#9E2408",
    station: "editorial",
    icon: "Type",
  },
  {
    id: "developer",
    name: "Developer",
    description: "Strict JSON validation, identifiers, and structured inspection.",
    fill: "#6D4AFF",
    textOnFill: "#FFFFFF",
    deep: "#5B21B6",
    station: "terminal",
    icon: "Terminal",
  },
  {
    id: "everyday",
    name: "Everyday",
    description: "QR codes, local image compression, and focused timeboxing.",
    fill: "#34D399",
    textOnFill: "#111115",
    deep: "#046C4E",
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
