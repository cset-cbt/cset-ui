import type { IconName } from './icon/icons';
export type SelectOption = {
    value: string;
    label: string;
    color?: string;
    /** Leading icon, and a class that colours it. */
    icon?: IconName;
    iconClass?: string;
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
    /** Validation message. Announced with the trigger and shown in danger colour. */
    error?: string;
    /** Help text, announced with the trigger. Replaced by `error` when both are set. */
    hint?: string;
    onValueChange?: (value: string) => void;
    class?: string;
};
declare const Select: import("svelte").Component<$$ComponentProps, {}, "value">;
type Select = ReturnType<typeof Select>;
export default Select;
