<script module lang="ts">
  export interface SegmentedItem {
    value: string;
    label: string;
    href?: string;
    count?: number;
  }
</script>

<script lang="ts">
  let {
    value = $bindable(''),
    items,
    label,
    onValueChange,
    class: className = ''
  }: { value?: string; items: SegmentedItem[]; label: string; onValueChange?: (value: string) => void; class?: string } = $props();

  function select(next: string) {
    value = next;
    onValueChange?.(next);
  }
  const item = 'inline-flex h-(--control-sm) shrink-0 cursor-pointer items-center gap-1.5 rounded-control border px-3 text-sm font-medium whitespace-nowrap no-underline';
</script>

<div class="inline-flex max-w-full gap-1 overflow-x-auto {className}" role="group" aria-label={label}>
  {#each items as entry (entry.value)}
    {@const active = entry.value === value}
    <svelte:element
      this={entry.href ? 'a' : 'button'}
      type={entry.href ? undefined : 'button'}
      href={entry.href}
      role={entry.href ? undefined : 'button'}
      aria-current={entry.href && active ? 'page' : undefined}
      aria-pressed={entry.href ? undefined : active}
      class="{item} {active ? 'border-border-strong bg-surface-muted text-ink' : 'border-transparent text-ink-muted hover:bg-surface-muted hover:text-ink'}"
      onclick={() => select(entry.value)}
    >
      {entry.label}
      {#if entry.count !== undefined}<span class="font-mono text-[0.6875rem] text-ink-muted">{entry.count}</span>{/if}
    </svelte:element>
  {/each}
</div>
