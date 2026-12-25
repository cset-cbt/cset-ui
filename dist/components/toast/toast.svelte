<script lang="ts">
  import { dismissToast, type ToastItem } from './toast-store';
  import ToastIcon from './toast-icon.svelte';
  import { createSwipe } from './toast-swipe.svelte';
  import Icon from '../icon/icon.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let {
    toast,
    closeLabel,
    paused = false,
    swipe = 1,
    clamp = null,
    behind = false,
    height = $bindable(0)
  }: {
    toast: ToastItem;
    closeLabel?: string;
    paused?: boolean;
    /** Direction a swipe dismisses in: 1 right, -1 left, 0 either. */
    swipe?: 1 | -1 | 0;
    /** Fixed height while the toast waits behind the front one. */
    clamp?: number | null;
    behind?: boolean;
    height?: number;
  } = $props();

  const text = $derived(uiText($uiLocale));

  // Time left survives pauses; an update in place starts it again.
  let left = 0;
  let seen = -1;
  $effect(() => {
    const revision = toast.revision ?? 0;
    if (revision !== seen) {
      seen = revision;
      left = toast.duration ?? 0;
    }
    if (paused || left <= 0) return;
    const startedAt = Date.now();
    const timer = setTimeout(() => dismissToast(toast.id), left);
    return () => {
      clearTimeout(timer);
      left = Math.max(800, left - (Date.now() - startedAt));
    };
  });

  const drag = createSwipe(
    () => swipe,
    () => dismissToast(toast.id)
  );
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="toast group"
  class:dragging={drag.dragging}
  class:behind
  class:flung={drag.flung}
  data-type={toast.type}
  style="translate: {drag.x}px 0; {height > 0 ? `height: ${clamp ?? height + 2}px` : ''}"
  role={toast.type === 'error' ? 'alert' : 'status'}
  onpointerdown={drag.down}
  onpointermove={drag.move}
  onpointerup={drag.up}
  onpointercancel={drag.up}
>
  <div class="body" bind:offsetHeight={height}>
    {#key `${toast.type}-${toast.revision ?? 0}`}
      <ToastIcon type={toast.type} duration={toast.duration} {paused} />
    {/key}

    <div class="min-w-0 flex-1">
      <p class="text-sm leading-5 font-semibold tracking-tight break-words text-ink">{toast.title}</p>
      {#if toast.description}<p class="mt-0.5 text-sm leading-5 break-words text-ink-muted">{toast.description}</p>{/if}
      {#if toast.action}
        <button
          type="button"
          class="mt-2 inline-flex h-(--control-sm) cursor-pointer items-center rounded-control border border-border-strong bg-surface px-3 text-xs font-semibold text-ink hover:bg-surface-muted"
          onclick={() => {
            toast.action?.onClick();
            dismissToast(toast.id);
          }}
        >
          {toast.action.label}
        </button>
      {/if}
    </div>

    <button
      type="button"
      class="grid size-6 shrink-0 cursor-pointer place-items-center rounded-chip text-ink-muted opacity-55 group-hover:opacity-100 hover:bg-surface-muted hover:text-ink focus-visible:opacity-100 pointer-coarse:size-9"
      onclick={() => dismissToast(toast.id)} aria-label={closeLabel ?? text.closeNotification}>
      <Icon name="close" size={0.75} />
    </button>
  </div>
</div>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .toast {
      --tone: var(--ui-accent);
      position: relative;
      overflow: hidden;
      border-radius: var(--ui-radius-panel);
      border: 1px solid color-mix(in srgb, var(--ui-ink) 11%, transparent);
      background:
        radial-gradient(14rem 6rem at 0% 0%, color-mix(in srgb, var(--tone) 13%, transparent), transparent 70%),
        color-mix(in srgb, var(--ui-surface) 84%, transparent);
      backdrop-filter: blur(1.125rem) saturate(170%);
      box-shadow:
        0 1px 0 color-mix(in srgb, #fff 45%, transparent) inset,
        0 0.125rem 0.375rem rgb(0 0 0 / 0.06),
        0 1.125rem 2.5rem -1rem rgb(0 0 0 / 0.28);
      touch-action: pan-y;
      cursor: grab;
      user-select: none;
      transition:
        translate 320ms cubic-bezier(0.22, 1.2, 0.36, 1),
        height 320ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 180ms ease;
    }
    :global([data-theme='dark']) .toast {
      border-color: rgb(255 255 255 / 0.1);
      background:
        radial-gradient(14rem 6rem at 0% 0%, color-mix(in srgb, var(--tone) 20%, transparent), transparent 70%),
        rgb(29 30 34 / 0.84);
      box-shadow:
        0 1px 0 rgb(255 255 255 / 0.05) inset,
        0 1.25rem 2.75rem -1rem rgb(0 0 0 / 0.75);
    }
    .toast.dragging {
      cursor: grabbing;
      transition: none;
    }
    .toast.flung {
      opacity: 0;
    }
    .toast[data-type='success'] {
      --tone: var(--ui-success);
    }
    .toast[data-type='error'] {
      --tone: var(--ui-danger);
      animation: shake 0.45s 0.3s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
    }
    .toast[data-type='warning'] {
      --tone: var(--ui-warning);
    }
    .toast[data-type='loading'] {
      --tone: var(--ui-ink-muted);
    }
    .body {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.8125rem 0.625rem 0.8125rem 0.8125rem;
      transition: opacity 180ms ease;
    }
    .behind .body {
      opacity: 0;
    }
    .body > div {
      align-self: center;
    }
  }
  @keyframes shake {
    20% {
      transform: translateX(-0.3rem);
    }
    40% {
      transform: translateX(0.25rem);
    }
    60% {
      transform: translateX(-0.15rem);
    }
    80% {
      transform: translateX(0.075rem);
    }
  }
</style>
