<script lang="ts">
  import { uiLocale, uiText } from '../../i18n';

  type Status = 'online' | 'busy' | 'away' | 'offline';

  let {
    src,
    name = '',
    size = 'md',
    status,
    statusLabels = {},
    class: className = ''
  }: {
    src?: string | null;
    name?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    status?: Status;
    /** Screen-reader text per status. Defaults follow the library locale. */
    statusLabels?: Partial<Record<Status, string>>;
    class?: string;
  } = $props();

  let failedSrc = $state<string | null>(null);

  const initials = $derived.by(() => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  });

  const sizes = { xs: 'size-6 text-[0.625rem]', sm: 'size-8 text-xs', md: 'size-10 text-[0.8125rem]', lg: 'size-12 text-sm', xl: 'size-16 text-lg' };
  const statusColors = { online: 'bg-success', busy: 'bg-danger', away: 'bg-warning', offline: 'bg-ink-muted' };
  const text = $derived(uiText($uiLocale));
  const statusNames = $derived<Record<Status, string>>({
    online: text.online,
    busy: text.busy,
    away: text.away,
    offline: text.offline
  });
</script>

<div class="relative inline-flex shrink-0 select-none {className}">
  <div class="grid place-items-center overflow-hidden rounded-[30%] bg-accent/12 font-semibold text-accent {sizes[size]}">
    {#if src && failedSrc !== src}
      <img
        {src}
        alt={name}
        loading="lazy"
        decoding="async"
        class="size-full object-cover"
        onerror={() => (failedSrc = src ?? null)}
      />
    {:else}
      <span>{initials}</span>
    {/if}
  </div>
  {#if status}
    <span
      class="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full ring-2 ring-surface {statusColors[status]}"
      role="img"
      aria-label={statusLabels[status] ?? statusNames[status]}
    ></span>
  {/if}
</div>
