import type {
  ManualAccordionItem,
  ManualNavSection,
  ManualStep,
  PromptComparison,
} from './types';

export const MANUAL_NAV_SECTIONS: ManualNavSection[] = [
  {
    id: 'quickstart',
    label: 'Mulai Cepat',
    badge: '4 Langkah',
    mascotMessage:
      'Baru pertama kali memakai FUWA AI? Ikuti 4 langkah singkat berikut, dalam 1 menit kamu langsung jago pakainya!',
    mascotTip: 'Kamu bisa buka Pustaka Materi kapan saja lewat tombol di atas chat.',
  },
  {
    id: 'features',
    label: 'Fitur Utama',
    badge: '5 Fitur',
    mascotMessage:
      'FUWA AI punya fitur Deep Think, lampiran dokumen, sampai personalisasi gaya bahasa! Klik tiap kartu untuk lihat cara pakainya.',
    mascotTip: 'Coba aktifkan Deep Think kalau sedang butuh bimbingan pelan-pelan.',
  },
  {
    id: 'prompting',
    label: 'Tips Bertanya',
    badge: 'Contoh',
    mascotMessage:
      'Cara bertanya yang jelas bikin jawaban FUWA jauh lebih pas! Kamu bisa langsung klik contoh pertanyaan yang baik untuk mencobanya.',
    mascotTip: 'Sebutkan topik + bagian yang bikin bingung + bentuk jawaban yang diinginkan.',
  },
  {
    id: 'ethics',
    label: 'Etika Belajar',
    badge: 'Penting',
    mascotMessage:
      'Ingat ya, FUWA hadir sebagai teman diskusi belajar, bukan pengganti berpikir sendiri atau gurumu di kelas!',
    mascotTip: 'Selalu cek panel referensi sumber dan diskusikan tugas resmi bersama guru.',
  },
];

export const MANUAL_STEPS: ManualStep[] = [
  {
    step: 1,
    title: 'Mulai Percakapan atau Pilih Materi',
    description:
      'Klik "Percakapan baru" di sidebar kiri, atau buka "Pustaka Materi" lalu klik salah satu contoh pertanyaan untuk langsung memulai.',
    badge: 'Langkah 1',
  },
  {
    step: 2,
    title: 'Pilih Mode Normal atau Deep Think',
    description:
      'Mode Normal cocok untuk penjelasan ringkas. Klik ikon otak (Deep Think) di kanan kolom chat untuk bimbingan bertahap langkah demi langkah.',
    badge: 'Langkah 2',
  },
  {
    step: 3,
    title: 'Lampirkan Dokumen Bila Perlu',
    description:
      'Klik ikon klip kertas (📎) atau seret file PDF, PPT, DOCX, TXT, atau MD (maks. 10 MB) ke kolom chat untuk membahas materi dari berkasmu.',
    badge: 'Langkah 3',
  },
  {
    step: 4,
    title: 'Telaah Jawaban & Sumber Referensi',
    description:
      'Baca penjelasan FUWA, buka panel sumber dokumen di bawah jawaban untuk mengecek bab modul terkait, lalu lanjutkan tanya bila masih ragu.',
    badge: 'Langkah 4',
  },
];

