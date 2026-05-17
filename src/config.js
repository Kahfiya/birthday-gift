// ─── Personalization Config ──────────────────────────────────
// Edit this file to personalize the website for your partner

export const config = {
  // Names
  yourName: 'Sayang',           // Your partner's name
  senderName: 'Kamu',           // Your name

  // Birthday info
  birthdayDate: '2026-08-15',   // YYYY-MM-DD
  nextMilestone: {
    label: 'Our 1 Year Anniversary',
    date: '2026-12-25',         // YYYY-MM-DD — update sesuai tanggal milestone kamu
  },

  // Relationship start date (for timeline)
  relationshipStart: '2025-12-25',

  // Love letter text (supports \n for new lines)
  loveLetter: `My dearest Go Yeon-jung,

Setiap hari bersamamu adalah hadiah yang tak ternilai. Kamu adalah cahaya yang menerangi hari-hariku, senyummu adalah alasan aku selalu ingin pulang.

Di hari ulang tahunmu yang istimewa ini, aku ingin kamu tahu betapa berharganya kamu bagiku. Kamu bukan hanya pacarku — kamu adalah sahabat terbaikku, tempatku berbagi cerita, dan rumahku.

Semoga semua impianmu terwujud, semua doamu dikabulkan, dan semua kebahagiaanmu berlipat ganda.

Selamat ulang tahun, cintaku. Aku mencintaimu lebih dari kata-kata bisa ungkapkan.

Dengan sepenuh hati,
Kahfiya Nur Gunami`,

  // Reasons I Love You (shown in swipe cards)
  loveReasons: [
    { icon: '😊', text: 'Senyummu yang selalu bikin hari-hariku lebih cerah' },
    { icon: '💪', text: 'Kamu selalu kuat bahkan di saat-saat tersulit' },
    { icon: '🤣', text: 'Cara kamu tertawa yang bikin aku ikut bahagia' },
    { icon: '🧠', text: 'Kecerdasanmu yang selalu membuatku kagum' },
    { icon: '💕', text: 'Cara kamu peduli pada orang-orang di sekitarmu' },
    { icon: '🌙', text: 'Momen-momen malam kita yang penuh bintang' },
    { icon: '🍜', text: 'Cara kamu makan dengan penuh semangat' },
    { icon: '🎵', text: 'Selera musikmu yang selalu pas di hatiku' },
    { icon: '🌸', text: 'Kelembutanmu yang membuat dunia terasa lebih indah' },
    { icon: '✨', text: 'Kamu adalah satu-satunya yang membuatku merasa utuh' },
  ],

  // Love story timeline entries
  timeline: [
    {
      date: '25 Desember 2024',
      title: 'Pertama Kali Bertemu',
      description: 'Hari itu aku tidak tahu bahwa hidupku akan berubah selamanya...',
      emoji: '💫',
    },
    {
      date: '1 Januari 2025',
      title: 'Tahun Baru Bersama',
      description: 'Menyambut tahun baru dengan kamu di sisi — momen yang tak terlupakan.',
      emoji: '🎆',
    },
    {
      date: 'Februari 2025',
      title: 'Valentine Pertama',
      description: 'Valentine pertama kita, penuh bunga dan tawa.',
      emoji: '🌹',
    },
    {
      date: 'Maret 2025',
      title: 'Petualangan Pertama',
      description: 'Road trip spontan yang menjadi kenangan terindah.',
      emoji: '🚗',
    },
    {
      date: 'Hari Ini',
      title: 'Ulang Tahunmu',
      description: 'Dan hari ini, aku merayakan hari lahirnya orang paling berharga di hidupku.',
      emoji: '🎂',
    },
  ],

  // Compatibility quiz questions
  quizQuestions: [
    {
      question: 'Apa yang paling kamu suka dari kita?',
      options: ['Ketawa bareng', 'Jalan-jalan', 'Makan bareng', 'Ngobrol sampai pagi'],
    },
    {
      question: 'Kalau bisa pergi ke mana saja, kamu pilih?',
      options: ['Pantai romantis', 'Kota bersejarah', 'Pegunungan', 'Kafe cozy'],
    },
    {
      question: 'Lagu kita yang paling berkesan?',
      options: ['Lagu pertama kita', 'Lagu yang sering kita dengar', 'Lagu yang bikin nangis', 'Semua lagu!'],
    },
    {
      question: 'Momen paling lucu kita?',
      options: ['Waktu nyasar', 'Waktu masak bareng', 'Waktu foto-foto', 'Waktu nonton bareng'],
    },
    {
      question: 'Apa yang paling kamu harapkan dari kita ke depan?',
      options: ['Lebih banyak petualangan', 'Lebih banyak waktu bersama', 'Tumbuh bersama', 'Semua di atas!'],
    },
  ],

  // Promise coupons inside gift box
  promises: [
    '🍕 Satu malam pizza date kapan pun kamu mau',
    '💆 Pijat gratis tanpa batas waktu',
    '🎬 Movie marathon pilihan kamu',
    '🌅 Sunrise date di tempat favoritmu',
    '💌 Surat cinta setiap bulan selama setahun',
  ],

  // Song info
  song: {
    title: 'Her',
    artist: 'JVKE',
    src: '/audio/Her-jvek.mp3',
    albumArt: '/images/JVKE-art.jpg',
    lyrics: [
      { time: 0,   text: '🎵 ...' },
      { time: 5,   text: 'Setiap hari bersamamu...' },
      { time: 12,  text: 'Adalah hadiah yang tak ternilai...' },
      { time: 20,  text: 'Kamu adalah cahaya di hidupku...' },
      { time: 28,  text: 'Yang selalu menerangi jalanku... 💕' },
    ],
  },

  // Photo gallery (place images in /public/images/gallery/)
  gallery: [
    { src: '/images/gallery/Gyj1.jpg', category: 'dates',      caption: 'Date pertama kita' },
    { src: '/images/gallery/Gyj2.jpg', category: 'adventures', caption: 'Petualangan seru' },
    { src: '/images/gallery/Gyj3.jpg', category: 'silly',      caption: 'Momen konyol' },
    { src: '/images/gallery/Gyj4.jpg', category: 'dates',      caption: 'Makan malam romantis' },
    { src: '/images/gallery/Gyj5.jpg', category: 'adventures', caption: 'Road trip' },
    { src: '/images/gallery/Gyj6.jpg', category: 'silly',      caption: 'Foto random' },
  ],

  // Firebase config (optional — for guestbook real-time)
  // Leave empty to use localStorage instead
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  },
}
