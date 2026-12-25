<script lang="ts">
  type Locale = 'vi' | 'en';
  let {
    value = $bindable('vi'),
    onLocaleChange,
    label = 'Ngôn ngữ / Language',
    class: className = ''
  }: { value?: Locale; onLocaleChange?: (locale: Locale) => void; label?: string; class?: string } = $props();

  function select(next: Locale) {
    if (value === next) return;
    value = next;
    onLocaleChange?.(next);
  }
</script>

<div class="locale {className}" role="group" aria-label={label}>
  <span class="locale__thumb" class:is-en={value === 'en'} aria-hidden="true"></span>
  {#each ['vi', 'en'] as const as locale (locale)}
    <button type="button" class="locale__option" aria-pressed={value === locale} onclick={() => select(locale)}>
      {locale.toUpperCase()}
    </button>
  {/each}
</div>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .locale {
      position: relative;
      display: inline-grid;
      grid-template-columns: 1fr 1fr;
      height: var(--control-sm);
      padding: 0.1875rem;
      border: 1px solid var(--ui-border);
      border-radius: var(--ui-radius-control);
      background: var(--ui-surface);
      user-select: none;
    }
    .locale__thumb {
      position: absolute;
      top: 0.1875rem;
      bottom: 0.1875rem;
      left: 0.1875rem;
      width: calc(50% - 0.1875rem);
      border-radius: 0.1875rem;
      background: var(--ui-surface-muted);
      transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .locale__thumb.is-en {
      transform: translateX(100%);
    }
    .locale__option {
      position: relative;
      min-width: 1.875rem;
      border: 0;
      background: transparent;
      color: var(--ui-ink-muted);
      font-family: var(--font-mono);
      font-size: 0.6875rem;
      font-weight: 600;
      cursor: pointer;
    }
    .locale__option[aria-pressed='true'] {
      color: var(--ui-ink);
    }
  }
</style>
