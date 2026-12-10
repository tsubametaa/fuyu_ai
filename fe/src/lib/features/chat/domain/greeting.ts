export type GreetingPeriod = 'morning' | 'afternoon' | 'evening' | 'night';

export interface TimeGreeting {
  period: GreetingPeriod;
  salutation: string;
  subtitle: string;
}

export interface StarterPrompt {
  topic: string;
  question: string;
}

export interface LibraryCtaCopy {
  title: string;
  subtitle: string;
  ctaLabel: string;
}

export const LIBRARY_CTA_VARIANTS: LibraryCtaCopy[] = [
  {
    title: 'Lagi stuck atau bingung nanya apa? Kepoin isi Pustaka Fuwa dulu!',
    subtitle:
      'Ada 6 bab KKA, contoh prompt tinggal klik, plus cheat sheet biar jawaban Fuwa makin nyambung.',
    ctaLabel: 'Kepoin Pustaka Fuwa',
  },
  {
    title: 'Otak lagi buffering pas belajar KKA? Intip contekan topik dari Fuwa!',
    subtitle:
      'Dari logika ngoding sampai Machine Learning, pilih contoh pertanyaannya lalu langsung gas diskusi.',
    ctaLabel: 'Intip Contekan Topik',
  },
  {
    title: 'Nggak usah bingung mulai dari mana, Fuwa udah siapin daftarnya!',
    subtitle:
      'Buka Pustaka Materi buat lihat 6 bab KKA lengkap dan trik nanya biar jawaban AI makin ngena.',
    ctaLabel: 'Lihat Daftar Materi',
  },
  {
    title: 'Penasaran Fuwa sebenernya sepintar apa soal KKA? Cek di sini!',
    subtitle:
      'Semua kemampuan Fuwa, contoh pertanyaan siap klik, sampai panduan pakainya ngumpul di satu tempat.',
    ctaLabel: 'Cek Kemampuan Fuwa',
  },
  {
    title: 'Mau belajar KKA tanpa pusing mikirin pertanyaan? Tinggal klik aja!',
    subtitle:
      'Pustaka Fuwa punya contoh prompt dari level dasar, analogi santai, sampai latihan kuis singkat.',
    ctaLabel: 'Pilih Contoh Prompt',
  },
  {
    title: 'Lagi kejar paham sebelum kuis KKA? Spill dulu materi yang ada!',
    subtitle:
      'Jelajahi 6 bab utama KKA plus panduan Deep Think biar belajarmu makin terarah dan sat-set.',
    ctaLabel: 'Spill Pustaka Materi',
  },
];

export function pickNextLibraryCtaIndex(lastIndex: number | null): number {
  const total = LIBRARY_CTA_VARIANTS.length;
  if (total <= 1) return 0;
  let next = Math.floor(Math.random() * total);
  if (lastIndex !== null && next === lastIndex) {
    next = (next + 1 + Math.floor(Math.random() * (total - 1))) % total;
  }
  return next;
}

const COMMON_NAME_PREFIXES = new Set([
  'muhammad',
  'muhamad',
  'mohammad',
  'mohamad',
  'mochammad',
  'mochamad',
  'moch',
  'moch.',
  'moh',
  'moh.',
  'm',
  'm.',
]);

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    topic: 'Machine Learning',
    question: 'Apa perbedaan data latih dan data uji?',
  },
  {
    topic: 'Berpikir Komputasional',
    question: 'Bagaimana menyusun langkah penyelesaian masalah?',
  },
  {
    topic: 'Literasi AI',
    question: 'Bagaimana menilai informasi dari AI?',
  },
  {
    topic: 'Perancangan Sistem',
    question: 'Bantu saya memahami perancangan sistem AI.',
  },
];

function toTitleWord(word: string): string {
  const cleaned = word.trim();
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

export function extractDisplayName(fullName?: string | null): string {
  const trimmed = fullName?.trim();
  if (!trimmed) return 'Sobat KKA';

  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Sobat KKA';

  const firstLower = parts[0].toLowerCase();
  const chosen =
    parts.length > 1 && COMMON_NAME_PREFIXES.has(firstLower)
      ? parts[1]
      : parts[0];

  return toTitleWord(chosen) || 'Sobat KKA';
}

export function getTimeGreeting(date: Date = new Date()): TimeGreeting {
  const hour = date.getHours();

  if (hour >= 4 && hour < 11) {
    return {
      period: 'morning',
      salutation: 'Selamat pagi',
      subtitle:
        'Awali hari dengan ide segar. Konsep KKA mana yang mau kita bedah bareng FUWA AI?',
    };
  }

  if (hour >= 11 && hour < 15) {
    return {
      period: 'afternoon',
      salutation: 'Selamat siang',
      subtitle:
        'Tetap fokus di tengah hari. Tanyakan materi koding atau AI yang masih bikin penasaran.',
    };
  }

  if (hour >= 15 && hour < 18) {
    return {
      period: 'evening',
      salutation: 'Selamat sore',
      subtitle:
        'Waktu yang pas buat review pelajaran atau latihan logika algoritma langkah demi langkah.',
    };
  }

  return {
    period: 'night',
    salutation: 'Selamat malam',
    subtitle:
      'Belajar santai malam ini? Ceritakan pertanyaanmu, FUWA AI siap bantu pelan-pelan.',
  };
}
