export function isCryptoUuidAvailable() {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.crypto !== "undefined" &&
    typeof globalThis.crypto.randomUUID === "function"
  );
}

export function generateUuids({ count = 5, uppercase = false, noHyphens = false } = {}) {
  if (!isCryptoUuidAvailable()) {
    return {
      ok: false,
      error: "crypto.randomUUID() is unavailable in this browser context (requires a secure context).",
      values: [],
    };
  }

  const num = Number(count);
  if (!Number.isInteger(num) || num < 1 || num > 1000) {
    return {
      ok: false,
      error: "Count must be a whole number between 1 and 1000.",
      values: [],
    };
  }

  const values = [];
  for (let i = 0; i < num; i++) {
    let uuid = globalThis.crypto.randomUUID();
    if (noHyphens) uuid = uuid.replace(/-/g, "");
    if (uppercase) uuid = uuid.toUpperCase();
    values.push(uuid);
  }

  return { ok: true, values };
}