export const MANUAL_ACCORDION_ITEMS: ManualAccordionItem[] = [
  {
    id: 'feat-deep-think',
    title: 'Mode Normal vs Deep Think (Terstruktur)',
    summary: 'Atur gaya penjelasan FUWA sesuai kebutuhan belajarmu.',
    details: [
      'Mode Normal menjawab langsung secara ringkas dan jelas, cocok untuk definisi cepat atau cek konsep.',
      'Mode Deep Think (ikon otak menyala kuning mustard) memandu secara bertahap dengan pertanyaan pemantik dan alur pemecahan masalah.',
      'Preferensi Deep Think otomatis tersimpan di browser dan bisa dinyalakan atau dimatikan sebelum mengirim pesan.',
    ],
    tip: 'Gunakan Deep Think saat latihan algoritma, debugging kode, atau merancang proyek AI.',
  },
  {
    id: 'feat-attachments',
    title: 'Lampirkan Berkas Materi (PDF, PPT, DOCX, TXT, MD)',
    summary: 'Diskusikan slide guru, catatan belajar, atau lembar tugas langsung di chat.',
    details: [
      'Klik tombol klip kertas di sisi kiri kolom input, atau tarik dan lepas (drag & drop) file ke area ketik.',
      'Ukuran maksimal setiap berkas adalah 10 MB agar pemrosesan tetap cepat.',
      'Tambahkan instruksi spesifik, misalnya "Rangkum poin penting halaman 1–3" atau "Jelaskan bagian yang membahas overfitting".',
    ],
    tip: 'Jangan unggah dokumen yang memuat data pribadi sensitif seperti nomor HP atau alamat rumah.',
  },
  {
    id: 'feat-personalization',
    title: 'Personalisasi Gaya Belajar FUWA AI',
    summary: 'Sesuaikan nada bicara dan cara menjelaskan FUWA di menu Pengaturan.',
    details: [
      'Klik menu titik tiga (⋮) di pojok kiri bawah sidebar, lalu pilih "Personalisasi AI".',
      'Kamu bisa meminta FUWA memakai banyak analogi sehari-hari, gaya bahasa santai tapi sopan, atau selalu menutup jawaban dengan kuis singkat.',
      'Tekan "Simpan Persona" agar pengaturan aktif pada percakapan berikutnya.',
    ],
  },
  {
    id: 'feat-sources',
    title: 'Panel Sumber Referensi Modul',
    summary: 'Lihat dasar materi kurikulum yang digunakan FUWA saat menjawab.',
    details: [
      'Saat jawaban mengambil konteks dari modul KKA, chip sumber akan muncul di bagian bawah balasan FUWA.',
      'Klik chip sumber untuk membuka detail judul modul, topik, dan informasi halaman referensi.',
      'Ini membantumu mencocokkan penjelasan AI dengan buku teks resmi di kelas.',
    ],
  },
  {
    id: 'feat-history',
    title: 'Kelola Riwayat, Cari Chat & Tema Visual',
    summary: 'Rapikan ruang belajarmu agar mudah dibaca ulang sebelum ujian.',
    details: [
      'Gunakan kolom "Cari percakapan" di sidebar kiri untuk menemukan diskusi lama berdasarkan judul.',
      'Klik ikon opsi pada tiap item riwayat untuk mengganti nama room (misal: "Catatan Bab 3 ML") atau menghapusnya.',
      'Ubah tampilan Light / Dark Mode kapan saja melalui tombol tema di pojok kanan atas header.',
    ],
  },
];

export const PROMPT_COMPARISONS: PromptComparison[] = [
  {
    id: 'cmp-1',
    topic: 'Memahami Konsep',
    weak: 'Jelaskan machine learning.',
    strong:
      'Jelaskan konsep Machine Learning untuk siswa kelas X dengan analogi sederhana, lalu beri 2 contoh penerapannya di kehidupan sehari-hari.',
    reason: 'Menyebutkan tingkat pemahaman, gaya penjelasan (analogi), dan jumlah contoh.',
  },
  {
    id: 'cmp-2',
    topic: 'Latihan Pemrograman',
    weak: 'Buatkan kode Python.',
    strong:
      'Bimbing aku langkah demi langkah membuat program Python untuk menghitung rata-rata nilai 5 mata pelajaran, jelaskan arti tiap barisnya.',
    reason: 'Fokus pada proses belajar dan pemahaman baris kode, bukan sekadar salin-tempel.',
  },
  {
    id: 'cmp-3',
    topic: 'Persiapan Kuis',
    weak: 'Kasih soal KKA.',
    strong:
      'Berikan 3 soal latihan singkat tentang perbedaan data latih dan data uji. Tunggu jawabanku dulu sebelum menampilkan kunci jawabannya.',
    reason: 'Membuat sesi tanya jawab interaktif sehingga kamu benar-benar berlatih.',
  },
];

export const ETHICS_GUIDELINES: string[] = [
  'Gunakan FUWA AI untuk memahami konsep dan berlatih berpikir, bukan sekadar menyalin jawaban tugas tanpa dipahami.',
  'AI dapat sesekali keliru (halusinasi). Selalu periksa kembali dengan modul resmi dan konfirmasi kepada guru mata pelajaran KKA.',
  'Jaga privasimu: hindari menuliskan data sensitif seperti kata sandi, NIK, alamat rumah, atau informasi pribadi orang lain di dalam chat.',
  'Gunakan bahasa yang sopan dan fokus pada pembelajaran Koding dan Kecerdasan Artifisial.',
];

export function findManualSection(id: string): ManualNavSection {
  return (
    MANUAL_NAV_SECTIONS.find((section) => section.id === id) ??
    MANUAL_NAV_SECTIONS[0]
  );
}
