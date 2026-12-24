import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';
type Props = {
    label: string;
    value?: string | number | null;
    /** Renders a textarea. Four rows unless `rows` is given. */
    multiline?: boolean;
    rows?: number;
    hint?: string;
    error?: string;
    id?: string;
    class?: string;
} & Omit<HTMLInputAttributes, 'value' | 'class' | 'id'> & Omit<HTMLTextareaAttributes, 'value' | 'class' | 'id'>;
declare const InputField: import("svelte").Component<Props, {}, "value">;
type InputField = ReturnType<typeof InputField>;
export default InputField;
