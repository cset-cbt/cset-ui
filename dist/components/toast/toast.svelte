<script lang="ts">
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { dismissToast, type ToastItem, type ToastType } from './toast-store';
  import Icon from '../icon/icon.svelte';
  import type { IconName } from '../icon/icons';
  import { motionMs } from '../../motion';
  import { uiLocale, uiText } from '../../i18n';

  let { toast, closeLabel }: { toast: ToastItem; closeLabel?: string } = $props();

  const text = $derived(uiText($uiLocale));

  const looks: Record<ToastType, { icon: IconName; tone: string }> = {
    success: { icon: 'check', tone: 'text-success' },
    error: { icon: 'close', tone: 'text-danger' },
    warning: { icon: 'alert', tone: 'text-warning' },
    info: { icon: 'info', tone: 'text-accent' },
    loading: { icon: 'clock', tone: 'text-accent animate-pulse' }
  };
</script>

<div
  class="surface-card relative flex items-start gap-3 overflow-hidden p-3.5 shadow-float"
  transition:fly={{ y: 16, duration: motionMs(200), easing: cubicOut }}
  role={toast.type === 'error' ? 'alert' : 'status'}
>
  <Icon name={looks[toast.type].icon} size={1.125} class="mt-0.5 {looks[toast.type].tone}" />
  <div class="min-w-0 flex-1">
    <p class="text-sm font-medium text-ink">{toast.title}</p>
    {#if toast.description}<p class="mt-0.5 text-[0.8125rem] leading-relaxed text-ink-muted">{toast.description}</p>{/if}
    {#if toast.action}
      <button
        type="button"
        class="mt-2 cursor-pointer text-[0.8125rem] font-medium text-accent hover:underline"
        onclick={() => {
          toast.action?.onClick();
          dismissToast(toast.id);
        }}
      >
        {toast.action.label}
      </button>
    {/if}
  </div>
  <button type="button" class="cursor-pointer text-ink-muted hover:text-ink" onclick={() => dismissToast(toast.id)} aria-label={closeLabel ?? text.closeNotification}>
    <Icon name="close" size={0.875} />
  </button>
  {#if toast.duration}
    <span class="toast-timer" style="animation-duration: {toast.duration}ms"></span>
  {/if}
</div>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .toast-timer {
      position: absolute;
      inset: auto 0 0 0;
      height: 0.125rem;
      background: var(--ui-accent);
      transform-origin: left;
      animation: toast-countdown linear forwards;
    }
  }
  @keyframes toast-countdown {
    to {
      transform: scaleX(0);
    }
  }
</style>
