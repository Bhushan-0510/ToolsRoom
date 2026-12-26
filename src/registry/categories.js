export const categories = [
  {
    id: "calculators",
    name: "Calculators",
    description: "Tax, percentage, and calendar math computed in your browser.",
    fill: "#FF7A59",
    deep: "#B23A1C",
    station: "receipt",
    icon: "Calculator",
  },
  {
    id: "text",
    name: "Text",
    description: "Counting, casing, and copy cleanup with zero server round-trips.",
    fill: "#B9A6FF",
    deep: "#5A3FC0",
    station: "editorial",
    icon: "Type",
  },
  {
    id: "developer",
    name: "Developer",
    description: "Strict JSON validation, identifiers, and structured inspection.",
    fill: "#C6F432",
    deep: "#476100",
    station: "terminal",
    icon: "Terminal",
  },
  {
    id: "everyday",
    name: "Everyday",
    description: "QR codes, local image compression, and focused timeboxing.",
    fill: "#4FD8C4",
    deep: "#0B6B5E",
    station: "sticker",
    icon: "Sparkles",
  },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
);
