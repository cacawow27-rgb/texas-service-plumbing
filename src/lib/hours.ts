import { BUSINESS_INFO } from "@/data/business";

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  todayHours: string;
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function getBusinessOpenStatus(now: Date = new Date()): OpenStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_INFO.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "08";
  const minStr = parts.find((p) => p.type === "minute")?.value ?? "00";

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayIndex = dayMap[weekdayStr] ?? 1;
  const currentMinutes = (Number(hourStr) % 24) * 60 + Number(minStr);
  const today = BUSINESS_INFO.hours.find((h) => h.dayIndex === dayIndex) ?? BUSINESS_INFO.hours[1];

  if (!today.open || !today.close) {
    return {
      isOpen: false,
      label: "Closed Today",
      detail: "Opens Monday at 8:00 AM CT",
      todayHours: "Closed",
    };
  }

  const openMinutes = parseMinutes(today.open);
  const closeMinutes = parseMinutes(today.close);

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: "Open Now",
      detail: `Closes at ${today.display.split("–")[1]?.trim() ?? ""} CT`,
      todayHours: today.display,
    };
  }

  if (currentMinutes < openMinutes) {
    return {
      isOpen: false,
      label: "Closed Now",
      detail: "Opens today at 8:00 AM CT",
      todayHours: today.display,
    };
  }

  // After closing time
  const nextDayIndex = (dayIndex + 1) % 7;
  const tomorrow = BUSINESS_INFO.hours.find((h) => h.dayIndex === nextDayIndex);
  const nextDetail =
    tomorrow && tomorrow.open
      ? `Opens tomorrow at 8:00 AM CT`
      : "Opens Monday at 8:00 AM CT";

  return {
    isOpen: false,
    label: "Closed Now",
    detail: nextDetail,
    todayHours: today.display,
  };
}
