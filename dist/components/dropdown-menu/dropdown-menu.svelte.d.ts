export interface MenuItem {
    id: string;
    label: string;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
}
import { DropdownMenu } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    items?: (MenuItem | 'separator')[];
    open?: boolean;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
};
declare const DropdownMenu: import("svelte").Component<$$ComponentProps, {}, "open">;
type DropdownMenu = ReturnType<typeof DropdownMenu>;
export default DropdownMenu;
