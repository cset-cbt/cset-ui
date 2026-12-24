import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
type $$ComponentProps = HTMLAttributes<HTMLDivElement> & {
    ticks?: boolean;
    interactive?: boolean;
    children?: Snippet;
};
declare const Card: import("svelte").Component<$$ComponentProps, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
