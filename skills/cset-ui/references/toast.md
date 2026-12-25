# Toasts

Mount `Toaster` once in the root layout. Call `toast` from event handlers or effects in the browser, not from server code, because the store is shared browser state.

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { Toaster } from 'cset-ui';

  let { children } = $props();
</script>

{@render children()}
<Toaster position="bottom-right" />
```

`position` is `bottom-right` (default), `bottom-left`, `bottom-center`, `top-right`, `top-left` or `top-center`.

## Kinds

```ts
import { toast } from 'cset-ui';

toast.success('Event saved');
toast.error('Could not save', { description: 'Check your connection and try again.' });
toast.warning('Storage is almost full');
toast.info('Members can join from Monday');

toast.success('Event deleted', {
  action: { label: 'Undo', onClick: () => restoreEvent(eventId) }, // your handler
  duration: 8000
});
```

- Defaults: errors stay 6 seconds, the other kinds 4 seconds. `duration` overrides it.
- The newest five toasts are kept. Pointing at or focusing the stack holds every timer.
- `toast.dismiss(id)` removes one toast and `toast.clear()` removes all of them.

## Loading, then update

A loading toast has no timer. It stays until you update or dismiss it, so update it on every path.

```ts
import { toast } from 'cset-ui';

const id = toast.loading('Uploading photos...');
try {
  await uploadPhotos(files); // your code
  toast.update(id, 'success', 'Photos uploaded');
} catch {
  toast.update(id, 'error', 'Upload failed', { description: 'Try fewer photos at once.' });
}
```

`toast.update(id, type, title, options?)` replaces the kind, title and description in place and restarts the countdown.

## toast.promise

One toast follows a piece of work: loading while the promise is pending, then success or error. Each message can be a string or a function of the result (success) or the reason (error).

```ts
import { toast } from 'cset-ui';

const saved = await toast.promise(saveProfile(draft), {
  loading: 'Saving profile...',
  success: (profile) => `Saved ${profile.name}`,
  error: (reason) => (reason instanceof Error ? reason.message : 'Could not save the profile')
});
```

It returns the value of the promise. A rejection is shown as the error toast and then re-thrown, so the caller decides what the UI does next. Here the dialog stays open with the draft:

```ts
async function save() {
  saving = true;
  try {
    await toast.promise(saveProfile(draft), {
      loading: 'Saving profile...',
      success: 'Profile saved',
      error: 'Could not save the profile'
    });
    open = false;
  } catch {
    // The error toast already tells the user. Stay open so the draft survives.
  } finally {
    saving = false;
  }
}
```

Typed messages can use the exported `ToastPromiseMessages<T>` type.
