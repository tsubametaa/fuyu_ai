<script lang="ts">
  import { X } from '@lucide/svelte';
  import {
    dialogContent,
    dialogOverlay,
    dialogSection,
  } from '$lib/shared/motion';
  import { Button, FuwaMark } from '$lib/shared/ui';
  import { findManualSection } from '../../domain/manual';
  import {
    OVERVIEW_MASCOT,
    OVERVIEW_TOPIC_ID,
    findMaterialTopic,
  } from '../../domain/materials';
  import { guideModalController } from '../state/guideModal.svelte';
  import GuideMascotPanel from './GuideMascotPanel.svelte';
  import { GuideContentPanel, GuideNav } from './guide';
  import { MaterialsContentPanel, MaterialsNav } from './materials';

  type SakugaTabsEl = HTMLElementTagNameMap['sakuga-tabs'];

  const isLibrary = $derived(guideModalController.activeTab === 'library');
  const activeTabIndex = $derived(isLibrary ? 0 : 1);
  let scrollAreaEl: HTMLDivElement | undefined = $state();
  let tabsEl = $state<SakugaTabsEl | null>(null);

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

  $effect(() => {
    const el = tabsEl;
    const idx = activeTabIndex;
    if (el && el.selected !== idx) {
      el.selected = idx;
    }
  });

  $effect(() => {
    const el = tabsEl;
    if (!el) return;
    const onTabChange = (event: Event) => {
      const custom = event as CustomEvent<{
        index?: number;
        value?: string;
        label?: string;
      }>;
      const val = custom.detail?.value;
      const nextTab = val === 'manual' ? 'manual' : 'library';
      guideModalController.setTab(nextTab);
    };
    el.addEventListener('change', onTabChange);
    return () => el.removeEventListener('change', onTabChange);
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
    class="fixed inset-0 z-50 flex items-end justify-center p-0 md:items-center md:p-6"
    role="presentation"
  >
    <div
      data-slot="dialog-overlay"
      transition:dialogOverlay
      class="fixed inset-0 bg-black/55 supports-backdrop-filter:backdrop-blur-xs"
      role="presentation"
      aria-hidden="true"
      onclick={() => guideModalController.close()}
    ></div>

    <div
      transition:dialogContent={{ mobileSheet: true }}
      data-slot="dialog-content"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-dialog-title"
      aria-describedby="guide-dialog-desc"
      class="relative z-10 flex h-[92dvh] max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t-2 border-line bg-surface md:h-[88dvh] md:max-h-[720px] md:max-w-6xl md:rounded-2xl md:border-2 md:shadow-[8px_8px_0px_var(--neo-shadow-color)]"
    >
      <div class="flex shrink-0 justify-center pt-2 pb-1 md:hidden" aria-hidden="true">
        <span class="h-1 w-10 rounded-full bg-line/25"></span>
      </div>

      <div
        data-slot="dialog-header"
        class="flex shrink-0 flex-col gap-4 border-b border-line/20 bg-surface p-4 md:flex-row md:items-center md:justify-between md:border-b-2 md:border-line md:p-6"
      >
        <div class="flex min-w-0 items-center justify-between gap-2 md:justify-start">
          <div class="flex min-w-0 items-center gap-2">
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
            class="inline-flex h-12 w-12 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-line/30 bg-surface text-muted transition hover:border-line hover:bg-surface-soft hover:text-ink md:hidden"
            aria-label="Tutup pusat belajar"
            onclick={() => guideModalController.close()}
          >
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div class="flex w-full items-center gap-2 md:w-auto">
          <sakuga-tabs
            bind:this={tabsEl}
            class="guide-sakuga-tabs w-full md:w-auto"
            label="Pilih bagian Pusat Belajar"
            selected={activeTabIndex}
          >
            <option value="library">Pustaka Materi</option>
            <option value="manual">Panduan</option>
          </sakuga-tabs>

          <button
            type="button"
            class="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line/30 bg-surface text-muted transition hover:border-line hover:bg-surface-soft hover:text-ink md:inline-flex"
            aria-label="Tutup pusat belajar"
            onclick={() => guideModalController.close()}
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Collapsible full-width picker on mobile/tablet (< lg) so zero labels ever clip -->
      <div
        class="max-h-[58dvh] shrink-0 overflow-y-auto border-b border-line/20 bg-surface-soft/55 p-4 lg:hidden"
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

      <div
        in:dialogSection={{ delay: 55, y: 8 }}
        class="flex min-h-0 flex-1 overflow-hidden"
      >
        <nav
          data-slot="sidebar"
          data-side="left"
          aria-label={isLibrary ? 'Daftar bab pustaka materi' : 'Daftar bagian panduan'}
          class="hidden w-56 shrink-0 flex-col gap-6 overflow-y-auto border-r border-line/20 bg-surface-soft/55 p-4 lg:flex"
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
          class="min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6"
        >
          <div class="mb-6 md:hidden">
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
        class="hidden shrink-0 items-center justify-between gap-4 border-t border-line/20 bg-surface-soft/50 px-6 py-4 md:flex"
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

<style>
  .guide-sakuga-tabs {
    --sk-card: var(--surface-soft);
    --sk-ink: var(--text);
    --sk-bw: 2px;
    --sk-sh: 2px 2px 0px var(--neo-shadow-color);
    display: block;
    max-width: 100%;
  }

  .guide-sakuga-tabs::part(tabs) {
    width: 100%;
  }

  .guide-sakuga-tabs::part(indicator) {
    background: var(--mustard);
    border-color: var(--border);
  }

  :global(html[data-theme='dark']) .guide-sakuga-tabs::part(indicator) {
    background: var(--mustard-soft);
    border-color: var(--mustard);
  }

  .guide-sakuga-tabs::part(tab) {
    flex: 1 1 0%;
    min-height: 48px;
    padding: 0 16px;
    font-size: 0.75rem;
    font-family: inherit;
  }
</style>
