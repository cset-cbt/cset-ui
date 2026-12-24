export interface AccordionItem {
    value: string;
    title: string;
    content?: string;
    disabled?: boolean;
}
import { Accordion } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    items?: AccordionItem[];
    value?: string;
    class?: string;
    content?: Snippet<[AccordionItem]>;
};
declare const Accordion: import("svelte").Component<$$ComponentProps, {}, "value">;
type Accordion = ReturnType<typeof Accordion>;
export default Accordion;
