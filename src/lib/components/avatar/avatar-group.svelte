<script lang="ts">
  import type { Snippet } from 'svelte';

  let { overflowCount = 0, class: className = '', children }: { overflowCount?: number; class?: string; children?: Snippet } = $props();
</script>

<div class="flex items-center -space-x-2 p-0.5 {className}">
  {@render children?.()}
  {#if overflowCount > 0}
    <div class="relative z-10 grid size-8 place-items-center rounded-[30%] bg-surface-muted text-[0.6875rem] font-semibold text-ink ring-2 ring-surface">
      +{overflowCount}
    </div>
  {/if}
</div>
