import { parse, printParseErrorCode } from "jsonc-parser";

export const ONE_MB = 1024 * 1024;
export const FIVE_MB = 5 * 1024 * 1024;

function offsetToLineCol(text, offset) {
  let line = 1;
  let col = 1;
  for (let i = 0; i < offset && i < text.length; i++) {
    if (text[i] === "\n") {
      line++;
      col = 1;
    } else {
      col++;
    }
  }
  return { line, column: col };
}

export function hasUnsafeIntegerLiteral(text) {
  // Match JSON number tokens that look like integers outside safe range
  const intMatches = text.match(/(?<=[:,[\s]|^)-?\d{16,}(?=[,\]}\s]|$)/gm);
  if (!intMatches) return false;
  for (const token of intMatches) {
    try {
      const bi = BigInt(token);
      if (bi > BigInt(Number.MAX_SAFE_INTEGER) || bi < BigInt(Number.MIN_SAFE_INTEGER)) {
        return true;
      }
    } catch {
      // Ignore malformed token
    }
  }
  return false;
}

export function processJson(input, { mode = "format", indent = "2" } = {}) {
  if (typeof input !== "string" || !input.trim()) {
    return { ok: false, error: "Paste JSON or open a .json file to validate or format." };
  }

  const byteSize = new TextEncoder().encode(input).length;
  if (byteSize > FIVE_MB) {
    return {
      ok: false,
      error: "Input exceeds the 5 MB limit. Split the file into smaller chunks.",
    };
  }

  const errors = [];
  const parsed = parse(input, errors, {
    disallowComments: true,
    allowTrailingComma: false,
  });

  if (errors.length > 0) {
    const first = errors[0];
    const { line, column } = offsetToLineCol(input, first.offset);
    const codeMsg = printParseErrorCode(first.error);
    return {
      ok: false,
      error: `Invalid JSON (${codeMsg}) at line ${line}, column ${column}.`,
      line,
      column,
    };
  }

  const unsafeIntegerWarning = hasUnsafeIntegerLiteral(input);
  let output;
  if (mode === "minify") {
    output = JSON.stringify(parsed);
  } else {
    const space = indent === "tab" ? "\t" : indent === "4" ? 4 : 2;
    output = JSON.stringify(parsed, null, space);
  }

  return {
    ok: true,
    output,
    unsafeIntegerWarning,
    byteSize,
  };
}
