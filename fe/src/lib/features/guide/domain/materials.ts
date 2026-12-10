import type { AiCapability, MaterialTopic } from './types';

export const OVERVIEW_TOPIC_ID = 'overview';

export const OVERVIEW_MASCOT = {
  message:
    'Halo! Aku Fuwa, pendamping belajar KKA kamu. Pilih bab yang ingin dipelajari untuk lihat materi & contoh pertanyaan siap klik!',
  tip: 'Klik pertanyaan mana saja untuk langsung mengisinya ke kolom chat.',
};

export const AI_CAPABILITIES: AiCapability[] = [
  {
    id: 'cap-concept',
    title: 'Bedah Konsep KKA dengan Mudah',
    description:
      'Tanyakan istilah koding, algoritma, hingga kecerdasan artifisial. FUWA menjelaskan dari dasar dengan bahasa yang ramah siswa.',
    badge: 'Konsep',
    icon: 'book-open',
  },
  {
    id: 'cap-deep-think',
    title: 'Mode Deep Think (Bimbingan Bertahap)',
    description:
      'Aktifkan tombol otak di kolom chat agar FUWA membimbingmu langkah demi langkah tanpa langsung membanjiri jawaban.',
    badge: 'Terstruktur',
    icon: 'brain',
  },
  {
    id: 'cap-attachment',
    title: 'Bahas File Materi & Tugas',
    description:
      'Lampirkan berkas PDF, PPT, DOCX, TXT, atau Markdown (maks. 10 MB) untuk merangkum isi atau menanyakan bagian yang sulit.',
    badge: 'Dokumen',
    icon: 'file-text',
  },
  {
    id: 'cap-practice',
    title: 'Analogi, Contoh Kode & Kuis Latihan',
    description:
      'Minta analogi kehidupan sehari-hari, contoh pseudocode/Python sederhana, atau soal latihan singkat untuk menguji pemahamanmu.',
    badge: 'Latihan',
    icon: 'code',
  },
  {
    id: 'cap-personalization',
    title: 'Personalisasi Gaya Belajar AI',
    description:
      'Atur sendiri karakter dan cara FUWA menjelaskan lewat menu Pengaturan pada bagian Personalisasi AI, mulai dari nada bicara santai, lebih banyak analogi, sampai gaya bimbingan favoritmu.',
    badge: 'Persona',
    icon: 'bot',
  },
  {
    id: 'cap-sources',
    title: 'Berbasis Modul KKA + Referensi',
    description:
      'Setiap jawaban yang merujuk modul sekolah dilengkapi panel sumber agar kamu bisa mengecek ulang bab dan halamannya.',
    badge: 'RAG Modul',
    icon: 'layers',
  },
];

