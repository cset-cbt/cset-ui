import { writable } from 'svelte/store';
const TEXT = {
    vi: {
        close: 'Đóng',
        closeNotification: 'Đóng thông báo',
        notifications: 'Thông báo',
        theme: 'Đổi giao diện sáng / tối',
        choose: 'Chọn...',
        commandPlaceholder: 'Nhập lệnh hoặc tìm kiếm...',
        noResults: 'Không tìm thấy kết quả.',
        pagination: 'Phân trang',
        page: 'Trang',
        previousPage: 'Trang trước',
        nextPage: 'Trang sau',
        chooseDate: 'Chọn ngày...',
        today: 'Hôm nay',
        previousMonth: 'Tháng trước',
        nextMonth: 'Tháng sau',
        confirmTitle: 'Xác nhận hành động',
        confirmDescription: 'Thao tác này không thể hoàn tác.',
        confirm: 'Xác nhận',
        cancel: 'Hủy bỏ',
        slider: 'Thanh trượt',
        breadcrumb: 'Đường dẫn',
        online: 'Trực tuyến',
        busy: 'Bận',
        away: 'Vắng mặt',
        offline: 'Ngoại tuyến'
    },
    en: {
        close: 'Close',
        closeNotification: 'Close notification',
        notifications: 'Notifications',
        theme: 'Switch light and dark theme',
        choose: 'Select...',
        commandPlaceholder: 'Type a command or search...',
        noResults: 'No results found.',
        pagination: 'Pagination',
        page: 'Page',
        previousPage: 'Previous page',
        nextPage: 'Next page',
        chooseDate: 'Choose a date...',
        today: 'Today',
        previousMonth: 'Previous month',
        nextMonth: 'Next month',
        confirmTitle: 'Confirm action',
        confirmDescription: 'This action cannot be undone.',
        confirm: 'Confirm',
        cancel: 'Cancel',
        slider: 'Slider',
        breadcrumb: 'Breadcrumb',
        online: 'Online',
        busy: 'Busy',
        away: 'Away',
        offline: 'Offline'
    }
};
const locale = writable('vi');
/** Current library locale. Components subscribe to it, so changing it re-renders their default labels. */
export const uiLocale = { subscribe: locale.subscribe };
/** Sets the language of the library's default labels. Vietnamese is the default. */
export function setUiLocale(next) {
    locale.set(next);
}
export function uiText(current) {
    return TEXT[current];
}
