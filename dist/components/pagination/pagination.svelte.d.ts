type $$ComponentProps = {
    page?: number;
    total?: number;
    pageSize?: number;
    siblingCount?: number;
    pageLabel?: string;
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    onPageChange?: (page: number) => void;
    class?: string;
};
declare const Pagination: import("svelte").Component<$$ComponentProps, {}, "page">;
type Pagination = ReturnType<typeof Pagination>;
export default Pagination;
