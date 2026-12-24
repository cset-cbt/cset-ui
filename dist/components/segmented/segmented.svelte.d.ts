export interface SegmentedItem {
    value: string;
    label: string;
    href?: string;
    count?: number;
}
type $$ComponentProps = {
    value?: string;
    items: SegmentedItem[];
    label: string;
    onValueChange?: (value: string) => void;
    class?: string;
};
declare const Segmented: import("svelte").Component<$$ComponentProps, {}, "value">;
type Segmented = ReturnType<typeof Segmented>;
export default Segmented;
