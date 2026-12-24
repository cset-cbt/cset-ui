type Status = 'online' | 'busy' | 'away' | 'offline';
type $$ComponentProps = {
    src?: string | null;
    name?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    status?: Status;
    /** Screen-reader text per status. Defaults follow the library locale. */
    statusLabels?: Partial<Record<Status, string>>;
    class?: string;
};
declare const Avatar: import("svelte").Component<$$ComponentProps, {}, "">;
type Avatar = ReturnType<typeof Avatar>;
export default Avatar;
