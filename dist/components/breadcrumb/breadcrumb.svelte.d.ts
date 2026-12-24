export interface BreadcrumbItem {
    href?: string;
    label: string;
}
type $$ComponentProps = {
    items?: BreadcrumbItem[];
    label?: string;
    class?: string;
};
declare const Breadcrumb: import("svelte").Component<$$ComponentProps, {}, "">;
type Breadcrumb = ReturnType<typeof Breadcrumb>;
export default Breadcrumb;
