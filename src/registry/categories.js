export const categories = [
  {
    id: "calculators",
    number: "01",
    verb: "CALCULATE",
    name: "Calculators",
    description: "Tax, percentage, and calendar math computed locally.",
    fill: "#D9623B",
    textOnFill: "#121514",
    linkColor: "#9E2A14",
    icon: "Calculator",
  },
  {
    id: "developer",
    number: "02",
    verb: "DEVELOP",
    name: "Developer",
    description: "Strict JSON validation, identifiers, and structured inspection.",
    fill: "#0E6251",
    textOnFill: "#FBFAF6",
    linkColor: "#0E6251",
    icon: "Terminal",
  },
  {
    id: "text",
    number: "03",
    verb: "CREATE",
    name: "Text",
    description: "Counting, casing, and copy cleanup with zero server round-trips.",
    fill: "#DFB33E",
    textOnFill: "#252722",
    linkColor: "#6E5400",
    icon: "Type",
  },
  {
    id: "everyday",
    number: "04",
    verb: "EVERYDAY",
    name: "Everyday",
    description: "QR codes, local image compression, and focused timeboxing.",
    fill: "#7DB89E",
    textOnFill: "#252722",
    linkColor: "#0E6251",
    icon: "Layers",
  },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
);
