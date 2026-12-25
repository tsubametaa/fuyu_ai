<script lang="ts">
  import { BookOpen, Compass, Info } from '@lucide/svelte';
  import { guideModalController } from '$lib/features/guide';
  import { Button } from '$lib/shared/ui';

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

<div class="flex flex-col gap-6">
  <div class="flex flex-col gap-4 border-b border-line/15 pb-6">
    <div class="flex flex-col gap-2">
      <h3 class="text-sm font-extrabold text-ink">
        Manual Lengkap & Pustaka Materi KKA
      </h3>
      <p class="text-xs leading-relaxed text-muted">
        Pelajari panduan penggunaan langkah demi langkah, tips bertanya efektif, serta 6 bab materi KKA beserta contoh pertanyaan siap klik.
      </p>
    </div>
    <div class="flex flex-wrap gap-2">
      <Button
        variant="primary"
        size="sm"
        onclick={() => openGuide('manual')}
      >
        <Compass class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Buka Manual Panduan</span>
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onclick={() => openGuide('library')}
      >
        <BookOpen class="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>Buka Pustaka Materi</span>
      </Button>
    </div>
  </div>

  <div class="flex flex-col gap-2">
    <h3 class="text-xs font-extrabold text-ink">
      Ringkasan Cara Menggunakan FUWA AI
    </h3>
    <ul class="flex list-disc flex-col gap-2 pl-4 text-xs leading-relaxed text-muted">
      <li>Tanyakan konsep yang belum dipahami (misal: variabel, percabangan, data latih vs uji).</li>
      <li>Aktifkan mode Deep Think jika ingin dibimbing bertahap langkah demi langkah.</li>
      <li>Buka panel referensi dokumen di bawah jawaban untuk menelaah bab buku teks resmi.</li>
    </ul>
  </div>

  <div class="flex flex-col gap-2 rounded-xl border border-line/20 bg-surface-soft/60 p-4">
    <div class="flex items-center gap-2 text-xs font-bold text-ink">
      <Info class="h-4 w-4 text-primary" aria-hidden="true" />
      <span>Penting untuk Diingat</span>
    </div>
    <p class="text-xs leading-relaxed text-muted">
      Jawaban FUWA AI ditujukan sebagai pendamping belajar mandiri. Selalu konfirmasi hasil belajar dan tugas resmi kepada guru mata pelajaran KKA di sekolahmu.
    </p>
  </div>
</div>
