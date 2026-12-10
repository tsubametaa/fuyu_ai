<script lang="ts">
  import { ChevronDown } from '@lucide/svelte';
  import { cubicOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';
  import { FuwaMark } from '$lib/shared/ui';
  import {
    ETHICS_GUIDELINES,
    MANUAL_ACCORDION_ITEMS,
    MANUAL_NAV_SECTIONS,
    MANUAL_STEPS,
    PROMPT_COMPARISONS,
  } from '../../../domain/manual';
  import type { ManualSectionId } from '../../../domain/types';
  import { springPop } from '../../motion/guideMotion';

  interface Props {
    activeSection: ManualSectionId;
    onselectsection: (section: ManualSectionId) => void;
    onopenlibrary: () => void;
    onselectprompt: (question: string) => void;
  }

  let {
    activeSection,
    onselectsection,
    onopenlibrary,
    onselectprompt,
  }: Props = $props();

  let openAccordionId = $state<string | null>(MANUAL_ACCORDION_ITEMS[0].id);

  function toggleAccordion(id: string) {
    openAccordionId = openAccordionId === id ? null : id;
  }

  const nextSection = $derived.by(() => {
    const idx = MANUAL_NAV_SECTIONS.findIndex((s) => s.id === activeSection);
    if (idx < 0 || idx >= MANUAL_NAV_SECTIONS.length - 1) return null;
    return MANUAL_NAV_SECTIONS[idx + 1];
  });
</script>

{#key activeSection}
  <div
    in:springPop={{ y: 8, startScale: 0.99, duration: 240 }}
    class="flex flex-col gap-6"
  >
    {#if activeSection === 'quickstart'}
      <header class="border-b border-line/15 pb-4">
        <h3 class="text-base font-extrabold tracking-tight text-ink sm:text-lg">
          Mulai belajar dengan FUWA AI
        </h3>
        <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
          Empat langkah singkat untuk memanfaatkan ruang diskusi, mode Deep Think, lampiran dokumen, dan panel sumber modul.
        </p>
      </header>

      <ol class="divide-y divide-line/15 border-y border-line/15">
        {#each MANUAL_STEPS as item (item.step)}
          <li class="flex items-start gap-4 py-3.5">
            <span
              class="w-7 shrink-0 pt-0.5 font-mono text-sm font-extrabold text-primary tabular-nums"
            >
              0{item.step}
            </span>
            <div class="min-w-0 flex-1">
              <h4 class="text-[13.5px] font-bold text-ink">{item.title}</h4>
              <p class="mt-1 text-xs leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </li>
        {/each}
      </ol>

      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          class="neo-control inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-xl bg-mustard px-4 py-2 text-xs font-extrabold text-on-mustard sm:w-auto"
          onclick={onopenlibrary}
        >
          Buka Pustaka Materi
        </button>

        {#if nextSection}
          <button
            type="button"
            class="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-xl border border-line/25 bg-surface px-4 py-2 text-xs font-bold text-ink transition hover:border-line hover:bg-surface-soft sm:w-auto"
            onclick={() => onselectsection(nextSection.id)}
          >
            Lanjut: {nextSection.label}
          </button>
        {/if}
      </div>
    {:else if activeSection === 'features'}
      <header class="border-b border-line/15 pb-4">
        <h3 class="text-base font-extrabold tracking-tight text-ink sm:text-lg">
          Fitur utama FUWA AI
        </h3>
        <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
          Pilih salah satu fitur di bawah untuk melihat cara kerja dan kapan sebaiknya digunakan.
        </p>
      </header>

      <div
        data-slot="accordion"
        class="divide-y divide-line/15 overflow-hidden rounded-xl border border-line/25 bg-surface"
      >
        {#each MANUAL_ACCORDION_ITEMS as item (item.id)}
          {@const isOpen = openAccordionId === item.id}
          <div data-slot="accordion-item" data-state={isOpen ? 'open' : 'closed'}>
            <button
              type="button"
              data-slot="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              class="flex min-h-[52px] w-full touch-manipulation items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-surface-soft/70"
              onclick={() => toggleAccordion(item.id)}
            >
              <span class="min-w-0">
                <span class="block text-[13px] font-bold text-ink">
                  {item.title}
                </span>
                <span class="mt-0.5 block text-xs text-muted">
                  {item.summary}
                </span>
              </span>
              <ChevronDown
                class="h-4 w-4 shrink-0 text-muted transition-transform duration-150 {isOpen
                  ? 'rotate-180 text-ink'
                  : ''}"
                aria-hidden="true"
              />
            </button>

            {#if isOpen}
              <div
                id={`acc-panel-${item.id}`}
                data-slot="accordion-content"
                transition:slide={{
                  duration: prefersReducedMotion.current ? 0 : 210,
                  easing: cubicOut,
                }}
                class="border-t border-line/10 bg-surface-soft/45 px-4 py-3.5"
              >
                <ul class="flex list-disc flex-col gap-1.5 pl-4 text-xs leading-relaxed text-ink">
                  {#each item.details as detail}
                    <li>{detail}</li>
                  {/each}
                </ul>
                {#if item.tip}
                  <p class="mt-3 border-t border-line/15 pt-2.5 text-xs text-muted">
                    <span class="font-bold text-ink">Catatan:</span> {item.tip}
                  </p>
                {/if}
              </div>
            {/if}
          </div>
        {/each}
      </div>

      {#if nextSection}
        <div class="flex justify-end">
          <button
            type="button"
            class="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-xl border border-line/25 bg-surface px-4 py-2 text-xs font-bold text-ink transition hover:border-line hover:bg-surface-soft sm:w-auto"
            onclick={() => onselectsection(nextSection.id)}
          >
            Lanjut: {nextSection.label}
          </button>
        </div>
      {/if}
    {:else if activeSection === 'prompting'}
      <header class="border-b border-line/15 pb-4">
        <h3 class="text-base font-extrabold tracking-tight text-ink sm:text-lg">
          Cara bertanya yang efektif ke AI
        </h3>
        <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
          Semakin jelas konteks dan bentuk penjelasan yang kamu minta, semakin tepat jawaban FUWA AI. Klik contoh yang lebih efektif untuk langsung mencobanya.
        </p>
      </header>

      <div class="flex flex-col divide-y divide-line/15">
        {#each PROMPT_COMPARISONS as cmp (cmp.id)}
          <article class="flex flex-col gap-3 py-5 first:pt-0 last:pb-0">
            <h4 class="text-[13px] font-extrabold text-ink">{cmp.topic}</h4>

            <!-- Separated mini chat examples: Kurang efektif vs Lebih efektif -->
            <div class="flex flex-col gap-2.5">
              <!-- Panel 1: Kurang efektif -->
              <div
                class="flex flex-col gap-2 rounded-xl border border-danger/25 bg-danger/[0.04] px-3.5 py-2.5"
              >
                <span class="text-[11px] font-bold text-danger">
                  Kurang efektif
                </span>
                <div data-slot="message" class="flex w-full justify-end">
                  <div
                    data-slot="bubble"
                    class="max-w-[90%] rounded-2xl rounded-br-sm border border-dashed border-danger/45 bg-surface px-3.5 py-2 text-xs leading-relaxed text-muted sm:max-w-[82%]"
                  >
                    {cmp.weak}
                  </div>
                </div>
              </div>

              <!-- Panel 2: Lebih efektif (bubble siswa + catatan Fuwa) -->
              <div
                class="flex flex-col gap-2.5 rounded-xl border border-line/20 bg-surface-soft/55 px-3.5 py-3"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-bold text-primary">
                    Lebih efektif
                  </span>
                  <button
                    type="button"
                    class="inline-flex min-h-[28px] touch-manipulation items-center text-[11.5px] font-bold text-primary underline decoration-primary/50 underline-offset-4 transition hover:text-ink hover:decoration-ink"
                    onclick={() => onselectprompt(cmp.strong)}
                  >
                    Coba pertanyaan ini
                  </button>
                </div>

                <div data-slot="message" class="flex w-full justify-end">
                  <button
                    type="button"
                    data-slot="bubble"
                    class="neo-control max-w-[92%] touch-manipulation rounded-2xl rounded-br-sm border-2 border-line bg-primary px-3.5 py-2.5 text-left text-xs leading-relaxed font-semibold text-on-primary shadow-[2.5px_2.5px_0px_var(--neo-shadow-color)] sm:max-w-[85%]"
                    onclick={() => onselectprompt(cmp.strong)}
                  >
                    {cmp.strong}
                  </button>
                </div>

                <div data-slot="message" class="flex w-full justify-start">
                  <div
                    data-slot="bubble"
                    class="max-w-[94%] rounded-2xl rounded-bl-sm border border-line/20 bg-surface px-3.5 py-2.5 sm:max-w-[86%]"
                  >
                    <div class="flex items-center gap-1.5">
                      <FuwaMark size="xs" />
                      <span class="text-[11px] font-extrabold text-ink">
                        Kenapa lebih baik
                      </span>
                    </div>
                    <p class="mt-1 text-xs leading-relaxed text-muted">
                      {cmp.reason}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        {/each}
      </div>

      {#if nextSection}
        <div class="flex justify-end">
          <button
            type="button"
            class="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-xl border border-line/25 bg-surface px-4 py-2 text-xs font-bold text-ink transition hover:border-line hover:bg-surface-soft sm:w-auto"
            onclick={() => onselectsection(nextSection.id)}
          >
            Lanjut: {nextSection.label}
          </button>
        </div>
      {/if}
    {:else}
      <header class="border-b border-line/15 pb-4">
        <h3 class="text-base font-extrabold tracking-tight text-ink sm:text-lg">
          Etika & batasan penggunaan FUWA AI
        </h3>
        <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
          Belajar bersama AI paling efektif ketika kamu tetap aktif berpikir, memeriksa ulang fakta, dan menjaga integritas akademik.
        </p>
      </header>

      <ol class="divide-y divide-line/15 border-y border-line/15">
        {#each ETHICS_GUIDELINES as rule, idx}
          <li class="flex items-start gap-3.5 py-3.5">
            <span
              class="w-6 shrink-0 pt-0.5 font-mono text-xs font-extrabold text-primary tabular-nums"
            >
              0{idx + 1}
            </span>
            <p class="text-[13px] leading-relaxed font-medium text-ink">
              {rule}
            </p>
          </li>
        {/each}
      </ol>

      <div class="flex items-center">
        <button
          type="button"
          class="neo-control inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center rounded-xl bg-mustard px-4 py-2 text-xs font-extrabold text-on-mustard sm:w-auto"
          onclick={onopenlibrary}
        >
          Jelajahi Pustaka Materi
        </button>
      </div>
    {/if}
  </div>
{/key}
