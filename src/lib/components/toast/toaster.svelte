<script lang="ts">
  import { cubicIn } from 'svelte/easing';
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
  const fromBottom = $derived(position.startsWith('bottom'));
  const swipe = $derived(position.endsWith('right') ? 1 : position.endsWith('left') ? -1 : 0);

  const positions = {
    'top-left': 'top-0 left-0',
    'top-center': 'top-0 left-1/2 -translate-x-1/2',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-0 right-0'
  };

  const GAP = 10;
  const PEEK = 11;
  const VISIBLE = 3;

  // Collapsed, the newest toast sits in front of a short deck. Pointing at or focusing the deck
  // spreads it into a list and holds every countdown.
  let pointed = $state(false);
  let focused = $state(false);
  let pageHidden = $state(false);
  let heights = $state<Record<string, number>>({});
  const open = $derived(pointed || focused);
  const front = $derived(heights[$toasts[0]?.id ?? ''] ?? 0);

  const offsets = $derived.by(() => {
    let run = 0;
    return $toasts.map((item, index) => {
      const offset = open ? run : index * PEEK;
      run += (heights[item.id] ?? front) + GAP;
      return offset;
    });
  });
  const listHeight = $derived.by(() => {
    if ($toasts.length === 0) return 0;
    if (!open) return front + (Math.min($toasts.length, VISIBLE) - 1) * PEEK;
    return $toasts.reduce((sum, item) => sum + (heights[item.id] ?? front) + GAP, -GAP);
  });

  $effect(() => {
    if ($toasts.length === 0) {
      pointed = false;
      focused = false;
    }
  });

  $effect(() => {
    const track = () => (pageHidden = document.hidden);
    document.addEventListener('visibilitychange', track);
    return () => document.removeEventListener('visibilitychange', track);
  });

  function enter(_node: Element) {
    const from = fromBottom ? 1 : -1;
    return {
      duration: motionMs(460),
      css: (t: number) => {
        // A small overshoot, like the card landing on the deck.
        const s = 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
        return `transform: translateY(${from * (1 - s) * 115}%) scale(${0.92 + 0.08 * s}); opacity: ${Math.min(1, t * 2)}; filter: blur(${(1 - t) * 6}px)`;
      }
    };
  }

  function leave(_node: Element) {
    return {
      duration: motionMs(200),
      easing: cubicIn,
      css: (t: number) => `transform: scale(${0.94 + 0.06 * t}); opacity: ${t}; filter: blur(${(1 - t) * 4}px)`
    };
  }
</script>

<div
  class="pointer-events-none fixed z-[80] w-full max-w-[23.5rem] p-3 sm:p-4 {positions[position]}"
  role="region"
  aria-label={label ?? text.notifications}
>
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <ol
    class="relative m-0 list-none p-0 {$toasts.length > 0 ? 'pointer-events-auto' : ''}"
    style="height: {listHeight}px"
    onpointerenter={() => (pointed = true)}
    onpointerleave={() => (pointed = false)}
    onfocusin={() => (focused = true)}
    onfocusout={() => (focused = false)}
  >
    {#each $toasts as item, index (item.id)}
      {@const behind = !open && index > 0}
      <li
        class="slot {fromBottom ? 'bottom-0 origin-bottom' : 'top-0 origin-top'}"
        style="transform: translateY({(fromBottom ? -1 : 1) * (offsets[index] ?? 0)}px) scale({behind ? 1 - index * 0.055 : 1}); z-index: {20 -
          index}; opacity: {!open && index >= VISIBLE ? 0 : 1}"
      >
        <div in:enter out:leave>
          <Toast
            toast={item}
            closeLabel={closeLabel ?? text.closeNotification}
            paused={open || pageHidden}
            {swipe}
            {behind}
            clamp={behind && front > 0 ? front + 2 : null}
            bind:height={() => heights[item.id] ?? 0, (value) => (heights[item.id] = value)}
          />
        </div>
      </li>
    {/each}
  </ol>
</div>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .slot {
      position: absolute;
      inset-inline: 0;
      transition:
        transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 260ms ease;
    }
  }
</style>
