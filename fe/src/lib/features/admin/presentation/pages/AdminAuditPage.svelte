<script lang="ts">
  import { onMount } from 'svelte';
  import { FileSearch, RefreshCw, Trash2 } from '@lucide/svelte';
  import { page } from '$app/state';
  import { buildSitePath } from '$lib/shared/config/subdomains';
  import { Button, Card, Skeleton } from '$lib/shared/ui';
  import { AdminRagController } from '../state/adminRag.svelte';

  const ctrl = new AdminRagController();
  const overviewHref = $derived(buildSitePath('admin', page.url, '/'));

  onMount(() => {
    ctrl.loadAutoLearned();
  });
</script>

<svelte:head>
  <title>Audit Auto-Learn - Fuwa Admin</title>
</svelte:head>

<Card class="flex flex-col items-start gap-6 p-4 md:p-6">
  <div class="flex w-full flex-wrap items-center justify-between gap-4">
    <div class="flex items-center gap-4">
      <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-line bg-sage/30 text-ink shadow-[2px_2px_0px_var(--neo-shadow-color)]">
        <FileSearch class="h-5 w-5" aria-hidden="true" />
      </div>
      <div class="flex flex-col gap-2">
        <h2 class="text-xl font-extrabold text-ink">
          Audit Pengetahuan Auto-Learned
        </h2>
        <p class="text-xs font-medium text-muted">
          Terhubung ke <code class="rounded bg-surface-soft px-2 py-0.5 font-mono text-ink">GET /api/v1/admin/rag/auto-learned</code>
        </p>
      </div>
    </div>

    <Button
      variant="secondary"
      size="sm"
      disabled={ctrl.loadingAudit}
      onclick={() => ctrl.loadAutoLearned()}
    >
      <RefreshCw class="h-4 w-4" aria-hidden="true" />
      <span>{ctrl.loadingAudit ? 'Memuat…' : 'Muat Ulang'}</span>
    </Button>
  </div>

  {#if ctrl.auditError}
    <p class="rounded-xl border-2 border-danger bg-danger/10 p-4 text-xs font-bold text-danger">
      {ctrl.auditError}
    </p>
  {/if}

  {#if ctrl.loadingAudit}
    <div class="flex w-full flex-col gap-4" role="status" aria-live="polite">
      <span class="sr-only">Memuat entri auto-learned dari server AI…</span>
      {#each [0, 1, 2] as idx (idx)}
        <div class="flex flex-col justify-between gap-4 rounded-xl border-2 border-line/20 bg-surface-soft p-4 md:flex-row md:items-center">
          <div class="flex flex-1 flex-col gap-2">
            <Skeleton class="h-4 w-56" />
            <Skeleton class="h-3 w-36" />
            <Skeleton class="h-3.5 w-full max-w-xl" />
          </div>
          <Skeleton class="h-10 w-24 shrink-0 rounded-xl" />
        </div>
      {/each}
    </div>
  {:else if ctrl.autoLearned.length === 0}
    <p class="text-sm font-medium text-muted">
      Belum ada catatan auto-learned yang tersimpan di korpus saat ini.
    </p>
  {:else}
    <div class="flex w-full flex-col gap-4">
      {#each ctrl.autoLearned as item (item.doc_id || item.id)}
        {@const docId = item.doc_id || item.id || ''}
        <div class="flex flex-col justify-between gap-4 rounded-xl border-2 border-line bg-surface-soft p-4 md:flex-row md:items-center">
          <div class="flex flex-col gap-2">
            <span class="text-sm font-extrabold text-ink">
              {item.source_title || item.title || docId}
            </span>
            {#if item.topic}
              <span class="text-xs font-bold text-muted">Topik: {item.topic}</span>
            {/if}
            {#if item.excerpt || item.content}
              <p class="text-xs text-ink/80">{item.excerpt || item.content}</p>
            {/if}
          </div>

          {#if docId}
            <Button
              variant="danger"
              size="sm"
              onclick={() => ctrl.removeDocument(docId)}
            >
              <Trash2 class="h-4 w-4" aria-hidden="true" />
              <span>Hapus</span>
            </Button>
          {/if}
        </div>
      {/each}
    </div>
  {/if}

  <a
    href={overviewHref}
    class="neo-control inline-flex min-h-12 items-center bg-surface-soft px-4 py-2 text-sm font-bold text-ink hover:bg-surface"
  >
    Kembali ke Ringkasan
  </a>
</Card>
