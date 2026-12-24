<script lang="ts">
  import type { Snippet } from 'svelte';

  let { striped = false, hoverable = true, class: className = '', children }: { striped?: boolean; hoverable?: boolean; class?: string; children?: Snippet } = $props();
</script>

<div class="surface-card w-full overflow-x-auto {className}">
  <table class="cset-table" class:is-striped={striped} class:is-hoverable={hoverable}>
    {@render children?.()}
  </table>
</div>

<style>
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
</style>
