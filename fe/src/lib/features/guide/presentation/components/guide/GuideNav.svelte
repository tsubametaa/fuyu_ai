<script lang="ts">
  import { Select, type SelectOption } from '$lib/shared/ui';
  import { MANUAL_NAV_SECTIONS } from '../../../domain/manual';
  import type { ManualSectionId } from '../../../domain/types';
  import { createSlidingIndicator } from '../../motion/guideMotion';

  interface Props {
    activeSection: ManualSectionId;
    variant: 'mobile' | 'desktop';
    onselect: (section: ManualSectionId) => void;
  }

  let { activeSection, variant, onselect }: Props = $props();

  const [sendNav, receiveNav] = createSlidingIndicator();

  const mobileOptions = $derived<SelectOption[]>(
    MANUAL_NAV_SECTIONS.map((sec, idx) => ({
      value: sec.id,
      label: `0${idx + 1} · ${sec.label}`,
    })),
  );
</script>

{#if variant === 'mobile'}
  <div class="w-full">
    <Select
      id="mobile-guide-picker"
      ariaLabel="Pilih bagian panduan"
      value={activeSection}
      options={mobileOptions}
      placeholder="Pilih bagian"
      onchange={(val) => onselect(val as ManualSectionId)}
    />
  </div>
{:else}
  <div data-slot="sidebar-group" class="flex flex-col gap-2">
    <p class="px-2 text-[11px] font-semibold text-muted">
      Manual Penggunaan
    </p>
    {#each MANUAL_NAV_SECTIONS as sec, idx (sec.id)}
      {@const active = activeSection === sec.id}
      <button
        type="button"
        class="relative flex min-h-12 w-full items-center gap-2 rounded-xl px-4 py-2 text-left text-xs transition {active
          ? 'font-extrabold text-on-mustard'
          : 'font-semibold text-ink hover:bg-surface'}"
        onclick={() => onselect(sec.id)}
      >
        {#if active}
          <span
            aria-hidden="true"
            in:receiveNav={{ key: 'guide-manual-nav' }}
            out:sendNav={{ key: 'guide-manual-nav' }}
            class="absolute inset-0 rounded-xl border-2 border-line bg-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
          ></span>
        {/if}
        <span
          class="relative z-10 w-4 shrink-0 font-mono text-[11px] tabular-nums {active
            ? 'font-extrabold text-on-mustard'
            : 'text-muted'}"
        >
          0{idx + 1}
        </span>
        <span class="relative z-10 truncate">{sec.label}</span>
      </button>
    {/each}
  </div>
{/if}
