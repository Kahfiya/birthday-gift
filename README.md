<<<<<<< HEAD
# 🎂 Romantic Birthday Website

Website ulang tahun romantis, interaktif, dan mobile-friendly — dibangun dengan React + Vite.

---

## 🚀 Cara Menjalankan

```bash
# Install dependencies (sudah dilakukan)
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview
```

Buka browser di `http://localhost:5173`

---

## ✏️ Personalisasi

Edit file **`src/config.js`** untuk mengubah semua konten:

| Field | Keterangan |
|---|---|
| `yourName` | Nama pacarmu |
| `senderName` | Namamu |
| `birthdayDate` | Tanggal ulang tahun (YYYY-MM-DD) |
| `nextMilestone` | Milestone berikutnya (anniversary, dll) |
| `loveLetter` | Isi surat cinta |
| `loveReasons` | Daftar alasan mencintai |
| `timeline` | Kisah perjalanan kalian |
| `quizQuestions` | Pertanyaan kuis |
| `promises` | Janji-janji di dalam gift box |
| `song` | Info lagu + path file audio |
| `gallery` | Daftar foto galeri |

---

## 📁 Tambahkan File Media

### Foto Galeri
Taruh foto di folder `/public/images/gallery/`:
```
photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpg, photo5.jpg, photo6.jpg
```

### Lagu
Taruh file audio di `/public/audio/`:
```
song.mp3          ← lagu utama (Our Song section)
```

### Sound Effects (opsional)
```
heartbeat.mp3     ← preloader
click.mp3         ← button click
confetti.mp3      ← confetti burst
candle-blow.mp3   ← tiup lilin
gift-open.mp3     ← buka hadiah
page-flip.mp3     ← balik halaman
```

### Album Art
```
/public/images/album-art.jpg   ← foto untuk music player
```

---

## 🌐 Fitur

| Fitur | Keterangan |
|---|---|
| 🎬 Preloader | Animasi jantung → nama |
| 🦸 Hero | 3D floating hearts, parallax, confetti on click |
| 📖 Timeline | Kisah cinta scroll-triggered |
| 📸 Gallery | Masonry, lightbox, filter foto (vintage/B&W/warm/cool) |
| 💌 Love Letter | Typewriter animation, download PDF |
| 💕 Love Reasons | Swipe cards, confetti |
| 🎵 Our Song | Custom audio player |
| 🧩 Quiz | Kuis kecocokan |
| 🎁 Gift Box | 3D box, promise coupons |
| ⏱️ Countdown | Flip clock |
| 🎂 Wish Making | Tiup lilin via mic/tombol, fireworks |
| 📝 Guestbook | Sticky notes, emoji reactions |
| 🌙 Dark/Light Mode | Toggle tema |
| 🇮🇩/🇬🇧 Bilingual | Toggle bahasa Indonesia/English |
| ✨ Particles | Background floating hearts |
| 📱 Bottom Nav | Navigasi mobile |
| 🖼️ Quote Image | Generate & download quote image |
| 🎮 Easter Eggs | Konami code, console message, click heart 10x |

---

## 🔥 Firebase (Opsional)

Untuk guestbook real-time, isi config Firebase di `src/config.js`:

```js
firebase: {
  apiKey: 'your-api-key',
  authDomain: 'your-app.firebaseapp.com',
  projectId: 'your-project-id',
  // ...
}
```

Tanpa Firebase, guestbook menggunakan `localStorage`.

---

## 📦 Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** + Custom CSS
- **Framer Motion** + **GSAP** — animasi
- **React Three Fiber** + **Three.js** — 3D effects
- **tsparticles** — background particles
- **canvas-confetti** — confetti & fireworks
- **Howler.js** — audio
- **Lenis** — smooth scroll
- **Lucide React** — icons
=======
# birthday-gift
>>>>>>> bb0db8c4f8d3a095e754723b6db5a7a4d0acd5d7
