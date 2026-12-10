<script lang="ts">
  import {
    AI_CAPABILITIES,
    MATERIAL_TOPICS,
    OVERVIEW_TOPIC_ID,
    findMaterialTopic,
  } from '../../../domain/materials';
  import type { MaterialPromptLevel } from '../../../domain/types';
  import { springPop } from '../../motion/guideMotion';
  import GuideIcon from '../GuideIcon.svelte';

  interface Props {
    selectedTopicId: string;
    onselecttopic: (topicId: string) => void;
    onselectprompt: (question: string, recommendDeepThink?: boolean) => void;
  }

  let { selectedTopicId, onselecttopic, onselectprompt }: Props = $props();

  const activeTopic = $derived(
    selectedTopicId === OVERVIEW_TOPIC_ID
      ? null
      : (findMaterialTopic(selectedTopicId) ?? MATERIAL_TOPICS[0]),
  );

  const levelLabels: Record<MaterialPromptLevel, string> = {
    dasar: 'Konsep Dasar',
    analogi: 'Analogi & Contoh',
    latihan: 'Latihan & Kasus',
  };
</script>

{#key selectedTopicId}
  <div
    in:springPop={{ y: 8, startScale: 0.99, duration: 240 }}
    class="flex flex-col gap-6"
  >
    {#if !activeTopic}
      <header class="border-b border-line/15 pb-4">
        <h3 class="text-base font-extrabold tracking-tight text-ink sm:text-lg">
          Apa saja yang bisa dibantu FUWA AI?
        </h3>
        <p class="mt-1.5 max-w-xl text-[13px] leading-relaxed text-muted">
          Pendamping belajar Koding dan Kecerdasan Artifisial untuk membedah konsep, latihan kode, hingga membahas dokumen tugas secara bertahap.
        </p>
      </header>

      <div class="divide-y divide-line/15 border-y border-line/15">
        {#each AI_CAPABILITIES as cap (cap.id)}
          <div class="flex items-start gap-3.5 py-3">
            <span
              class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line/20 bg-surface-soft text-primary"
            >
              <GuideIcon name={cap.icon} class="h-4 w-4" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h4 class="text-[13px] font-bold text-ink">{cap.title}</h4>
                <span class="text-[11px] font-semibold text-muted">
                  {cap.badge}
                </span>
              </div>
              <p class="mt-0.5 text-xs leading-relaxed text-muted">
                {cap.description}
              </p>
            </div>
          </div>
        {/each}
      </div>

      <section class="flex flex-col gap-3">
        <div class="flex items-baseline justify-between">
          <h4 class="text-[13px] font-extrabold text-ink">
            Pilih bab untuk melihat contoh pertanyaan
          </h4>
          <span class="text-xs text-muted">{MATERIAL_TOPICS.length} bab</span>
        </div>

        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {#each MATERIAL_TOPICS as topic (topic.id)}
            <button
              type="button"
              class="group flex min-h-[48px] touch-manipulation items-center gap-3 rounded-xl border border-line/20 bg-surface px-3.5 py-2.5 text-left transition hover:border-line hover:bg-surface-soft"
              onclick={() => onselecttopic(topic.id)}
            >
              <span
                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-primary transition group-hover:bg-mustard group-hover:text-on-mustard"
              >
                <GuideIcon name={topic.icon} class="h-4 w-4" />
              </span>
              <span class="min-w-0">
                <span class="block text-[11px] font-semibold text-muted">
                  {topic.badge} · {topic.prompts.length} contoh
                </span>
                <span class="block truncate text-[13px] font-bold text-ink">
                  {topic.title}
                </span>
              </span>
            </button>
          {/each}
        </div>
      </section>
    {:else}
      <header class="border-b border-line/15 pb-4">
        <p class="text-xs font-semibold text-primary">
          {activeTopic.badge} · {activeTopic.prompts.length} contoh pertanyaan
        </p>
        <h3 class="mt-1 text-base font-extrabold tracking-tight text-ink sm:text-lg">
          {activeTopic.title}
        </h3>
        <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
          {activeTopic.summary}
        </p>
        <p class="mt-3 text-xs text-muted">
          <span class="font-semibold text-ink">Fokus bahasan:</span>
          {activeTopic.keywords.join(' · ')}
        </p>
      </header>

      <section class="flex flex-col gap-2.5">
        <div class="flex items-baseline justify-between gap-2">
          <h4 class="text-[13px] font-extrabold text-ink">
            Contoh pertanyaan ke FUWA AI
          </h4>
          <span class="text-[11px] text-muted">
            Klik salah satu untuk mengisi kolom chat
          </span>
        </div>

        <div class="flex flex-col gap-2">
          {#each activeTopic.prompts as prompt, idx (prompt.id)}
            <button
              type="button"
              in:springPop={{
                delay: Math.min(idx * 32, 140),
                y: 6,
                startScale: 0.985,
                duration: 240,
              }}
              class="group flex min-h-[52px] w-full touch-manipulation flex-col gap-1.5 rounded-xl border border-line/25 bg-surface px-3.5 py-3 text-left transition hover:border-line hover:bg-surface-soft sm:px-4"
              onclick={() =>
                onselectprompt(prompt.question, prompt.recommendDeepThink)}
            >
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="min-w-0 font-semibold text-muted">
                  <span class="text-primary">{levelLabels[prompt.level]}</span>
                  {#if prompt.recommendDeepThink}
                    <span> · Deep Think</span>
                  {/if}
                </span>
                <span
                  class="shrink-0 font-bold text-primary transition md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                >
                  Pakai
                </span>
              </div>
              <span class="break-words text-[13.5px] leading-relaxed font-semibold text-ink">
                “{prompt.question}”
              </span>
            </button>
          {/each}
        </div>
      </section>
    {/if}
  </div>
{/key}
