export interface RadioItem {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}
import { RadioGroup } from 'bits-ui';
type $$ComponentProps = {
    value?: string;
    items?: RadioItem[];
    name?: string;
    label?: string;
    onValueChange?: (value: string) => void;
    class?: string;
};
declare const RadioGroup: import("svelte").Component<$$ComponentProps, {}, "value">;
type RadioGroup = ReturnType<typeof RadioGroup>;
export default RadioGroup;
