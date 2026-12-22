import { addDays, format, getDay, parseISO } from "date-fns";

export type Priority = 1 | 2 | 3 | 4;
export type Repeat = "daily" | "weekdays" | "weekly" | "monthly" | "yearly";
export type ParsedTask = { title: string; due?: string; time?: string; priority?: Priority; repeat?: Repeat };

const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const REPEAT: Record<string, Repeat> = { day: "daily", weekday: "weekdays", week: "weekly", month: "monthly", year: "yearly" };

/**
 * Reads “Call the bank tomorrow at 4pm p2” for a day, a time, a priority and a repeat, and returns the words that are left as
 * the title. `today` is yyyy-MM-dd. A bare “at 4” is left alone, because it could be anything.
 */
export function parseTask(text: string, today: string): ParsedTask {
  let rest = ` ${text} `;
  const out: ParsedTask = { title: "" };
  const plus = (n: number) => format(addDays(parseISO(today), n), "yyyy-MM-dd");
  const weekday = getDay(parseISO(today));
  // `use` returns false to leave the words where they are
  const take = (re: RegExp, use: (m: RegExpExecArray) => boolean | void) => {
    const m = re.exec(rest);
    if (m && use(m) !== false) rest = rest.replace(m[0], " ");
  };

  take(/\sp([1-4])(?=\s)/i, (m) => {
    out.priority = Number(m[1]) as Priority;
  });
  take(/\severy (day|weekday|week|month|year)(?=\s)/i, (m) => {
    out.repeat = REPEAT[m[1]!.toLowerCase()];
  });
  take(/\s(today|tonight|tomorrow)(?=\s)/i, (m) => {
    out.due = m[1]!.toLowerCase() === "tomorrow" ? plus(1) : today;
  });
  if (!out.due)
    take(/\snext week(?=\s)/i, () => {
      out.due = plus((8 - weekday) % 7 || 7);
    });
  if (!out.due)
    take(/\s(?:on )?(sun(?:day)?|mon(?:day)?|tue(?:s(?:day)?)?|wed(?:nesday)?|thu(?:rs(?:day)?)?|fri(?:day)?|sat(?:urday)?)(?=\s)/i, (m) => {
      out.due = plus((DAYS.indexOf(m[1]!.slice(0, 3).toLowerCase()) - weekday + 7) % 7 || 7);
    });
  take(/\sat (\d{1,2})(?::(\d{2}))?\s?(am|pm)(?=\s)|\sat (\d{1,2}):(\d{2})(?=\s)/i, (m) => {
    const half = m[3]?.toLowerCase();
    let hour = Number(m[1] ?? m[4]);
    const minute = Number(m[2] ?? m[5] ?? 0);
    if (minute > 59 || hour > 23 || (half && (hour < 1 || hour > 12))) return false;
    if (half) hour = (hour % 12) + (half === "pm" ? 12 : 0);
    out.time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    out.due ??= today;
  });
  out.title = rest.replace(/\s+/g, " ").trim();
  return out;
}

/** “Today”, “Tomorrow”, “Fri” within the week, else “14 Jan”. */
export function dayLabel(day: string, today: string): string {
  const d = parseISO(day);
  if (day === today) return "Today";
  if (day === format(addDays(parseISO(today), 1), "yyyy-MM-dd")) return "Tomorrow";
  if (day === format(addDays(parseISO(today), -1), "yyyy-MM-dd")) return "Yesterday";
  if (day > today && day < format(addDays(parseISO(today), 7), "yyyy-MM-dd")) return format(d, "EEE");
  return format(d, day.slice(0, 4) === today.slice(0, 4) ? "d MMM" : "d MMM yyyy");
}

/** “16:30” → “4:30 pm”, “16:00” → “4 pm”. */
export function timeLabel(time: string): string {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}
