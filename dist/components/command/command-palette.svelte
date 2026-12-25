<script module lang="ts">
  export interface CommandItem {
    id: string;
    label: string;
    shortcut?: string;
    onSelect: () => void;
  }

  export interface CommandGroup {
    title: string;
    items: CommandItem[];
  }
</script>

<script lang="ts">
  import { tick } from 'svelte';
  import { Dialog } from 'bits-ui';
  import Icon from '../icon/icon.svelte';
  import { foldText } from '../../fold-text';
  import { uiLocale, uiText } from '../../i18n';

  let {
    open = $bindable(false),
    placeholder,
    emptyText,
    groups = []
  }: { open?: boolean; placeholder?: string; emptyText?: string; groups?: CommandGroup[] } = $props();

  const text = $derived(uiText($uiLocale));
  const placeholderText = $derived(placeholder ?? text.commandPlaceholder);
  const emptyLabel = $derived(emptyText ?? text.noResults);

  const uid = $props.id();
  const listId = `command-list-${uid}`;
  const optionId = (index: number) => `command-option-${uid}-${index}`;

  let query = $state('');
  let cursor = $state(0);

  // Accent-folded: "dang" finds "Đặng", "nguyen" finds "Nguyễn".
  const filtered = $derived.by(() => {
    const needle = foldText(query.trim());
    let index = 0;
    return groups
      .map((group) => ({
        title: group.title,
        items: group.items.filter((item) => foldText(item.label).includes(needle)).map((item) => ({ item, index: index++ }))
      }))
      .filter((group) => group.items.length > 0);
  });
  const flat = $derived(filtered.flatMap((group) => group.items.map((entry) => entry.item)));
  const activeId = $derived(flat.length > 0 ? optionId(cursor) : undefined);

  function run(item: CommandItem) {
    open = false;
    item.onSelect();
  }

  async function moveCursor(delta: number) {
    cursor = (cursor + delta + flat.length) % Math.max(flat.length, 1);
    // Keep the highlighted command on screen while the arrow keys move through a long list.
    await tick();
    document.getElementById(optionId(cursor))?.scrollIntoView({ block: 'nearest' });
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      void moveCursor(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' && flat[cursor]) {
      event.preventDefault();
      run(flat[cursor]);
    }
  }

  function onShortcut(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open = !open;
    }
  }

  $effect(() => {
    if (!open) {
      query = '';
      cursor = 0;
    }
  });
</script>

<svelte:window onkeydown={onShortcut} />

<Dialog.Root bind:open>
  <Dialog.Portal>
    <Dialog.Overlay class="overlay-layer fixed inset-0 z-[65]" />
    <Dialog.Content class="dialog-panel surface-card fixed top-[12dvh] left-1/2 z-[65] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden shadow-float outline-none">
      <Dialog.Title class="sr-only">{placeholderText}</Dialog.Title>
      <div class="flex items-center gap-3 border-b border-border px-4">
        <Icon name="search" class="text-ink-muted" />
        <!-- svelte-ignore a11y_autofocus -->
        <input
          autofocus
          bind:value={query}
          oninput={() => (cursor = 0)}
          {onkeydown}
          placeholder={placeholderText}
          class="command-input"
          role="combobox"
          aria-label={placeholderText}
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={activeId}
        />
        <kbd class="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[0.625rem] text-ink-muted">ESC</kbd>
      </div>
      <div id={listId} role="listbox" aria-label={placeholderText} class="max-h-[50dvh] overflow-y-auto p-2">
        {#each filtered as group (group.title)}
          <div role="group" aria-label={group.title}>
            <p aria-hidden="true" class="px-2.5 pt-2 pb-1 text-[0.6875rem] font-medium text-ink-muted">{group.title}</p>
            {#each group.items as { item, index } (item.id)}
              <button
                type="button"
                role="option"
                id={optionId(index)}
                tabindex="-1"
                aria-selected={index === cursor}
                class="flex w-full cursor-pointer items-center justify-between gap-4 rounded-md px-2.5 py-1.5 text-left text-sm {index === cursor ? 'bg-surface-muted text-ink' : 'text-ink'}"
                onpointermove={() => (cursor = index)}
                onmousedown={(event) => event.preventDefault()}
                onclick={() => run(item)}
              >
                <span>{item.label}</span>
                {#if item.shortcut}<kbd class="font-mono text-[0.6875rem] text-ink-muted">{item.shortcut}</kbd>{/if}
              </button>
            {/each}
          </div>
        {:else}
          <p class="py-8 text-center text-sm text-ink-muted">{emptyLabel}</p>
        {/each}
      </div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style>
  .command-input {
    flex: 1;
    min-height: 2.75rem !important;
    border: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    padding-inline: 0 !important;
    outline: none;
  }
</style>
