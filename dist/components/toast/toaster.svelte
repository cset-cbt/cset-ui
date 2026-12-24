<script lang="ts">
  import { toasts } from './toast-store';
  import Toast from './toast.svelte';

  let {
    position = 'bottom-right'
  }: { position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'top-center' | 'bottom-center' } = $props();

  const positions = {
    'top-left': 'top-0 left-0',
    'top-center': 'top-0 left-1/2 -translate-x-1/2',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-0 right-0'
  };
</script>

<div class="pointer-events-none fixed z-[80] flex w-full max-w-sm flex-col gap-2 p-4 {positions[position]}" aria-label="Thông báo">
  {#each $toasts as item (item.id)}
    <div class="pointer-events-auto"><Toast toast={item} /></div>
  {/each}
</div>
