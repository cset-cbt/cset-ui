type $$ComponentProps = {
    value?: string;
    label?: string;
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    locale?: string;
    todayLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    onValueChange?: (value: string) => void;
};
declare const DatePicker: import("svelte").Component<$$ComponentProps, {}, "value">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
