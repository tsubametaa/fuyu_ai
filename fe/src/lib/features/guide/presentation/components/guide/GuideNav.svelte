<script lang="ts">
  import { Check, ChevronDown } from '@lucide/svelte';
  import { cubicOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';
  import {
    MANUAL_NAV_SECTIONS,
    findManualSection,
  } from '../../../domain/manual';
  import type { ManualSectionId } from '../../../domain/types';
  import { createSlidingIndicator } from '../../motion/guideMotion';

  interface Props {
    activeSection: ManualSectionId;
    variant: 'mobile' | 'desktop';
    onselect: (section: ManualSectionId) => void;
  }

  let { activeSection, variant, onselect }: Props = $props();

  const [sendNav, receiveNav] = createSlidingIndicator();
  const currentSection = $derived(findManualSection(activeSection));
  const currentIndex = $derived(
    Math.max(
      0,
      MANUAL_NAV_SECTIONS.findIndex((s) => s.id === activeSection),
    ),
  );

  let mobilePickerOpen = $state(false);

  function pickMobile(id: ManualSectionId) {
    onselect(id);
    mobilePickerOpen = false;
  }
</script>

{#if variant === 'mobile'}
  <div data-slot="collapsible" class="w-full">
    <button
      type="button"
      data-slot="collapsible-trigger"
      aria-expanded={mobilePickerOpen}
      aria-controls="mobile-guide-picker"
      class="flex min-h-[44px] w-full touch-manipulation items-center justify-between gap-2.5 rounded-xl border border-line/25 bg-surface px-3.5 py-2 text-left transition hover:border-line"
      onclick={() => (mobilePickerOpen = !mobilePickerOpen)}
    >
      <span class="flex min-w-0 items-center gap-2.5">
        <span
          class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mustard font-mono text-[11px] font-extrabold text-on-mustard tabular-nums"
        >
          0{currentIndex + 1}
        </span>
        <span class="min-w-0">
          <span class="block text-[10.5px] font-semibold text-muted">
            Manual Penggunaan · {currentSection.badge}
          </span>
          <span class="block truncate text-xs font-extrabold text-ink">
            {currentSection.label}
          </span>
        </span>
      </span>

      <span class="flex shrink-0 items-center gap-1 text-[11px] font-bold text-primary">
        <span>Pilih bagian</span>
        <ChevronDown
          class="h-4 w-4 transition-transform duration-150 {mobilePickerOpen
            ? 'rotate-180'
            : ''}"
          aria-hidden="true"
        />
      </span>
    </button>

    {#if mobilePickerOpen}
      <div
        id="mobile-guide-picker"
        data-slot="collapsible-content"
        transition:slide={{
          duration: prefersReducedMotion.current ? 0 : 190,
          easing: cubicOut,
        }}
        class="mt-2 rounded-xl border border-line/25 bg-surface p-1.5"
      >
        {#each MANUAL_NAV_SECTIONS as sec, idx (sec.id)}
          {@const active = activeSection === sec.id}
          <button
            type="button"
            class="flex min-h-[42px] w-full touch-manipulation items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition {active
              ? 'bg-mustard font-extrabold text-on-mustard'
              : 'font-semibold text-ink hover:bg-surface-soft'}"
            onclick={() => pickMobile(sec.id)}
          >
            <span class="flex min-w-0 items-center gap-2.5">
              <span
                class="w-4 shrink-0 font-mono text-[11px] tabular-nums {active
                  ? 'font-extrabold text-on-mustard'
                  : 'text-muted'}"
              >
                0{idx + 1}
              </span>
              <span class="truncate">{sec.label}</span>
            </span>
            {#if active}
              <Check class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {/if}
          </button>
        {/each}
      </div>
    {/if}
  </div>
{:else}
  <div data-slot="sidebar-group" class="flex flex-col gap-1">
    <p class="px-2.5 pb-1 text-[11px] font-semibold text-muted">
      Manual Penggunaan
    </p>
    {#each MANUAL_NAV_SECTIONS as sec, idx (sec.id)}
      {@const active = activeSection === sec.id}
      <button
        type="button"
        class="relative flex min-h-[40px] w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition {active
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
