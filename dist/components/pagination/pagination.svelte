<script lang="ts">
  import Icon from '../icon/icon.svelte';
  import { paginationRange } from './pagination-range';
  import { uiLocale, uiText } from '../../i18n';

  let {
    page = $bindable(1),
    total = 0,
    pageSize = 10,
    siblingCount = 1,
    pageLabel,
    label,
    previousLabel,
    nextLabel,
    onPageChange,
    class: className = ''
  }: {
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
  } = $props();

  const text = $derived(uiText($uiLocale));
  const totalPages = $derived(Math.max(1, Math.ceil(total / pageSize)));
  const pages = $derived(paginationRange(page, totalPages, siblingCount));

  function setPage(next: number) {
    if (next < 1 || next > totalPages || next === page) return;
    page = next;
    onPageChange?.(next);
  }
  const step = 'grid h-(--control-sm) min-w-(--control-sm) cursor-pointer place-items-center rounded-control border border-transparent px-2 hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40';
</script>

<nav aria-label={label ?? text.pagination} class="flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] select-none {className}">
  <p class="text-ink-muted">{pageLabel ?? text.page} <strong class="text-ink">{page}</strong> / {totalPages}</p>
  <div class="flex items-center gap-1">
    <button type="button" class={step} disabled={page <= 1} onclick={() => setPage(page - 1)} aria-label={previousLabel ?? text.previousPage}><Icon name="chevron-left" /></button>
    {#each pages as entry, index (index)}
      {#if entry === null}
        <span class="grid size-8 place-items-center text-ink-muted">...</span>
      {:else}
        <button
          type="button"
          class="{step} {entry === page ? '!border-border-strong bg-surface-muted font-semibold text-ink' : ''}"
          onclick={() => setPage(entry)}
          aria-current={entry === page ? 'page' : undefined}
        >
          {entry}
        </button>
      {/if}
    {/each}
    <button type="button" class={step} disabled={page >= totalPages} onclick={() => setPage(page + 1)} aria-label={nextLabel ?? text.nextPage}><Icon name="chevron-right" /></button>
  </div>
</nav>
