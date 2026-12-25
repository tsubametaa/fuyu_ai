<script lang="ts">
  import { Laptop, Moon, Sun } from '@lucide/svelte';
  import { SakugaIconButton } from '$lib/shared/ui';
  import type { ResolvedTheme, ThemePreference } from '../../domain/theme';

  interface Props {
    preference?: ThemePreference;
    resolved?: ResolvedTheme;
    oncycle?: () => void;
    class?: string;
  }

  let {
    preference = 'system',
    resolved = 'light',
    oncycle,
    class: className = '',
  }: Props = $props();

  const label = $derived(
    preference === 'system'
      ? `Tema mengikuti perangkat (${resolved === 'dark' ? 'gelap' : 'terang'})`
      : preference === 'dark'
        ? 'Tema gelap'
        : 'Tema terang',
  );
</script>

<SakugaIconButton
  {label}
  effect="glint"
  class="inline-flex {className}"
  onclick={() => oncycle?.()}
>
  {#if preference === 'system'}
    <Laptop class="h-[18px] w-[18px] text-ink" aria-hidden="true" />
  {:else if resolved === 'dark'}
    <Moon class="h-[18px] w-[18px] text-ink" aria-hidden="true" />
  {:else}
    <Sun class="h-[18px] w-[18px] text-ink" aria-hidden="true" />
  {/if}
</SakugaIconButton>
