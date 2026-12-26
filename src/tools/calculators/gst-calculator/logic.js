export function formatInrFromPaise(paise) {
  const rupees = paise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rupees);
}

export function calculateGst({ amount, rate, mode = "add", supplyType = "intra" }) {
  const rawAmount = typeof amount === "string" ? amount.trim() : String(amount ?? "");
  const rawRate = typeof rate === "string" ? rate.trim() : String(rate ?? "");

  if (rawAmount === "") {
    return { ok: false, error: "Enter an amount to calculate GST." };
  }
  const numAmount = Number(rawAmount);
  if (!Number.isFinite(numAmount) || numAmount < 0) {
    return { ok: false, error: "Amount must be a non-negative number." };
  }

  if (rawRate === "") {
    return { ok: false, error: "Enter a GST rate between 0% and 100%." };
  }
  const numRate = Number(rawRate);
  if (!Number.isFinite(numRate) || numRate < 0 || numRate > 100) {
    return { ok: false, error: "GST rate must be between 0 and 100." };
  }

  const inputPaise = Math.round(numAmount * 100);
  let basePaise;
  let taxPaise;
  let totalPaise;

  if (mode === "remove") {
    totalPaise = inputPaise;
    basePaise = Math.round((totalPaise * 100) / (100 + numRate));
    taxPaise = totalPaise - basePaise;
  } else {
    basePaise = inputPaise;
    taxPaise = Math.round((basePaise * numRate) / 100);
    totalPaise = basePaise + taxPaise;
  }

  let cgstPaise = 0;
  let sgstPaise = 0;
  let igstPaise = 0;

  if (supplyType === "inter") {
    igstPaise = taxPaise;
  } else {
    cgstPaise = Math.floor(taxPaise / 2);
    sgstPaise = taxPaise - cgstPaise;
  }

  return {
    ok: true,
    mode,
    supplyType,
    rate: numRate,
    basePaise,
    taxPaise,
    totalPaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    formatted: {
      base: formatInrFromPaise(basePaise),
      tax: formatInrFromPaise(taxPaise),
      total: formatInrFromPaise(totalPaise),
      cgst: formatInrFromPaise(cgstPaise),
      sgst: formatInrFromPaise(sgstPaise),
      igst: formatInrFromPaise(igstPaise),
    },
  };
}
