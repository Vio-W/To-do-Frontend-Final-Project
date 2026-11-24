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
