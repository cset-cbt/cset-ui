# Forms

Use `InputField`, `Select`, `RadioGroup`, `Checkbox` and `FormMessage` with `$state` values. Validate on submit, pass each message through the field's `error` prop, and keep the submit button `loading` while the request runs. `novalidate` turns off the browser's own checks so the messages are the ones you wrote.

```svelte
<script lang="ts">
  import { Button, Card, Checkbox, FormMessage, InputField, PageHeader, RadioGroup, Select } from 'cset-ui';

  const teams = [
    { value: 'robotics', label: 'Robotics' },
    { value: 'software', label: 'Software' },
    { value: 'ai', label: 'AI' }
  ];
  const levels = [
    { value: 'new', label: 'New to coding', description: 'First project or first year.' },
    { value: 'experienced', label: 'Experienced', description: 'Has finished a project alone.' }
  ];

  let name = $state('');
  let team = $state('');
  let level = $state('new');
  let notes = $state('');
  let agree = $state(false);
  let errors = $state<Record<string, string>>({});
  let formError = $state('');
  let saving = $state(false);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    errors = {};
    formError = '';
    if (!name.trim()) errors.name = 'Enter your name.';
    if (!team) errors.team = 'Choose a team.';
    if (!agree) errors.agree = 'Accept the club rules to continue.';
    if (Object.keys(errors).length > 0) return;

    saving = true;
    try {
      await saveSignup({ name, team, level, notes }); // your data layer
    } catch {
      formError = 'Could not save. Check your connection and try again.';
    } finally {
      saving = false;
    }
  }
</script>

<Card>
  <PageHeader title="Join a team">Pick the team you want to work with.</PageHeader>

  <form onsubmit={submit} class="mt-6 space-y-4" novalidate>
    <InputField label="Full name" name="name" bind:value={name} error={errors.name} required />

    <Select label="Team" items={teams} bind:value={team} error={errors.team} required />

    <RadioGroup label="Experience" items={levels} bind:value={level} />

    <InputField label="Notes" name="notes" multiline rows={5} bind:value={notes} hint="Optional. Say what you want to build." />

    <Checkbox label="I accept the club rules" bind:checked={agree} error={errors.agree} />

    {#if formError}<FormMessage>{formError}</FormMessage>{/if}

    <Button type="submit" loading={saving}>Join team</Button>
  </form>
</Card>
```

Notes:

- `Select` and `RadioGroup` bind a string `value`; use `''` (or a real default) as the initial value.
- `Checkbox` binds `checked`, a boolean.
- `FormMessage` takes its text as children. Its default variant is `error` (an alert for screen readers); pass `variant="success"` for a status message.

## Live search filter

`SearchInput` needs no submit: filter while the user types. Leave out `name` so Enter does nothing, and fold both sides with `foldText` so accents do not matter.

```svelte
<script lang="ts">
  import { EmptyState, SearchInput, foldText } from 'cset-ui';

  type Member = { name: string; team: string };
  let { members }: { members: Member[] } = $props();

  let query = $state('');
  const needle = $derived(foldText(query.trim()));
  const matches = $derived(members.filter((member) => foldText(member.name).includes(needle)));
</script>

<SearchInput label="Search members" bind:value={query} />

{#if matches.length === 0}
  <EmptyState title="No members found" description="Check the spelling, or clear the search." />
{:else}
  <ul class="mt-4 divide-y divide-border">
    {#each matches as member (member.name)}
      <li class="py-2 text-sm text-ink">{member.name} <span class="text-ink-muted">{member.team}</span></li>
    {/each}
  </ul>
{/if}
```
