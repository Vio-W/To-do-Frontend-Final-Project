export function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}
export function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
}
export function getMinimumTime(dateKey, now = new Date()) {
    if (dateKey !== toDateKey(now))
        return "";
    const minimum = new Date(now);
    minimum.setSeconds(0, 0);
    if (minimum.getTime() < now.getTime())
        minimum.setMinutes(minimum.getMinutes() + 1);
    return `${String(minimum.getHours()).padStart(2, "0")}:${String(minimum.getMinutes()).padStart(2, "0")}`;
}
export function isDateTimeInPast(dateKey, time, now = new Date()) {
    if (!dateKey)
        return false;
    const todayKey = toDateKey(now);
    if (dateKey < todayKey)
        return true;
    if (dateKey > todayKey || !time)
        return false;
    const [hour, minute] = time.split(":").map(Number);
    const selected = new Date(now);
    selected.setHours(hour, minute, 0, 0);
    return selected.getTime() < now.getTime();
}
export function makeId(prefix = "item") {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return `${prefix}-${crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
export function formatDate(date, options = {
    month: "short",
    day: "numeric",
}) {
    if (!date)
        return "No due date";
    const parsed = new Date(`${date}T00:00:00`);
    if (Number.isNaN(parsed.getTime()))
        return "Invalid date";
    return new Intl.DateTimeFormat(undefined, options).format(parsed);
}
