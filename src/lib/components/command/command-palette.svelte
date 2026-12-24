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
  import { Dialog } from 'bits-ui';
  import Icon from '../icon/icon.svelte';

  let {
    open = $bindable(false),
    placeholder = 'Nhập lệnh hoặc tìm kiếm...',
    emptyText = 'Không tìm thấy kết quả.',
    groups = []
  }: { open?: boolean; placeholder?: string; emptyText?: string; groups?: CommandGroup[] } = $props();

  const uid = $props.id();
  const listId = `command-list-${uid}`;

  let query = $state('');
  let cursor = $state(0);

  const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const filtered = $derived.by(() => {
    const needle = normalize(query.trim());
    let index = 0;
    return groups
      .map((group) => ({
        title: group.title,
        items: group.items.filter((item) => normalize(item.label).includes(needle)).map((item) => ({ item, index: index++ }))
      }))
      .filter((group) => group.items.length > 0);
  });
  const flat = $derived(filtered.flatMap((group) => group.items.map((entry) => entry.item)));
  const activeId = $derived(flat.length > 0 ? `command-option-${uid}-${cursor}` : undefined);

  function run(item: CommandItem) {
    open = false;
    item.onSelect();
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      cursor = (cursor + delta + flat.length) % Math.max(flat.length, 1);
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
      <Dialog.Title class="sr-only">{placeholder}</Dialog.Title>
      <div class="flex items-center gap-3 border-b border-border px-4">
        <Icon name="search" class="text-ink-muted" />
        <!-- svelte-ignore a11y_autofocus -->
        <input
          autofocus
          bind:value={query}
          oninput={() => (cursor = 0)}
          {onkeydown}
          {placeholder}
          class="command-input"
          role="combobox"
          aria-label={placeholder}
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={activeId}
        />
        <kbd class="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[0.625rem] text-ink-muted">ESC</kbd>
      </div>
      <div id={listId} role="listbox" aria-label={placeholder} class="max-h-[50dvh] overflow-y-auto p-2">
        {#each filtered as group (group.title)}
          <div role="group" aria-label={group.title}>
            <p aria-hidden="true" class="px-2.5 pt-2 pb-1 text-[0.6875rem] font-medium text-ink-muted">{group.title}</p>
            {#each group.items as { item, index } (item.id)}
              <button
                type="button"
                role="option"
                id={`command-option-${uid}-${index}`}
                tabindex="-1"
                aria-selected={index === cursor}
                class="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-left text-sm {index === cursor ? 'bg-accent/10 text-accent' : 'text-ink'}"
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
          <p class="py-8 text-center text-sm text-ink-muted">{emptyText}</p>
        {/each}
      </div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style>
  .command-input {
    flex: 1;
    min-height: 3rem !important;
    border: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    padding-inline: 0 !important;
    outline: none;
  }
</style>