export const MATERIAL_TOPICS: MaterialTopic[] = [
  {
    id: 'berpikir-komputasional',
    title: 'Berpikir Komputasional',
    shortTitle: 'Berpikir Komputasional',
    badge: 'Bab 1',
    icon: 'cpu',
    summary:
      'Melatih cara memecah masalah kompleks menjadi langkah sistematis melalui dekomposisi, pengenalan pola, abstraksi, dan penyusunan algoritma.',
    mascotMessage:
      'Di bab ini kita belajar cara berpikir runtut seperti insinyur! Coba klik salah satu contoh pertanyaan untuk latihan langsung.',
    mascotTip: 'Gunakan Deep Think saat menyusun langkah algoritma studi kasus.',
    keywords: ['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Algoritma', 'Flowchart'],
    prompts: [
      {
        id: 'bk-1',
        level: 'dasar',
        question:
          'Apa saja 4 pilar berpikir komputasional dan bagaimana perbedaan masing-masing pilarnya?',
      },
      {
        id: 'bk-2',
        level: 'analogi',
        question:
          'Berikan analogi sehari-hari untuk konsep dekomposisi dan abstraksi agar mudah diingat!',
      },
      {
        id: 'bk-3',
        level: 'latihan',
        question:
          'Bantu aku memecah masalah penjadwalan piket kelas menggunakan langkah berpikir komputasional.',
        recommendDeepThink: true,
      },
      {
        id: 'bk-4',
        level: 'latihan',
        question:
          'Beri aku 3 soal pilihan ganda tentang pengenalan pola dan algoritma beserta pembahasannya.',
      },
    ],
  },
  {
    id: 'dasar-pemrograman',
    title: 'Dasar Pemrograman',
    shortTitle: 'Pemrograman',
    badge: 'Bab 2',
    icon: 'code',
    summary:
      'Memahami fondasi menulis program mulai dari variabel, tipe data, percabangan kondisi, perulangan, fungsi, hingga pseudocode.',
    mascotMessage:
      'Baru mulai ngoding? Tenang! Kamu bisa minta contoh pseudocode atau Python sederhana, bahkan tanya kenapa kode bisa error.',
    mascotTip: 'Sertakan potongan kodemu saat bertanya supaya FUWA bisa bantu cek logikanya.',
    keywords: ['Variabel', 'Tipe Data', 'If-Else', 'Perulangan', 'Fungsi', 'Pseudocode'],
    prompts: [
      {
        id: 'dp-1',
        level: 'dasar',
        question:
          'Jelaskan perbedaan variabel, tipe data integer, string, dan boolean beserta contoh singkatnya.',
      },
      {
        id: 'dp-2',
        level: 'analogi',
        question:
          'Jelaskan cara kerja percabangan if-else dan perulangan for menggunakan analogi aktivitas di sekolah.',
      },
      {
        id: 'dp-3',
        level: 'latihan',
        question:
          'Bimbing aku menulis pseudocode dan kode Python sederhana untuk menentukan kelulusan nilai siswa.',
        recommendDeepThink: true,
      },
      {
        id: 'dp-4',
        level: 'latihan',
        question:
          'Berikan 1 studi kasus debugging sederhana tentang loop agar aku bisa melatih ketelitian membaca kode.',
      },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    shortTitle: 'Machine Learning',
    badge: 'Bab 3',
    icon: 'brain',
    summary:
      'Mempelajari bagaimana sistem AI belajar dari kumpulan data, membedakan data latih dan data uji, klasifikasi, hingga mengenali overfitting.',
    mascotMessage:
      'Bab Machine Learning seru banget! Kita bisa bedah bagaimana komputer mengenali pola dari data latih sampai menghindari overfitting.',
    mascotTip: 'Tanyakan contoh dataset nyata (misal filter spam) agar konsepnya makin kebayang.',
    keywords: ['Data Latih', 'Data Uji', 'Supervised Learning', 'Klasifikasi', 'Overfitting'],
    prompts: [
      {
        id: 'ml-1',
        level: 'dasar',
        question:
          'Apa perbedaan data latih (training data) dan data uji (testing data) dalam Machine Learning?',
      },
      {
        id: 'ml-2',
        level: 'analogi',
        question:
          'Jelaskan apa itu overfitting dan underfitting menggunakan analogi siswa yang sedang belajar untuk ujian!',
      },
      {
        id: 'ml-3',
        level: 'dasar',
        question:
          'Apa perbedaan supervised learning dan unsupervised learning? Berikan contoh aplikasinya sehari-hari.',
      },
      {
        id: 'ml-4',
        level: 'latihan',
        question:
          'Bimbing aku memahami alur melatih model klasifikasi sederhana dari pengumpulan data hingga evaluasi.',
        recommendDeepThink: true,
      },
    ],
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    shortTitle: 'Prompt Engineering',
    badge: 'Bab 4',
    icon: 'message',
    summary:
      'Teknik menyusun instruksi yang jelas dan terstruktur untuk AI menggunakan pola peran-konteks-tugas-output, zero-shot, few-shot, dan chain-of-thought.',
    mascotMessage:
      'Kualitas jawaban AI sangat tergantung cara kita bertanya! Yuk pelajari teknik prompt supaya hasil AI makin akurat.',
    mascotTip: 'Coba bandingkan hasil prompt singkat vs prompt berpola peran-konteks-tugas.',
    keywords: ['Zero-Shot', 'Few-Shot', 'Chain-of-Thought', 'Pola PKTO', 'Iterasi Prompt'],
    prompts: [
      {
        id: 'pe-1',
        level: 'dasar',
        question:
          'Apa perbedaan teknik zero-shot, few-shot, dan chain-of-thought (CoT) dalam prompt engineering?',
      },
      {
        id: 'pe-2',
        level: 'analogi',
        question:
          'Bagaimana cara menyusun prompt menggunakan struktur peran, konteks, tugas, dan format output?',
      },
      {
        id: 'pe-3',
        level: 'latihan',
        question:
          'Perbaiki prompt ini agar lebih efektif: "jelaskan tentang AI buat presentasi". Jelaskan alasan perbaikannya.',
        recommendDeepThink: true,
      },
      {
        id: 'pe-4',
        level: 'latihan',
        question:
          'Beri aku tantangan memperbaiki 2 contoh prompt yang masih terlalu umum menjadi prompt yang terarah.',
      },
    ],
  },
  {
    id: 'literasi-etika-ai',
    title: 'Literasi & Etika AI',
    shortTitle: 'Literasi & Etika',
    badge: 'Bab 5',
    icon: 'shield',
    summary:
      'Menjadi pengguna AI yang kritis dan bertanggung jawab: memahami halusinasi AI, bias data, privasi informasi pribadi, hak cipta, dan verifikasi fakta.',
    mascotMessage:
      'AI bisa sangat membantu, tapi tidak selalu benar 100%! Di sini kita bahas cara cek fakta, menjaga privasi, dan pakai AI secara etis.',
    mascotTip: 'Selalu verifikasi informasi penting dari AI dengan buku ajar atau gurumu.',
    keywords: ['Halusinasi AI', 'Bias Algoritma', 'Privasi Data', 'Hak Cipta', 'Cek Fakta'],
    prompts: [
      {
        id: 'et-1',
        level: 'dasar',
        question:
          'Apa yang dimaksud dengan halusinasi AI dan bagaimana cara siswa menilai kebenaran informasi dari AI?',
      },
      {
        id: 'et-2',
        level: 'analogi',
        question:
          'Mengapa bias pada data latih bisa membuat keputusan AI menjadi tidak adil? Berikan contoh kasusnya.',
      },
      {
        id: 'et-3',
        level: 'dasar',
        question:
          'Data pribadi apa saja yang tidak boleh dibagikan ke chatbot AI dan mengapa privasi itu penting?',
      },
      {
        id: 'et-4',
        level: 'latihan',
        question:
          'Bantu aku menganalisis dilema etika penggunaan AI untuk mengerjakan tugas sekolah secara bertanggung jawab.',
        recommendDeepThink: true,
      },
    ],
  },
  {
    id: 'perancangan-sistem-ai',
    title: 'Perancangan Sistem AI',
    shortTitle: 'Perancangan AI',
    badge: 'Bab 6',
    icon: 'layers',
    summary:
      'Merancang solusi berbasis AI dari identifikasi masalah pengguna, alur data, arsitektur sistem (termasuk RAG), hingga desain antarmuka yang ramah pengguna.',
    mascotMessage:
      'Mau bikin proyek mini berbasis AI? Di bab ini kita belajar merancang sistem AI mulai dari ide masalah sampai alur kerjanya!',
    mascotTip: 'Gunakan Deep Think untuk merancang proyek AI sekolah langkah demi langkah.',
    keywords: ['Identifikasi Masalah', 'Alur Data', 'RAG', 'Arsitektur Sistem', 'UI/UX'],
    prompts: [
      {
        id: 'ps-1',
        level: 'dasar',
        question:
          'Apa saja tahapan utama dalam merancang sistem AI sederhana untuk memecahkan masalah di sekolah?',
      },
      {
        id: 'ps-2',
        level: 'analogi',
        question:
          'Jelaskan cara kerja RAG (Retrieval-Augmented Generation) seperti pada FUWA AI menggunakan analogi ujian open-book!',
      },
      {
        id: 'ps-3',
        level: 'latihan',
        question:
          'Bantu aku merancang ide prototipe aplikasi AI untuk membantu siswa belajar KKA beserta input, proses, dan outputnya.',
        recommendDeepThink: true,
      },
      {
        id: 'ps-4',
        level: 'dasar',
        question:
          'Mengapa desain antarmuka (UI/UX) dan evaluasi pengguna penting dalam membangun sistem AI?',
      },
    ],
  },
];

export function findMaterialTopic(id: string): MaterialTopic | undefined {
  return MATERIAL_TOPICS.find((topic) => topic.id === id);
}
