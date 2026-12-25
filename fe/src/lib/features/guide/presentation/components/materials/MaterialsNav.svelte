<script lang="ts">
  import { BookOpen } from '@lucide/svelte';
  import { Select, type SelectOption } from '$lib/shared/ui';
  import {
    MATERIAL_TOPICS,
    OVERVIEW_TOPIC_ID,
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

  const mobileOptions = $derived<SelectOption[]>([
    { value: OVERVIEW_TOPIC_ID, label: 'Kemampuan AI' },
    ...MATERIAL_TOPICS.map((topic) => ({
      value: topic.id,
      label: `${topic.badge} · ${topic.title}`,
    })),
  ]);
</script>

{#if variant === 'mobile'}
  <div class="w-full">
    <Select
      id="mobile-materials-picker"
      ariaLabel="Pilih bab materi KKA"
      value={selectedTopicId}
      options={mobileOptions}
      placeholder="Pilih bab"
      onchange={(val) => onselect(val)}
    />
  </div>
{:else}
  <div data-slot="sidebar-group" class="flex flex-col gap-2">
    <p class="px-2 text-[11px] font-semibold text-muted">
      Tentang FUWA
    </p>
    <button
      type="button"
      class="relative flex min-h-12 w-full items-center gap-2 rounded-xl px-4 py-2 text-left text-xs transition {overviewActive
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

  <div data-slot="sidebar-group" class="flex flex-col gap-2">
    <p class="px-2 text-[11px] font-semibold text-muted">
      Bab Materi KKA
    </p>
    {#each MATERIAL_TOPICS as topic (topic.id)}
      {@const active = selectedTopicId === topic.id}
      <button
        type="button"
        class="relative flex min-h-12 w-full items-center justify-between gap-2 rounded-xl px-4 py-2 text-left text-xs transition {active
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
