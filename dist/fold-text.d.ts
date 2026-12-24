/**
 * Normalises text for search: lowercase, tone marks removed, "đ" as "d".
 * "Nguyễn Đặng" folds to "nguyen dang", so both "nguyen" and "dang" match.
 */
export declare function foldText(value: string): string;
