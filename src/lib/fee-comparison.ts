/**
 * Convert a localized text field to a decimal string. Validate the grouping
 * before removing separators so "1,2,3" can't silently turn into "123".
 */
export function decimalInput(
  value: string,
  field: "rate" | "volume",
  decimal = ".",
): string | null {
  if (value.length > 64) return null;
  let text = value.normalize("NFKC").trim()
    .replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 15))
    .replaceAll("٫", ".").replaceAll("٬", ",");
  if (field === "rate") {
    text = text.replace(/[%٪]$/, "").trim().replace(",", ".");
  } else {
    if (decimal === "," && text.includes(",")) {
      // Comma-decimal locales use spaces or periods for grouped amounts.
      if (/^\d{1,3}(?:\.\d{3})+,\d+$/.test(text)) text = text.replaceAll(".", "");
      if (text.includes(".")) return null;
      text = text.replace(",", ".");
    }
    if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(text)) text = text.replaceAll(",", "");
    if (/^\d{1,3}(?: \d{3})+(?:\.\d+)?$/.test(text)) text = text.replaceAll(" ", "");
  }

  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  if (field === "rate") {
    const [whole, fraction = ""] = text.split(".");
    if (Number(whole) > 100 || (Number(whole) === 100 && /[1-9]/.test(fraction))) return null;
  } else if (!Number.isSafeInteger(Math.ceil(Number(text)) * 100)) {
    return null;
  }
  return text;
}

/**
 * USD cents = volume in dollars × percentage points. Keep the decimal
 * precision until the last step so a half cent always rounds up, even
 * when the equivalent binary floating-point product is just below .5.
 */
function feeCents(volume: string, rate: string): number | null {
  const v = decimalInput(volume, "volume");
  const r = decimalInput(rate, "rate");
  if (v === null || r === null) return null;
  const decimals = (s: string) => s.split(".")[1]?.length ?? 0;
  const divisor = BigInt("1" + "0".repeat(decimals(v) + decimals(r)));
  const product = BigInt(v.replace(".", "")) * BigInt(r.replace(".", ""));
  return Number((product + divisor / BigInt(2)) / divisor);
}

/** Missing and invalid inputs never imply zero fees. */
export function estimateFee(volume: string, rate: string): number | null {
  const cents = feeCents(volume, rate);
  return cents === null ? null : cents / 100;
}

export function feeDifference(volume: string, rates: string[]): number | null {
  const cents = rates
    .map((rate) => feeCents(volume, rate))
    .filter((fee): fee is number => fee !== null);
  if (cents.length < 2) return null;
  return (Math.max(...cents) - Math.min(...cents)) / 100;
}
