<script lang="ts">
  import {
    BookOpen,
    BotMessageSquare,
    Compass,
    HelpCircle,
    LogOut,
    MoreVertical,
    Palette,
    PanelLeftClose,
    Plus,
    Search,
    Settings,
    User,
    X,
  } from "@lucide/svelte";
  import type { SettingsTab } from "$lib/features/settings";
  import { Button, FuwaMark, SakugaIconButton } from "$lib/shared/ui";
  import type { SakugaInputElement } from "../../../../../app";
  import type {
    Conversation,
    ConversationGroup,
  } from "../../domain/conversation";
  import ConversationList from "./ConversationList.svelte";

  interface Props {
    groups: ConversationGroup[];
    activeId?: string | null;
    searchQuery?: string;
    userName?: string;
    userSubtitle?: string;
    onsearch?: (q: string) => void;
    onnewchat?: () => void;
    onselect?: (id: string) => void;
    onrename?: (conv: Conversation) => void;
    ondelete?: (conv: Conversation) => void;
    onclose?: () => void;
    oncollapse?: () => void;
    activeGuideTab?: 'library' | 'manual' | null;
    onopenlibrary?: () => void;
    onopenmanual?: () => void;
    onopensettings?: (tab: SettingsTab) => void;
    onlogout?: () => void;
  }

  let {
    groups = [],
    activeId = null,
    searchQuery = "",
    userName = "Siswa Kelas X",
    userSubtitle = "KKA - SMKN / SMAN",
    onsearch,
    onnewchat,
    onselect,
    onrename,
    ondelete,
    onclose,
    oncollapse,
    activeGuideTab = null,
    onopenlibrary,
    onopenmanual,
    onopensettings,
    onlogout,
  }: Props = $props();

  let showProfileMenu = $state(false);
  let searchInputEl = $state<SakugaInputElement | null>(null);

  $effect(() => {
    if (searchInputEl && searchInputEl.value !== searchQuery) {
      searchInputEl.value = searchQuery;
    }
  });
</script>

