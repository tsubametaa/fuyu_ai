<script lang="ts">
  import { BookOpen, Check, ChevronDown } from '@lucide/svelte';
  import { cubicOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';
  import {
    MATERIAL_TOPICS,
    OVERVIEW_TOPIC_ID,
    findMaterialTopic,
  } from '../../../domain/materials';
  import { createSlidingIndicator } from '../../motion/guideMotion';
  import GuideIcon from '../GuideIcon.svelte';

  interface Props {
    selectedTopicId: string;
    variant: 'mobile' | 'desktop';
    onselect: (topicId: string) => void;
  }

  let { selectedTopicId, variant, onselect }: Props = $props();

  const [sendNav, receiveNav] = createSlidingIndicator();
  const overviewActive = $derived(selectedTopicId === OVERVIEW_TOPIC_ID);
  const currentTopic = $derived(
    overviewActive ? null : (findMaterialTopic(selectedTopicId) ?? null),
  );

  let mobilePickerOpen = $state(false);

  function pickMobile(id: string) {
    onselect(id);
    mobilePickerOpen = false;
  }
</script>

{#if variant === 'mobile'}
  <!-- Collapsible chapter picker: shows full Indonesian titles without horizontal clipping -->
  <div data-slot="collapsible" class="w-full">
    <button
      type="button"
      data-slot="collapsible-trigger"
      aria-expanded={mobilePickerOpen}
      aria-controls="mobile-materials-picker"
      class="flex min-h-[44px] w-full touch-manipulation items-center justify-between gap-2.5 rounded-xl border border-line/25 bg-surface px-3.5 py-2 text-left transition hover:border-line"
      onclick={() => (mobilePickerOpen = !mobilePickerOpen)}
    >
      <span class="flex min-w-0 items-center gap-2.5">
        <span
          class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mustard text-on-mustard"
        >
          {#if currentTopic}
            <GuideIcon name={currentTopic.icon} class="h-3.5 w-3.5" />
          {:else}
            <BookOpen class="h-3.5 w-3.5" aria-hidden="true" />
          {/if}
        </span>
        <span class="min-w-0">
          <span class="block text-[10.5px] font-semibold text-muted">
            {currentTopic ? `${currentTopic.badge} · ${currentTopic.prompts.length} contoh` : 'Tentang FUWA'}
          </span>
          <span class="block truncate text-xs font-extrabold text-ink">
            {currentTopic ? currentTopic.title : 'Kemampuan AI'}
          </span>
        </span>
      </span>

      <span class="flex shrink-0 items-center gap-1 text-[11px] font-bold text-primary">
        <span>Pilih bab</span>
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
        id="mobile-materials-picker"
        data-slot="collapsible-content"
        transition:slide={{
          duration: prefersReducedMotion.current ? 0 : 190,
          easing: cubicOut,
        }}
        class="mt-2 max-h-[48dvh] overflow-y-auto overscroll-contain rounded-xl border border-line/25 bg-surface p-1.5"
      >
        <button
          type="button"
          class="flex min-h-[42px] w-full touch-manipulation items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition {overviewActive
            ? 'bg-mustard font-extrabold text-on-mustard'
            : 'font-semibold text-ink hover:bg-surface-soft'}"
          onclick={() => pickMobile(OVERVIEW_TOPIC_ID)}
        >
          <span class="flex min-w-0 items-center gap-2">
            <BookOpen class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span class="truncate">Kemampuan AI</span>
          </span>
          {#if overviewActive}
            <Check class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {/if}
        </button>

        <div class="my-1 border-t border-line/10"></div>

        {#each MATERIAL_TOPICS as topic (topic.id)}
          {@const active = selectedTopicId === topic.id}
          <button
            type="button"
            class="flex min-h-[42px] w-full touch-manipulation items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition {active
              ? 'bg-mustard font-extrabold text-on-mustard'
              : 'font-semibold text-ink hover:bg-surface-soft'}"
            onclick={() => pickMobile(topic.id)}
          >
            <span class="flex min-w-0 items-center gap-2">
              <GuideIcon name={topic.icon} class="h-3.5 w-3.5 shrink-0" />
              <span class="truncate">{topic.badge} · {topic.title}</span>
            </span>
            <span class="flex shrink-0 items-center gap-1.5 text-[11px]">
              <span class="tabular-nums {active ? 'text-on-mustard/80' : 'text-muted'}">
                {topic.prompts.length}
              </span>
              {#if active}
                <Check class="h-3.5 w-3.5" aria-hidden="true" />
              {/if}
            </span>
          </button>
        {/each}
      </div>
    {/if}
  </div>
{:else}
  <div data-slot="sidebar-group" class="flex flex-col gap-1">
    <p class="px-2.5 pb-1 text-[11px] font-semibold text-muted">
      Tentang FUWA
    </p>
    <button
      type="button"
      class="relative flex min-h-[40px] w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition {overviewActive
        ? 'font-extrabold text-on-mustard'
        : 'font-semibold text-ink hover:bg-surface'}"
      onclick={() => onselect(OVERVIEW_TOPIC_ID)}
    >
      {#if overviewActive}
        <span
          aria-hidden="true"
          in:receiveNav={{ key: 'guide-library-nav' }}
          out:sendNav={{ key: 'guide-library-nav' }}
          class="absolute inset-0 rounded-xl border-2 border-line bg-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
        ></span>
      {/if}
      <BookOpen class="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
      <span class="relative z-10 truncate">Kemampuan AI</span>
    </button>
  </div>

  <div data-slot="sidebar-group" class="flex flex-col gap-1">
    <p class="px-2.5 pb-1 text-[11px] font-semibold text-muted">
      Bab Materi KKA
    </p>
    {#each MATERIAL_TOPICS as topic (topic.id)}
      {@const active = selectedTopicId === topic.id}
      <button
        type="button"
        class="relative flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition {active
          ? 'font-extrabold text-on-mustard'
          : 'font-semibold text-ink hover:bg-surface'}"
        onclick={() => onselect(topic.id)}
      >
        {#if active}
          <span
            aria-hidden="true"
            in:receiveNav={{ key: 'guide-library-nav' }}
            out:sendNav={{ key: 'guide-library-nav' }}
            class="absolute inset-0 rounded-xl border-2 border-line bg-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
          ></span>
        {/if}
        <span class="relative z-10 flex min-w-0 items-center gap-2">
          <GuideIcon name={topic.icon} class="h-3.5 w-3.5 shrink-0" />
          <span class="truncate">{topic.shortTitle}</span>
        </span>
        <span
          class="relative z-10 shrink-0 text-[11px] tabular-nums {active
            ? 'font-extrabold text-on-mustard/80'
            : 'text-muted'}"
        >
          {topic.prompts.length}
        </span>
      </button>
    {/each}
  </div>
{/if}
