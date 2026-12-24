/** Local calendar date as YYYY-MM-DD (no UTC shifting). `month` is zero based. */
export function isoDate(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
/** Days of a month padded so the first column is Monday. */
export function monthCells(year, month) {
    const leading = (new Date(year, month, 1).getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    return [...Array(leading).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
}