<div class="flex h-full w-full flex-col justify-between overflow-hidden">
  <!-- Top Section: Header & Action -->
  <div class="flex flex-col gap-4 border-b-2 border-line p-4">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <FuwaMark size="sm" />
        <span class="text-sm font-extrabold tracking-tight text-ink">
          FUWA <span class="text-primary">AI</span>
        </span>
      </div>

      <!-- Close button on Mobile (<1024px) -->
      <SakugaIconButton
        label="Tutup panel riwayat"
        effect="slide-left"
        class="inline-flex lg:hidden"
        onclick={() => onclose?.()}
      >
        <X class="h-5 w-5" aria-hidden="true" />
      </SakugaIconButton>

      <!-- Collapse button on Desktop (>=1024px) -->
      <SakugaIconButton
        label="Tutup bilah samping"
        effect="slide-left"
        class="hidden lg:inline-flex"
        onclick={() => oncollapse?.()}
      >
        <PanelLeftClose class="h-5 w-5" aria-hidden="true" />
      </SakugaIconButton>
    </div>

    <!-- Tombol Percakapan Baru -->
    <Button
      variant="primary"
      class="w-full justify-center"
      onclick={() => onnewchat?.()}
    >
      <Plus class="h-4 w-4" aria-hidden="true" />
      <span>Percakapan baru</span>
    </Button>

    <div data-slot="sidebar-group" class="flex flex-col gap-2">
      <p class="text-[11px] font-semibold text-muted">
        Eksplorasi
      </p>
      <div class="flex flex-col gap-2">
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <sakuga-button
          variant="secondary"
          class="sidebar-sakuga-nav"
          data-active={activeGuideTab === 'library' ? 'true' : undefined}
          onclick={() => onopenlibrary?.()}
        >
          <span class="flex min-w-0 items-center gap-2">
            <BookOpen class="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span class="truncate">Pustaka Materi</span>
          </span>
        </sakuga-button>

        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <sakuga-button
          variant="secondary"
          class="sidebar-sakuga-nav"
          data-active={activeGuideTab === 'manual' ? 'true' : undefined}
          onclick={() => onopenmanual?.()}
        >
          <span class="flex min-w-0 items-center gap-2">
            <Compass class="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span class="truncate">Panduan Penggunaan</span>
          </span>
        </sakuga-button>
      </div>
    </div>

    <!-- Kolom Pencarian -->
    <div class="relative w-full">
      <sakuga-input
        bind:this={searchInputEl}
        class="sidebar-sakuga-search"
        label="Cari percakapan"
        placeholder="Cari percakapan…"
        oninput={(e) => onsearch?.((e.currentTarget as SakugaInputElement).value)}
      ></sakuga-input>
      <Search
        class="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted/80"
        aria-hidden="true"
      />
    </div>
  </div>

  <!-- Middle: Grouped Conversation List -->
  <ConversationList {groups} {activeId} {onselect} {onrename} {ondelete} />

  <!-- Bottom: User Account Profile with Logout Action -->
  <div
    class="flex items-center justify-between gap-2 border-t-2 border-line bg-surface p-4"
  >
    <div class="flex min-w-0 items-center gap-2">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-line bg-sage/30 text-ink shadow-[2px_2px_0px_var(--neo-shadow-color)]"
      >
        <User class="h-4 w-4" aria-hidden="true" />
      </div>
      <div class="flex min-w-0 flex-col">
        <span class="truncate text-xs font-bold text-ink">{userName}</span>
        <span class="text-[10px] font-medium text-muted">{userSubtitle}</span
        >
      </div>
    </div>

    <!-- Menu Profil Siswa & Pengaturan -->
    <div class="relative">
      <button
        type="button"
        class="neo-control inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-ink hover:bg-mustard hover:text-on-mustard"
        aria-label="Menu akun dan pengaturan"
        aria-expanded={showProfileMenu}
        onclick={() => (showProfileMenu = !showProfileMenu)}
      >
        <MoreVertical class="h-4 w-4" aria-hidden="true" />
      </button>

      {#if showProfileMenu}
        <div
          class="fixed inset-0 z-40"
          role="presentation"
          onclick={() => (showProfileMenu = false)}
        ></div>

        <!-- Dropdown Popover ke atas -->
        <div
          class="absolute bottom-full right-0 mb-2 z-50 flex w-52 flex-col gap-2 rounded-xl border-2 border-line bg-surface p-2 shadow-[4px_4px_0px_var(--neo-shadow-color)] animate-in fade-in-50 zoom-in-95 duration-100"
        >
          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-ink hover:bg-surface-soft"
            onclick={() => {
              showProfileMenu = false;
              onopensettings?.("account");
            }}
          >
            <User class="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Akun</span>
          </button>

          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-ink hover:bg-surface-soft"
            onclick={() => {
              showProfileMenu = false;
              onopensettings?.("personalization");
            }}
          >
            <BotMessageSquare class="h-4 w-4 text-mustard" aria-hidden="true" />
            <span>Personalisasi AI</span>
          </button>

          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-ink hover:bg-surface-soft"
            onclick={() => {
              showProfileMenu = false;
              onopensettings?.("theme");
            }}
          >
            <Palette class="h-4 w-4 text-sage" aria-hidden="true" />
            <span>Tema Tampilan</span>
          </button>

          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-ink hover:bg-surface-soft"
            onclick={() => {
              showProfileMenu = false;
              onopensettings?.("help");
            }}
          >
            <HelpCircle class="h-4 w-4 text-sage" aria-hidden="true" />
            <span>Bantuan</span>
          </button>

          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-ink hover:bg-surface-soft"
            onclick={() => {
              showProfileMenu = false;
              onopensettings?.("settings");
            }}
          >
            <Settings class="h-4 w-4 text-muted" aria-hidden="true" />
            <span>Pengaturan</span>
          </button>

          <div class="border-t-2 border-line"></div>

          <button
            type="button"
            class="flex min-h-12 w-full items-center gap-2 rounded-lg px-4 text-xs font-bold text-danger hover:bg-danger/10"
            onclick={() => {
              showProfileMenu = false;
              onlogout?.();
            }}
          >
            <LogOut class="h-4 w-4" aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
  .sidebar-sakuga-nav {
    display: block;
    width: 100%;
    --sk-bw: 1px;
    --sk-r: 0.75rem;
    --sk-card: transparent;
    --sk-ink: var(--text);
    --sk-alt-line: transparent;
    --sk-alt-sh: 0px 0px 0px transparent;
  }

  .sidebar-sakuga-nav::part(button) {
    display: flex;
    width: 100%;
    min-height: 48px;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    padding: 8px 16px;
    background-color: transparent;
    border-color: transparent;
    box-shadow: 0px 0px 0px transparent;
    text-align: left;
    font-family: inherit;
    font-style: normal;
    font-weight: 600;
    font-size: 0.75rem;
    line-height: 1rem;
    letter-spacing: normal;
    transition:
      background-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .sidebar-sakuga-nav:hover::part(button) {
    background-color: var(--surface);
    border-color: color-mix(in srgb, var(--border) 20%, transparent);
  }

  .sidebar-sakuga-nav[data-active='true']::part(button) {
    background-color: var(--surface);
    border-color: var(--border);
    box-shadow: 2px 2px 0px var(--neo-shadow-color);
    font-weight: 700;
  }

  .sidebar-sakuga-search {
    display: block;
    width: 100%;
    --sk-input-width: 100%;
    --sk-bw: 2px;
    --sk-r: 0.75rem;
    --sk-card: var(--surface);
    --sk-ink: var(--text);
    --sk-dim: color-mix(in srgb, var(--muted) 70%, transparent);
    --sk-sh: 2px 2px 0px var(--neo-shadow-color);
  }

  .sidebar-sakuga-search::part(input) {
    width: 100%;
    min-height: 48px;
    padding: 8px 16px 8px 40px;
    border-color: var(--border);
    font-family: inherit;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .sidebar-sakuga-search::part(input):focus {
    border-color: var(--neo-border-color);
    box-shadow: 3.5px 3.5px 0px var(--neo-shadow-color);
  }
</style>
