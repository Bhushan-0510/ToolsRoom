function tokenizeLine(line) {
  return line
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

export function convertCase(text, targetCase) {
  if (!text) return "";

  switch (targetCase) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      return text.replace(/\b\p{L}[\p{L}\p{N}']*/gu, (word) => {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      });
    case "sentence":
      return text
        .toLowerCase()
        .replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, (_, prefix, ch) => prefix + ch.toUpperCase());
    case "camel":
      return text
        .split("\n")
        .map((line) => {
          const words = tokenizeLine(line);
          return words
            .map((w, idx) =>
              idx === 0
                ? w.toLowerCase()
                : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
            )
            .join("");
        })
        .join("\n");
    case "pascal":
      return text
        .split("\n")
        .map((line) => {
          const words = tokenizeLine(line);
          return words
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
            .join("");
        })
        .join("\n");
    case "snake":
      return text
        .split("\n")
        .map((line) => tokenizeLine(line).map((w) => w.toLowerCase()).join("_"))
        .join("\n");
    case "kebab":
      return text
        .split("\n")
        .map((line) => tokenizeLine(line).map((w) => w.toLowerCase()).join("-"))
        .join("\n");
    default:
      return text;
  }
}
