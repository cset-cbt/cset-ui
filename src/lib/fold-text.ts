/**
 * Normalises text for search: lowercase, tone marks removed, "đ" as "d".
 * "Nguyễn Đặng" folds to "nguyen dang", so both "nguyen" and "dang" match.
 */
export function foldText(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu, '').replace(/đ/g, 'd');
}
