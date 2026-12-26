export const categories = [
  {
    id: "calculators",
    number: "01",
    verb: "CALCULATE",
    name: "Calculators",
    description: "Tax, percentage, and calendar math computed locally.",
    fill: "#F05B3F",
    textOnFill: "#191A1C",
    linkColor: "#9E2A14",
    icon: "Calculator",
  },
  {
    id: "developer",
    number: "02",
    verb: "DEVELOP",
    name: "Developer",
    description: "Strict JSON validation, identifiers, and structured inspection.",
    fill: "#365DCE",
    textOnFill: "#FFFFFF",
    linkColor: "#2545A8",
    icon: "Terminal",
  },
  {
    id: "text",
    number: "03",
    verb: "CREATE",
    name: "Text",
    description: "Counting, casing, and copy cleanup with zero server round-trips.",
    fill: "#F3CF4D",
    textOnFill: "#191A1C",
    linkColor: "#6E5400",
    icon: "Type",
  },
  {
    id: "everyday",
    number: "04",
    verb: "EVERYDAY",
    name: "Everyday",
    description: "QR codes, local image compression, and focused timeboxing.",
    fill: "#A9D2BD",
    textOnFill: "#191A1C",
    linkColor: "#1E5B42",
    icon: "Sparkles",
  },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
);
