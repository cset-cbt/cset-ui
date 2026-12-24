<script lang="ts">
  import { Tooltip } from 'bits-ui';
  import type { Snippet } from 'svelte';

  let {
    content = '',
    shortcut = '',
    triggerLabel = '',
    delayDuration = 200,
    side = 'top',
    align = 'center',
    sideOffset = 6,
    class: className = '',
    children
  }: {
    content?: string;
    shortcut?: string;
    /** Accessible name of the trigger. Needed when the trigger is an icon only. */
    triggerLabel?: string;
    delayDuration?: number;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    children?: Snippet;
  } = $props();
</script>

<Tooltip.Provider {delayDuration}>
  <Tooltip.Root>
    <Tooltip.Trigger class="inline-flex" aria-label={triggerLabel || undefined}>{@render children?.()}</Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content
        {side}
        {align}
        {sideOffset}
        class="float-layer z-[70] inline-flex items-center gap-2 px-2.5 py-1.5 text-xs text-ink {className}"
      >
        <span>{content}</span>
        {#if shortcut}<kbd class="rounded border border-border bg-surface-muted px-1 font-mono text-[0.625rem] text-ink-muted">{shortcut}</kbd>{/if}
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
