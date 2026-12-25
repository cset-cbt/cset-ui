import type { IconName } from '../icon/icons';
export interface MenuItem {
    id: string;
    label: string;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    /** Leading icon, and a class that colours it. */
    icon?: IconName;
    iconClass?: string;
    /** Marks the current choice with a tick. */
    checked?: boolean;
    /** Makes the item a link. `external` opens it in a new tab. */
    href?: string;
    external?: boolean;
    /** Downloads the link under this file name. */
    download?: string;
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
