<script lang="ts">
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { fly } from 'svelte/transition';
  import { toasts } from './toast-store';
  import Toast from './toast.svelte';
  import { uiLocale, uiText } from '../../i18n';
  import { motionMs } from '../../motion';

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
  // Newest sits nearest the screen edge the stack grows from.
  const fromBottom = $derived(position.startsWith('bottom'));

  const positions = {
    'top-left': 'top-0 left-0',
    'top-center': 'top-0 left-1/2 -translate-x-1/2',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-0 right-0'
  };
</script>

<div
  class="pointer-events-none fixed z-[80] flex w-full max-w-[24rem] gap-2 p-3 sm:p-4 {fromBottom ? 'flex-col-reverse' : 'flex-col'} {positions[position]}"
  role="region"
  aria-label={label ?? text.notifications}
>
  {#each $toasts as item (item.id)}
    <div
      class="pointer-events-auto"
      animate:flip={{ duration: motionMs(200), easing: cubicOut }}
      in:fly={{ y: fromBottom ? 24 : -24, duration: motionMs(240), easing: cubicOut }}
      out:fly={{ x: 32, duration: motionMs(160), easing: cubicOut }}
    >
      <Toast toast={item} closeLabel={closeLabel ?? text.closeNotification} />
    </div>
  {/each}
</div>
