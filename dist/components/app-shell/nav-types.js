export function isActive(item, pathname) {
    if (item.exact || item.href === '/')
        return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
/** The most specific match wins, so /calendar/availability does not also light up /calendar. */
export function activeHref(items, pathname) {
    return items
        .filter((item) => isActive(item, pathname))
        .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
