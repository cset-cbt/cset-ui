export type SelectOption = {
    value: string;
    label: string;
    color?: string;
    disabled?: boolean;
};
import { Select } from 'bits-ui';
type $$ComponentProps = {
    label?: string;
    items?: SelectOption[];
    value?: string;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    size?: 'sm' | 'md' | 'field';
    onValueChange?: (value: string) => void;
    class?: string;
};
declare const Select: import("svelte").Component<$$ComponentProps, {}, "value">;
type Select = ReturnType<typeof Select>;
export default Select;
