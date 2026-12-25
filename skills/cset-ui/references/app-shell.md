# App shell, page headers and language

## Application: AppShell

`AppShell` is the frame for logged-in or tool pages: a grouped sidebar, the Ctrl K command palette, a mobile drawer and a header that names the current page. Put it in the root layout so every page shares it. The app owns routing: pass the current `pathname` and an `onNavigate` function.

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { AppShell, Toaster, setUiLocale, type NavGroup } from 'cset-ui';

  let { children } = $props();

  const groups: NavGroup[] = [
    {
      label: 'Club',
      items: [
        { href: '/', label: 'Overview', icon: 'home', exact: true },
        { href: '/events', label: 'Events', icon: 'calendar' },
        { href: '/projects', label: 'Projects', icon: 'folder' },
        { href: '/members', label: 'Members', icon: 'users' }
      ]
    }
  ];

  onMount(() => setUiLocale('en'));
</script>

<AppShell
  product="CSET Robotics"
  {groups}
  pathname={page.url.pathname}
  labels={{ search: 'Search pages', menu: 'Open menu', logout: 'Sign out', empty: 'No pages found', skip: 'Skip to content' }}
  onNavigate={(href) => goto(href)}
>
  {@render children()}
</AppShell>

<Toaster position="bottom-right" />
```

- `icon` must be an `IconName` (see `ICON_PATHS`).
- `exact: true` highlights an item only on its own path; otherwise nested routes also light it up.
- `labels` must include `search`, `menu`, `logout`, `empty` and `skip`. `close` is optional.
- `user`, `logoutAction` and `actions` (header snippet) are optional.

A page inside the shell:

```svelte
<!-- src/routes/events/+page.svelte -->
<script lang="ts">
  import { Button, Card, EmptyState, PageHeader } from 'cset-ui';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<PageHeader eyebrow="EVENTS" title="Events">
  Sessions planned for this term.
  {#snippet actions()}
    <Button href="/events/new">New event</Button>
  {/snippet}
</PageHeader>

<div class="mt-6">
  {#if data.events.length === 0}
    <EmptyState title="No events yet" description="Create the first one to show it here." />
  {:else}
    <div class="grid gap-4 sm:grid-cols-2">
      {#each data.events as event (event.id)}
        <Card ticks>
          <h2 class="text-sm font-semibold text-ink">{event.title}</h2>
          <p class="mt-1 text-sm text-ink-muted">{event.when}</p>
        </Card>
      {/each}
    </div>
  {/if}
</div>
```

`PageHeader` is compact inside `AppShell` and large elsewhere, so it needs no size prop.

## Public site: TopNav

For pages without a sidebar, use `TopNav` in the root layout. Its links are plain anchors, so no router callback is needed.

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { page } from '$app/state';
  import { TopNav } from 'cset-ui';

  let { children } = $props();
</script>

<TopNav
  product="CSET Robotics"
  pathname={page.url.pathname}
  items={[
    { href: '/projects', label: 'Projects' },
    { href: '/events', label: 'Events' },
    { href: '/about', label: 'About' }
  ]}
/>

{@render children()}
```

`items` and `pathname` are required; `homeHref` defaults to `/`, and `actions` and `mobileActions` are optional snippets.

## Language

The default labels (close buttons, pagination, placeholders, the confirm dialog) are Vietnamese. To switch the whole library, call `setUiLocale` once in the browser:

```ts
import { onMount } from 'svelte';
import { setUiLocale } from 'cset-ui';

onMount(() => setUiLocale('en')); // or 'vi'
```

`LocaleToggle` only reports the choice through `onLocaleChange`; the app must call `setUiLocale` itself.
