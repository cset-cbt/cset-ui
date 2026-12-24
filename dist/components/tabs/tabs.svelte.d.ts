export interface TabItem {
    value: string;
    label: string;
    disabled?: boolean;
}
import { Tabs } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    value?: string;
    items?: TabItem[];
    variant?: 'segmented' | 'line';
    onValueChange?: (value: string) => void;
    class?: string;
    children?: Snippet;
};
declare const Tabs: import("svelte").Component<$$ComponentProps, {}, "value">;
type Tabs = ReturnType<typeof Tabs>;
export default Tabs;
