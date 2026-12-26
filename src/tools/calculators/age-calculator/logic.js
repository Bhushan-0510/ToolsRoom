const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonthUtc(year, month1To12) {
  return new Date(Date.UTC(year, month1To12, 0)).getUTCDate();
}

export function parseIsoCalendarDate(str) {
  if (typeof str !== "string") return null;
  const match = ISO_RE.exec(str.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day, utcMs: dt.getTime() };
}

export function formatUtcIso(year, month, day) {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getLocalTodayIso(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getBirthdayInYear(birthMonth, birthDay, targetYear) {
  if (birthMonth === 2 && birthDay === 29 && !isLeapYear(targetYear)) {
    return { year: targetYear, month: 3, day: 1, utcMs: Date.UTC(targetYear, 2, 1) };
  }
  return {
    year: targetYear,
    month: birthMonth,
    day: birthDay,
    utcMs: Date.UTC(targetYear, birthMonth - 1, birthDay),
  };
}

export function calculateAge(birthDateStr, asOfDateStr) {
  const birth = parseIsoCalendarDate(birthDateStr);
  if (!birth) {
    return { ok: false, error: "Enter a valid birth date (YYYY-MM-DD)." };
  }
  const asOf = parseIsoCalendarDate(asOfDateStr);
  if (!asOf) {
    return { ok: false, error: "Enter a valid 'as-of' date (YYYY-MM-DD)." };
  }
  if (birth.utcMs > asOf.utcMs) {
    return { ok: false, error: "Birth date cannot be in the future relative to the as-of date." };
  }

  let years = asOf.year - birth.year;
  let months = asOf.month - birth.month;
  let days = asOf.day - birth.day;

  if (days < 0) {
    months -= 1;
    const prevMonth = asOf.month === 1 ? 12 : asOf.month - 1;
    const prevMonthYear = asOf.month === 1 ? asOf.year - 1 : asOf.year;
    days += daysInMonthUtc(prevMonthYear, prevMonth);
    if (days < 0) {
      days = asOf.day;
    }
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const MS_PER_DAY = 86400000;
  const totalDays = Math.round((asOf.utcMs - birth.utcMs) / MS_PER_DAY);

  let nextBday = getBirthdayInYear(birth.month, birth.day, asOf.year);
  if (nextBday.utcMs < asOf.utcMs) {
    nextBday = getBirthdayInYear(birth.month, birth.day, asOf.year + 1);
  }
  const daysToNextBirthday = Math.round((nextBday.utcMs - asOf.utcMs) / MS_PER_DAY);

  return {
    ok: true,
    years,
    months,
    days,
    totalDays,
    daysToNextBirthday,
    nextBirthdayIso: formatUtcIso(nextBday.year, nextBday.month, nextBday.day),
    isLeapBirthday: birth.month === 2 && birth.day === 29,
  };
}
