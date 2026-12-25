<script lang="ts">
  import { onMount } from 'svelte';
  import { dismissToast, type ToastItem, type ToastType } from './toast-store';
  import Icon from '../icon/icon.svelte';
  import type { IconName } from '../icon/icons';
  import { uiLocale, uiText } from '../../i18n';

  let { toast, closeLabel }: { toast: ToastItem; closeLabel?: string } = $props();

  const text = $derived(uiText($uiLocale));

  // Success and failure are solid discs, so the outcome reads before the words do.
  const looks: Record<Exclude<ToastType, 'loading'>, { icon: IconName; box: string; size: number }> = {
    success: { icon: 'check', box: 'bg-success text-surface', size: 0.75 },
    error: { icon: 'close', box: 'bg-danger-solid text-on-danger-solid', size: 0.75 },
    warning: { icon: 'alert', box: 'text-warning', size: 1.125 },
    info: { icon: 'info', box: 'text-accent', size: 1.125 }
  };

  // The countdown lives here so that pointing at or focusing the toast holds it.
  let timer: ReturnType<typeof setTimeout> | undefined;
  let left = 0;
  let startedAt = 0;

  function run() {
    if (timer !== undefined || left <= 0) return;
    startedAt = Date.now();
    timer = setTimeout(() => dismissToast(toast.id), left);
  }

  function hold() {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    left = Math.max(1500, left - (Date.now() - startedAt));
  }

  onMount(() => {
    left = toast.duration ?? 0;
    run();
    return () => clearTimeout(timer);
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="toast-card flex items-start gap-3 rounded-menu border border-border-strong py-3 pr-2.5 pl-3 shadow-float"
  role={toast.type === 'error' ? 'alert' : 'status'}
  onpointerenter={hold}
  onpointerleave={run}
  onfocusin={hold}
  onfocusout={run}
>
  {#if toast.type === 'loading'}
    <svg class="size-5 shrink-0 text-ink-muted motion-safe:animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  {:else}
    <span class="grid size-5 shrink-0 place-items-center rounded-full {looks[toast.type].box}">
      <Icon name={looks[toast.type].icon} size={looks[toast.type].size} />
    </span>
  {/if}

  <div class="min-w-0 flex-1">
    <p class="text-sm leading-5 font-medium break-words text-ink">{toast.title}</p>
    {#if toast.description}<p class="mt-0.5 text-sm leading-5 break-words text-ink-muted">{toast.description}</p>{/if}
    {#if toast.action}
      <button
        type="button"
        class="mt-2 inline-flex h-(--control-sm) cursor-pointer items-center rounded-control border border-border-strong bg-surface px-2.5 text-xs font-medium text-ink hover:bg-surface-muted"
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
    class="-my-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-chip text-ink-muted hover:bg-surface-muted hover:text-ink pointer-coarse:size-9"
    onclick={() => dismissToast(toast.id)}
    aria-label={closeLabel ?? text.closeNotification}
  >
    <Icon name="close" size={0.75} />
  </button>
</div>
