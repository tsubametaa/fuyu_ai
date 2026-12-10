<script lang="ts">
  import { BookOpen, Compass, Info } from '@lucide/svelte';
  import { guideModalController } from '$lib/features/guide';

  interface Props {
    oncloseparent?: () => void;
  }

  let { oncloseparent }: Props = $props();

  function openGuide(tab: 'library' | 'manual') {
    oncloseparent?.();
    if (tab === 'library') guideModalController.openLibrary();
    else guideModalController.openManual();
  }
</script>

<div class="flex flex-col gap-4">
  <div class="border-b border-line/15 pb-4">
    <h3 class="text-sm font-extrabold text-ink">
      Manual Lengkap & Pustaka Materi KKA
    </h3>
    <p class="mt-1 text-xs leading-relaxed text-muted">
      Pelajari panduan penggunaan langkah demi langkah, tips bertanya efektif, serta 6 bab materi KKA beserta contoh pertanyaan siap klik.
    </p>
    <div class="mt-3 flex flex-wrap gap-2">
      <button
        type="button"
        class="neo-control inline-flex items-center gap-1.5 rounded-xl bg-mustard px-3.5 py-2 text-xs font-extrabold text-on-mustard"
        onclick={() => openGuide('manual')}
      >
        <Compass class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Buka Manual Panduan</span>
      </button>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-xl border border-line/25 bg-surface px-3.5 py-2 text-xs font-bold text-ink transition hover:border-line hover:bg-surface-soft"
        onclick={() => openGuide('library')}
      >
        <BookOpen class="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>Buka Pustaka Materi</span>
      </button>
    </div>
  </div>

  <div>
    <h3 class="text-xs font-extrabold text-ink">
      Ringkasan Cara Menggunakan FUWA AI
    </h3>
    <ul class="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-xs leading-relaxed text-muted">
      <li>Tanyakan konsep yang belum dipahami (misal: variabel, percabangan, data latih vs uji).</li>
      <li>Aktifkan mode Deep Think jika ingin dibimbing bertahap langkah demi langkah.</li>
      <li>Buka panel referensi dokumen di bawah jawaban untuk menelaah bab buku teks resmi.</li>
    </ul>
  </div>

  <div class="rounded-xl border border-line/20 bg-surface-soft/60 p-3.5">
    <div class="flex items-center gap-2 text-xs font-bold text-ink">
      <Info class="h-4 w-4 text-primary" aria-hidden="true" />
      <span>Penting untuk Diingat</span>
    </div>
    <p class="mt-1 text-xs leading-relaxed text-muted">
      Jawaban FUWA AI ditujukan sebagai pendamping belajar mandiri. Selalu konfirmasi hasil belajar dan tugas resmi kepada guru mata pelajaran KKA di sekolahmu.
    </p>
  </div>
</div>
