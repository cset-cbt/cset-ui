import { Checkbox } from 'bits-ui';
type $$ComponentProps = {
    checked?: boolean;
    name?: string;
    label?: string;
    disabled?: boolean;
    /** Validation message. Announced with the checkbox and shown in danger colour. */
    error?: string;
    /** Help text, announced with the checkbox. Replaced by `error` when both are set. */
    hint?: string;
    onCheckedChange?: (checked: boolean) => void;
    class?: string;
};
declare const Checkbox: import("svelte").Component<$$ComponentProps, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
