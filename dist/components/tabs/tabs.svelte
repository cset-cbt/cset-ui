<script module lang="ts">
  export interface TabItem {
    value: string;
    label: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { Tabs } from 'bits-ui';
  import type { Snippet } from 'svelte';

  let {
    value = $bindable(''),
    items = [],
    variant = 'segmented',
    onValueChange,
    class: className = '',
    children
  }: {
    value?: string;
    items?: TabItem[];
    variant?: 'segmented' | 'line';
    onValueChange?: (value: string) => void;
    class?: string;
    children?: Snippet;
  } = $props();

  const list = { segmented: 'inline-flex gap-1', line: 'flex gap-1 border-b border-border' };
  const trigger = {
    segmented: 'h-(--control-sm) rounded-control border border-transparent px-3 data-[state=active]:border-border-strong data-[state=active]:bg-surface-muted data-[state=active]:text-ink',
    line: 'relative h-10 px-3 data-[state=active]:text-ink data-[state=active]:after:absolute data-[state=active]:after:inset-x-3 data-[state=active]:after:-bottom-px data-[state=active]:after:h-0.5 data-[state=active]:after:rounded-full data-[state=active]:after:bg-ink'
  };
</script>

<Tabs.Root bind:value onValueChange={(next) => onValueChange?.(next)} class="w-full space-y-4 {className}">
  <Tabs.List class="max-w-full overflow-x-auto {list[variant]}">
    {#each items as item (item.value)}
      <Tabs.Trigger
        value={item.value}
        disabled={item.disabled}
        class="cursor-pointer text-sm font-medium whitespace-nowrap text-ink-muted select-none hover:text-ink disabled:cursor-not-allowed disabled:opacity-45 {trigger[variant]}"
      >
        {item.label}
      </Tabs.Trigger>
    {/each}
  </Tabs.List>
  {@render children?.()}
</Tabs.Root>
