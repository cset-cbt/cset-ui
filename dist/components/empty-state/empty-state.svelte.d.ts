import type { Snippet } from 'svelte';
import type { IconName } from '../icon/icons';
type $$ComponentProps = {
    title: string;
    description?: string;
    icon?: IconName;
    class?: string;
    children?: Snippet;
};
declare const EmptyState: import("svelte").Component<$$ComponentProps, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
