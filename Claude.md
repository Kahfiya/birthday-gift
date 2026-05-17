# 🎂 Romantic Birthday Website - Masterpiece Edition

## 🎯 Goal
Buatkan website ulang tahun yang sangat romantis, interaktif, dan mobile-friendly untuk pacar saya. Website harus memiliki banyak animasi, efek visual menakjubkan, dan elemen personalisasi tinggi agar dia terharu dan senang.

## 🛠️ Tech Stack
- **Framework**: React 18+ (Vite)
- **Styling**: Tailwind CSS + Custom CSS Modules
- **Animation**: Framer Motion + GSAP (GreenSock)
- **3D Effects**: React Three Fiber (Three.js)
- **Particles**: tsparticles / react-tsparticles
- **Confetti**: canvas-confetti
- **Audio**: Howler.js
- **Icons**: Lucide React
- **Fonts**: 
  - Headings: "Playfair Display"
  - Cursive: "Great Vibes"
  - Body: "Inter"

## 🎨 Design Theme
- **Colors**: Rose Gold (#B76E79), Blush Pink (#FFB6C1), Champagne Gold (#F7E7CE), Burgundy (#800020), Cream White (#FFFDD0)
- **Style**: Glassmorphism, Neumorphism, Gradient Meshes, Floating Elements
- **Mood**: Intimate, magical, sincere, cinematic

## 📱 Responsive Strategy
- Mobile-first design (320px–768px)
- Tablet optimized (769px–1024px)
- Desktop cinematic (1025px+)
- Touch gestures support (swipe, pinch, tap)

## 🎪 Page Sections & Features

### 1. Preloader
- Animated heart beating → transforms into her name
- Loading percentage counter
- Smooth fade-out transition
- Background: gradient mesh animation
- Sound: gentle heartbeat SFX

### 2. Hero Section
- Full-screen background with parallax layers
- 3D floating hearts (React Three Fiber) reacting to mouse movement
- Staggered text reveal: “Happy Birthday [Name]”
- Pulsing button: “Open Your Gift” or “Enter My Heart”
- Click anywhere = heart explosion particles
- Mouse move = parallax tilt effect
- Background music toggle with animated equalizer

### 3. Love Story Timeline
- Vertical scroll-triggered timeline
- Cards slide in alternately from left/right
- Each card: photo + date + romantic note
- Progress indicator showing how far in the story you are

### 4. Photo Gallery Memories
- Masonry grid layout (Pinterest-style)
- Lightbox modal on click with smooth zoom
- Filter buttons: “All”, “Dates”, “Adventures”, “Silly Moments”
- Lazy loading with blur-up effect
- Hover effects: scale up + overlay with heart icon

### 5. Interactive Love Letter
- Vintage paper texture background
- Handwritten font style
- Typewriter animation: text appears character by character
- Audio narration button (record your voice!)
- Print & share buttons

### 6. “Reasons I Love You” Carousel
- Tinder-style swipe cards (react-tinder-card)
- Each card: gradient bg + icon + reason text
- Swipe gestures on mobile
- Auto-play option
- Confetti burst on last card

### 7. Our Song Section
- Custom audio player UI with album art (your photo together)
- Play/Pause button with animation
- Progress bar with heart scrubber
- Lyrics display synced with song playback

### 8. Compatibility Quiz
- 5–10 fun questions about your relationship
- Multiple choice with beautiful buttons
- Score calculation at end
- Results: “Soulmate!” / “Perfect Match!” / “Let’s make more memories!”

### 9. Virtual Gift Box
- 3D gift box (React Three Fiber) that rotates
- Click to open: lid animates open with sound effect
- Inside: floating hearts + special message + promise coupon
- Particle explosion when opened

### 10. Countdown Timer
- Flip clock animation counting down to next milestone
- Message: “X days, Y hours, Z minutes until...”

### 11. Wish Making Section
- SVG/CSS birthday cake with flickering candle flame
- “Make a Wish” button:
  - Click and hold to blow (uses microphone API to detect breath!)
  - Or click button
- When wish is made:
  - Candle extinguishes
  - MASSIVE CONFETTI CANNON (multiple bursts)
  - Fireworks animation
  - Special message: “May all your wishes come true!”

### 12. Guestbook / Message Wall
- Form to leave birthday wishes
- Store locally or use Firebase for real-time
- Display messages as sticky notes in masonry layout
- Emoji reactions on messages

### 13. Footer
- Floating social hearts (share buttons)
- “Made with love” badge with animated heart
- Date stamp
- Secret message: Hidden easter egg (Konami code?)

## 🎬 Advanced Animations

### Global Effects
- Custom cursor: heart-shaped with trail, grows on hoverable elements
- Scroll progress bar changing color through sections
- Smooth scroll with inertia (Lenis or Locomotive Scroll)
- Page transitions: curtain wipe or fade + scale

### Micro-Interactions
- Buttons: magnetic effect, ripple on click, gradient shift on hover
- Cards: 3D tilt on mouse move, lift on hover
- Images: parallax on scroll, zoom on hover, grayscale to color transition

### Particle Systems
- Hero: 50+ floating hearts
- Background: subtle sparkles/stars
- On click: heart burst particles
- Scroll: trail effect

## 🎵 Audio Experience
- Background music: looping romantic instrumental with fade in/out
- Sound effects: heartbeat, clicks, page turns, confetti explosion, candle blow
- Voice messages: record yourself saying “Happy Birthday”

## 📱 Mobile Optimization
- Touch gestures: swipe for carousel, pinch to zoom photos, tap for interactions
- Performance: reduce particle count, lazy load images, optimize animations (60fps), compress audio
- Layout: stack vertically, larger touch targets (44px min), readable fonts (16px+), bottom navigation bar

## 🎁 Bonus Features
- Dark/Light mode toggle with sun/moon animated icon
- Language toggle: English / Indonesian
- Photo filter: apply vintage, B&W, etc.
- Downloadable content: PDF of love letter, ZIP of photos, playlist export (Spotify)
- Easter eggs: Konami code = special message, click heart 10 times = fireworks, hidden message in console
- Share feature: generate quote image, share to Instagram/Twitter/WhatsApp, copy link

## 📂 File Structure
src/
├── components/
│ ├── Preloader.jsx
│ ├── Hero.jsx
│ ├── Timeline.jsx
│ ├── Gallery.jsx
│ ├── LoveLetter.jsx
│ ├── Carousel.jsx
│ ├── MusicPlayer.jsx
│ ├── Quiz.jsx
│ ├── GiftBox.jsx
│ ├── Countdown.jsx
│ ├── Cake.jsx
│ ├── Guestbook.jsx
│ └── Footer.jsx
├── hooks/
│ ├── useAudio.js
│ ├── useScroll.js
│ └── useMousePosition.js
├── utils/
│ ├── animations.js
│ └── constants.js
├── assets/
│ ├── images/
│ ├── audio/
│ └── fonts/
── styles/
├── globals.css
── animations.css