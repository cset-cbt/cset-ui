import type { HTMLInputAttributes } from 'svelte/elements';
type $$ComponentProps = Omit<HTMLInputAttributes, 'value' | 'class'> & {
    value?: string;
    label: string;
    class?: string;
};
declare const SearchInput: import("svelte").Component<$$ComponentProps, {}, "value">;
type SearchInput = ReturnType<typeof SearchInput>;
export default SearchInput;
