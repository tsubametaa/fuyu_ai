<script lang="ts">
  import { Skeleton } from '$lib/shared/ui';
  // Pengarah rute akar ke /chat ditangani oleh +page.server.ts
</script>

<div
  class="flex h-screen items-center justify-center bg-background p-6"
  role="status"
  aria-live="polite"
>
  <span class="sr-only">Memuat FUWA AI…</span>
  <div class="flex w-full max-w-md flex-col gap-4 rounded-2xl border-2 border-line/20 bg-surface p-6">
    <div class="flex items-center gap-3">
      <Skeleton class="h-10 w-10 rounded-full" />
      <div class="flex flex-1 flex-col gap-2">
        <Skeleton class="h-4 w-32" />
        <Skeleton class="h-3 w-48" />
      </div>
    </div>
    <Skeleton class="h-24 w-full rounded-xl" />
  </div>
</div>
