# Dialogs

Open a dialog from a separate `Button` that sets `open`. Do not put a `Button` inside the `trigger` snippet: bits-ui renders its own button there, and a button inside a button is invalid HTML.

## Dialog with a form

```svelte
<script lang="ts">
  import { Button, Dialog, InputField, toast } from 'cset-ui';

  let open = $state(false);
  let title = $state('');
  let saving = $state(false);

  async function create() {
    saving = true;
    try {
      await toast.promise(createEvent({ title }), {
        loading: 'Creating event...',
        success: 'Event created',
        error: 'Could not create the event'
      }); // createEvent is your data layer
      title = '';
      open = false;
    } catch {
      // The error toast already shows the failure; the dialog stays open with the draft.
    } finally {
      saving = false;
    }
  }
</script>

<Button onclick={() => (open = true)}>New event</Button>

<Dialog bind:open title="New event" description="Shown to every member on the calendar." dismissible={!saving}>
  <InputField label="Event name" bind:value={title} required />

  {#snippet footer()}
    <Button type="button" variant="secondary" disabled={saving} onclick={() => (open = false)}>Cancel</Button>
    <Button type="button" loading={saving} onclick={create}>Create event</Button>
  {/snippet}
</Dialog>
```

- `dismissible={!saving}` keeps the dialog open while the request runs.
- `header`, `footer` and `children` are snippets; the footer stays pinned while the body scrolls.
- Sizes: `sm`, `md` (default), `lg`, `xl`, `full`.

## ConfirmDialog, plain mode

Use it before anything destructive. The confirm button is `danger` by default; pass `variant="primary"` for a confirmation that is not destructive. Escape, the close button and an outside click count as cancel and call `onCancel`.

```svelte
<script lang="ts">
  import { Button, ConfirmDialog } from 'cset-ui';

  let confirmOpen = $state(false);

  function remove() {
    deleteEvent(eventId); // your data layer
  }
</script>

<Button onclick={() => (confirmOpen = true)}>Delete event</Button>

<ConfirmDialog
  bind:open={confirmOpen}
  title="Delete this event?"
  description="Registered members will be told it was cancelled."
  confirmText="Delete"
  cancelText="Keep event"
  onConfirm={remove}
/>
```

## ConfirmDialog, form mode

Form mode posts to a SvelteKit action. The confirm button shows a spinner, the dialog stays open if the action fails, and it closes on success. This mode needs SvelteKit (it imports `$app/forms`).

```svelte
<script lang="ts">
  import { Button, ConfirmDialog } from 'cset-ui';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  let confirmOpen = $state(false);
</script>

<Button onclick={() => (confirmOpen = true)}>Delete event</Button>

<ConfirmDialog
  bind:open={confirmOpen}
  title="Delete this event?"
  confirmText="Delete"
  action="?/delete"
  fields={{ id: String(data.event.id) }}
/>
```

```ts
// +page.server.ts
import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  delete: async ({ request }) => {
    const id = (await request.formData()).get('id');
    if (typeof id !== 'string') return fail(400, { message: 'The event id is missing.' });
    await deleteEvent(id); // your data layer
    return { deleted: true };
  }
};
```

On failure the dialog stays open and says nothing by itself. If the user needs the reason, render the action's result on the page yourself.

## Sheet

A slide-over panel for details or secondary forms. `side` is `right` (default), `left`, `top` or `bottom`.

```svelte
<script lang="ts">
  import { Button, Sheet } from 'cset-ui';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Show details</Button>

<Sheet bind:open side="right" title="Event details" description="Visible to members only.">
  <p class="text-sm text-ink-muted">Room 204, Thursday at 17:00.</p>

  {#snippet footer()}
    <Button type="button" onclick={() => (open = false)}>Done</Button>
  {/snippet}
</Sheet>
```
