<script lang="ts">
  import { BookOpen, Compass, X } from '@lucide/svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { fade } from 'svelte/transition';
  import { Button, FuwaMark } from '$lib/shared/ui';
  import { findManualSection } from '../../domain/manual';
  import {
    OVERVIEW_MASCOT,
    OVERVIEW_TOPIC_ID,
    findMaterialTopic,
  } from '../../domain/materials';
  import { createSlidingIndicator, modalSpring } from '../motion/guideMotion';
  import { guideModalController } from '../state/guideModal.svelte';
  import GuideMascotPanel from './GuideMascotPanel.svelte';
  import { GuideContentPanel, GuideNav } from './guide';
  import { MaterialsContentPanel, MaterialsNav } from './materials';

  const [sendTab, receiveTab] = createSlidingIndicator();

  const isLibrary = $derived(guideModalController.activeTab === 'library');
  let scrollAreaEl: HTMLDivElement | undefined = $state();

  const mascotState = $derived.by(() => {
    if (isLibrary) {
      if (guideModalController.selectedTopicId === OVERVIEW_TOPIC_ID) {
        return { message: OVERVIEW_MASCOT.message, tip: OVERVIEW_MASCOT.tip };
      }
      const topic = findMaterialTopic(guideModalController.selectedTopicId);
      if (topic) {
        return { message: topic.mascotMessage, tip: topic.mascotTip };
      }
      return { message: OVERVIEW_MASCOT.message, tip: OVERVIEW_MASCOT.tip };
    }

    const sec = findManualSection(guideModalController.selectedManualSection);
    return { message: sec.mascotMessage, tip: sec.mascotTip };
  });

  $effect(() => {
    void guideModalController.activeTab;
    void guideModalController.selectedTopicId;
    void guideModalController.selectedManualSection;
    if (scrollAreaEl) {
      scrollAreaEl.scrollTop = 0;
    }
  });

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && guideModalController.open) {
      event.stopPropagation();
      guideModalController.close();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if guideModalController.open}
  <div
    transition:fade={{ duration: prefersReducedMotion.current ? 0 : 160 }}
    class="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 md:items-center md:p-6"
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) guideModalController.close();
    }}
  >
    <div
      transition:modalSpring
      data-slot="dialog-content"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-dialog-title"
      aria-describedby="guide-dialog-desc"
      class="flex h-[92dvh] max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t-2 border-line bg-surface md:h-[88dvh] md:max-h-[720px] md:max-w-6xl md:rounded-2xl md:border-2 md:shadow-[8px_8px_0px_var(--neo-shadow-color)]"
    >
      <div class="flex shrink-0 justify-center pt-2 pb-1 md:hidden" aria-hidden="true">
        <span class="h-1 w-10 rounded-full bg-line/25"></span>
      </div>

      <div
        data-slot="dialog-header"
        class="flex shrink-0 flex-col gap-2.5 border-b border-line/20 bg-surface px-4 pt-1 pb-2.5 md:flex-row md:items-center md:justify-between md:border-b-2 md:border-line md:px-5 md:py-3"
      >
        <div class="flex min-w-0 items-center justify-between gap-2.5 md:justify-start">
          <div class="flex min-w-0 items-center gap-2.5">
            <FuwaMark size="sm" />
            <div class="min-w-0">
              <h2
                id="guide-dialog-title"
                class="truncate text-sm font-extrabold text-ink md:text-[15px]"
              >
                Pusat Belajar FUWA AI
              </h2>
              <p
                id="guide-dialog-desc"
                class="hidden truncate text-xs text-muted sm:block"
              >
                Pustaka materi KKA dan manual penggunaan
              </p>
            </div>
          </div>

          <button
            type="button"
            class="inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-line/30 bg-surface text-muted transition hover:border-line hover:bg-surface-soft hover:text-ink md:hidden"
            aria-label="Tutup pusat belajar"
            onclick={() => guideModalController.close()}
          >
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div class="flex w-full items-center gap-2 md:w-auto">
          <div
            data-slot="tabs-list"
            role="tablist"
            aria-label="Pilih bagian Pusat Belajar"
            class="grid w-full grid-cols-2 items-center gap-1 rounded-xl border border-line/30 bg-surface-soft p-1 md:inline-flex md:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isLibrary}
              class="relative inline-flex min-h-[40px] touch-manipulation items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition md:min-h-[34px] {isLibrary
                ? 'font-extrabold text-on-mustard'
                : 'font-bold text-muted hover:text-ink'}"
              onclick={() => guideModalController.setTab('library')}
            >
              {#if isLibrary}
                <span
                  aria-hidden="true"
                  in:receiveTab={{ key: 'guide-tab-pill' }}
                  out:sendTab={{ key: 'guide-tab-pill' }}
                  class="absolute inset-0 rounded-lg border-2 border-line bg-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
                ></span>
              {/if}
              <BookOpen class="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span class="relative z-10">Pustaka Materi</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isLibrary}
              class="relative inline-flex min-h-[40px] touch-manipulation items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition md:min-h-[34px] {!isLibrary
                ? 'font-extrabold text-on-mustard'
                : 'font-bold text-muted hover:text-ink'}"
              onclick={() => guideModalController.setTab('manual')}
            >
              {#if !isLibrary}
                <span
                  aria-hidden="true"
                  in:receiveTab={{ key: 'guide-tab-pill' }}
                  out:sendTab={{ key: 'guide-tab-pill' }}
                  class="absolute inset-0 rounded-lg border-2 border-line bg-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
                ></span>
              {/if}
              <Compass class="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span class="relative z-10">Panduan</span>
            </button>
          </div>

          <button
            type="button"
            class="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line/30 bg-surface text-muted transition hover:border-line hover:bg-surface-soft hover:text-ink md:inline-flex"
            aria-label="Tutup pusat belajar"
            onclick={() => guideModalController.close()}
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Collapsible full-width picker on mobile/tablet (< lg) so zero labels ever clip -->
      <div
        class="shrink-0 border-b border-line/20 bg-surface-soft/55 px-4 py-2.5 lg:hidden"
      >
        {#if isLibrary}
          <MaterialsNav
            variant="mobile"
            selectedTopicId={guideModalController.selectedTopicId}
            onselect={(id) => guideModalController.selectTopic(id)}
          />
        {:else}
          <GuideNav
            variant="mobile"
            activeSection={guideModalController.selectedManualSection}
            onselect={(sec) => guideModalController.selectManualSection(sec)}
          />
        {/if}
      </div>

      <div class="flex min-h-0 flex-1 overflow-hidden">
        <nav
          data-slot="sidebar"
          data-side="left"
          aria-label={isLibrary ? 'Daftar bab pustaka materi' : 'Daftar bagian panduan'}
          class="hidden w-52 shrink-0 flex-col gap-5 overflow-y-auto border-r border-line/20 bg-surface-soft/55 p-3 lg:flex xl:w-56"
        >
          {#if isLibrary}
            <MaterialsNav
              variant="desktop"
              selectedTopicId={guideModalController.selectedTopicId}
              onselect={(id) => guideModalController.selectTopic(id)}
            />
          {:else}
            <GuideNav
              variant="desktop"
              activeSection={guideModalController.selectedManualSection}
              onselect={(sec) => guideModalController.selectManualSection(sec)}
            />
          {/if}
        </nav>

        <div
          bind:this={scrollAreaEl}
          class="min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background px-4 pt-3.5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:px-5 md:p-6"
        >
          <div class="mb-5 md:hidden">
            <GuideMascotPanel
              variant="compact"
              message={mascotState.message}
              tip={mascotState.tip}
            />
          </div>

          {#if isLibrary}
            <MaterialsContentPanel
              selectedTopicId={guideModalController.selectedTopicId}
              onselecttopic={(id) => guideModalController.selectTopic(id)}
              onselectprompt={(q, dt) => guideModalController.pickPrompt(q, dt)}
            />
          {:else}
            <GuideContentPanel
              activeSection={guideModalController.selectedManualSection}
              onselectsection={(sec) =>
                guideModalController.selectManualSection(sec)}
              onopenlibrary={() => guideModalController.setTab('library')}
              onselectprompt={(q) => guideModalController.pickPrompt(q)}
            />
          {/if}
        </div>

        <div class="hidden w-64 shrink-0 border-l border-line/20 md:block xl:w-72">
          <GuideMascotPanel
            variant="sidebar"
            message={mascotState.message}
            tip={mascotState.tip}
          />
        </div>
      </div>

      <div
        class="hidden shrink-0 items-center justify-between gap-3 border-t border-line/20 bg-surface-soft/50 px-5 py-2.5 md:flex"
      >
        <p class="truncate text-xs text-muted">
          {#if isLibrary}
            Klik contoh pertanyaan untuk mengisinya ke kolom chat.
          {:else}
            Panduan ini selalu tersedia di menu Eksplorasi pada sidebar.
          {/if}
        </p>
        <Button
          variant="secondary"
          size="sm"
          onclick={() => guideModalController.close()}
        >
          Tutup
        </Button>
      </div>
    </div>
  </div>
{/if}
