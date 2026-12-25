<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    striped = false,
    hoverable = true,
    stack = false,
    class: className = '',
    children
  }: { striped?: boolean; hoverable?: boolean; stack?: boolean; class?: string; children?: Snippet } = $props();
</script>

<div class="surface-card w-full overflow-x-auto {className}">
  <table class="cset-table" class:is-striped={striped} class:is-hoverable={hoverable} class:is-stacked={stack}>
    {@render children?.()}
  </table>
</div>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .cset-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.875rem;
    }
    .cset-table :global(th) {
      padding: 0.75rem 1rem;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--ui-ink-muted);
      background: var(--ui-surface-muted);
      border-bottom: 1px solid var(--ui-border);
      white-space: nowrap;
    }
    .cset-table :global(td) {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--ui-border);
      vertical-align: middle;
    }
    .cset-table :global(tbody tr:last-child td) {
      border-bottom: 0;
    }
    .is-striped :global(tbody tr:nth-child(even)) {
      background: color-mix(in srgb, var(--ui-surface-muted) 45%, transparent);
    }
    .is-hoverable :global(tbody tr:hover) {
      background: color-mix(in srgb, var(--ui-accent) 5%, transparent);
    }
    /* Phones: each row becomes a labelled card. Cells need data-label="Column name". */
    @media (max-width: 39.99rem) {
      .is-stacked {
        display: block;
      }
      .is-stacked :global(thead) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
      .is-stacked :global(tbody),
      .is-stacked :global(tr) {
        display: block;
      }
      .is-stacked :global(tr) {
        border-bottom: 1px solid var(--ui-border);
      }
      .is-stacked :global(tbody tr:last-child) {
        border-bottom: 0;
      }
      .is-stacked :global(th),
      .is-stacked :global(td) {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.5rem 1rem;
        border-bottom: 0;
        background: transparent;
        text-align: right;
        white-space: normal;
      }
      .is-stacked :global(td[data-label]::before) {
        content: attr(data-label);
        color: var(--ui-ink-muted);
        font-size: 0.75rem;
        text-align: left;
      }
    }
  }
</style>
