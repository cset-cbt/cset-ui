<script lang="ts">
  import { toasts } from './toast-store';
  import Toast from './toast.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let {
    position = 'bottom-right',
    label,
    closeLabel
  }: {
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'top-center' | 'bottom-center';
    label?: string;
    closeLabel?: string;
  } = $props();

  const text = $derived(uiText($uiLocale));

  const positions = {
    'top-left': 'top-0 left-0',
    'top-center': 'top-0 left-1/2 -translate-x-1/2',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-0 right-0'
  };
</script>

<div class="pointer-events-none fixed z-[80] flex w-full max-w-sm flex-col gap-2 p-4 {positions[position]}" role="region" aria-label={label ?? text.notifications}>
  {#each $toasts as item (item.id)}
    <div class="pointer-events-auto"><Toast toast={item} closeLabel={closeLabel ?? text.closeNotification} /></div>
  {/each}
</div>
