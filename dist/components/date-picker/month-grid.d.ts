/** Local calendar date as YYYY-MM-DD (no UTC shifting). `month` is zero based. */
export declare function isoDate(year: number, month: number, day: number): string;
/** Days of a month padded so the first column is Monday. */
export declare function monthCells(year: number, month: number): (number | null)[];
