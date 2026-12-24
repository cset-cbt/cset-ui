export interface CommandItem {
    id: string;
    label: string;
    shortcut?: string;
    onSelect: () => void;
}
export interface CommandGroup {
    title: string;
    items: CommandItem[];
}
type $$ComponentProps = {
    open?: boolean;
    placeholder?: string;
    emptyText?: string;
    groups?: CommandGroup[];
};
declare const CommandPalette: import("svelte").Component<$$ComponentProps, {}, "open">;
type CommandPalette = ReturnType<typeof CommandPalette>;
export default CommandPalette;
