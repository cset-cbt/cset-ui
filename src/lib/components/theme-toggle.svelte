<script lang="ts">
  import { onMount } from 'svelte';
  import { applyTheme, readTheme, switchTheme } from '../theme';
  import Icon from './icon/icon.svelte';
  import { uiLocale, uiText } from '../i18n';

  let { label, class: className = '' }: { label?: string; class?: string } = $props();

  const labelText = $derived(label ?? uiText($uiLocale).theme);

  onMount(() => {
    if (!document.documentElement.dataset.theme) applyTheme(readTheme());
  });

  // The DOM attribute is the source of truth, so several toggles never disagree.
  const toggle = () => switchTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
</script>

<button type="button" class="theme-button {className}" aria-label={labelText} title={labelText} onclick={toggle}>
  <span class="theme-button__sun"><Icon name="sun" size={1.0625} /></span>
  <span class="theme-button__moon"><Icon name="moon" size={1.0625} /></span>
</button>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .theme-button {
      display: inline-grid;
      place-items: center;
      width: var(--control-sm);
      height: var(--control-sm);
      border: 1px solid var(--ui-border);
      border-radius: var(--ui-radius-control);
      background: var(--ui-surface);
      color: var(--ui-ink-muted);
      cursor: pointer;
      overflow: hidden;
    }
    .theme-button:hover {
      color: var(--ui-ink);
      border-color: var(--ui-border-strong);
    }
    .theme-button > span {
      grid-area: 1 / 1;
      display: grid;
      transition:
        transform 320ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 200ms ease;
    }
    .theme-button__sun,
    :global([data-theme='dark']) .theme-button__moon {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
    .theme-button__moon,
    :global([data-theme='dark']) .theme-button__sun {
      opacity: 0;
      transform: rotate(-90deg) scale(0.4);
    }
    :global([data-theme='dark']) .theme-button__moon {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
  }
</style>
