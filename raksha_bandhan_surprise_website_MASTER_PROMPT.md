# 🎊 MASTER PROMPT — Raksha Bandhan Surprise Website
# For: AI IDE (Cursor / Windsurf / GitHub Copilot / Claude Code)

---

> **How to use this prompt:**
> Paste the full content below into your AI IDE's chat (Cursor Composer, Windsurf Cascade, or Claude Code).
> Replace every `[PLACEHOLDER]` with your actual content before pasting.
> The IDE will generate the full codebase from this single prompt.

---

## 🎯 PROJECT OVERVIEW

Build a complete, emotional, cinematic, and animated **Raksha Bandhan Surprise Website** for my 3 sisters.
This is NOT a professional or corporate website. It must feel deeply personal, warm, emotional, and magical — like a handcrafted gift.

The website must work as a single-page app (React + Vite) with multiple animated sections that flow into each other.
A background song plays from the moment the site opens. There is face recognition at the end that identifies which sister is visiting and shows her a personalized "Best Sister" certificate.

---

## 🛠️ COMPLETE TECH STACK — Install ALL of these

```bash
npm create vite@latest raksha-surprise -- --template react
cd raksha-surprise
npm install \
  framer-motion \
  gsap \
  @gsap/react \
  howler \
  face-api.js \
  react-dropzone \
  @lottiefiles/react-lottie-player \
  react-confetti \
  react-spring \
  @react-spring/web \
  tailwindcss \
  postcss \
  autoprefixer \
  @tailwindcss/typography \
  html2canvas \
  jspdf \
  react-intersection-observer \
  react-scroll \
  aos \
  react-particles \
  tsparticles \
  @tsparticles/react \
  @tsparticles/slim \
  react-hot-toast \
  clsx \
  date-fns
```

Also add Google Fonts in `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Dancing+Script:wght@400;700&family=Nunito:wght@300;400;600;700&family=Great+Vibes&display=swap" rel="stylesheet">
```

---

## 📁 COMPLETE PROJECT STRUCTURE

```
raksha-surprise/
├── public/
│   ├── assets/
│   │   ├── music/
│   │   │   └── background_song.mp3          ← [USER PROVIDES: their chosen song]
│   │   ├── photos/
│   │   │   ├── brother.jpg                   ← [USER PROVIDES: brother's clear face photo]
│   │   │   ├── sister1.jpg                   ← [USER PROVIDES: Sister 1 face photo]
│   │   │   ├── sister2.jpg                   ← [USER PROVIDES: Sister 2 face photo]
│   │   │   ├── sister3.jpg                   ← [USER PROVIDES: Sister 3 face photo]
│   │   │   └── gallery/
│   │   │       ├── memory1.jpg               ← [USER PROVIDES: family photos]
│   │   │       ├── memory2.jpg
│   │   │       ├── memory3.jpg
│   │   │       ├── memory4.jpg
│   │   │       ├── memory5.jpg
│   │   │       └── memory6.jpg
│   │   ├── lottie/
│   │   │   ├── hearts.json                   ← download from LottieFiles
│   │   │   ├── fireworks.json                ← download from LottieFiles
│   │   │   └── loading_diya.json             ← download from LottieFiles
│   │   └── icons/
│   │       └── rakhi.svg                     ← SVG rakhi illustration
│   └── models/                               ← face-api.js models (download from:
│       ├── ssd_mobilenetv1_model-weights_manifest.json   https://github.com/vladmandic/face-api)
│       ├── face_landmark_68_model-weights_manifest.json
│       └── face_recognition_model-weights_manifest.json
├── src/
│   ├── components/
│   │   ├── Preloader.jsx
│   │   ├── AudioPlayer.jsx
│   │   ├── OpeningCurtain.jsx
│   │   ├── LetterSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── SisterSection.jsx
│   │   ├── FaceRecognitionZone.jsx
│   │   ├── CertificateReveal.jsx
│   │   ├── ClosingSection.jsx
│   │   ├── FloatingPetals.jsx
│   │   └── ParticleBackground.jsx
│   ├── data/
│   │   └── sisters.js                        ← sister info & messages
│   ├── utils/
│   │   └── faceRecognition.js                ← face-api.js logic
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
└── vite.config.js
```

---

## 🎨 DESIGN SYSTEM — Follow Exactly

### Color Palette
```css
:root {
  --color-maroon:     #6B0F1A;   /* deep maroon — primary */
  --color-rose:       #C9485B;   /* warm rose — secondary */
  --color-gold:       #D4A017;   /* antique gold — accent */
  --color-blush:      #F2A7BB;   /* soft blush pink */
  --color-cream:      #FFF5E6;   /* warm cream — backgrounds */
  --color-ivory:      #FAF0E6;
  --color-petal:      #FFD6E0;   /* light petal */
  --color-deep:       #3D0C11;   /* very deep maroon for text */
}
```

### Typography
- **Display / Headlines**: `'Playfair Display'`, bold, large
- **Handwritten / Letters**: `'Dancing Script'` or `'Great Vibes'`
- **Body / Readable**: `'Nunito'`, weight 400–600
- **Special emotional moments**: `'Great Vibes'` at 2–4rem

### Core Aesthetic
- Warm, golden, floral
- NOT minimal — rich, layered, decorative but tasteful
- Polaroid photo frames, envelope textures, certificate parchment look
- Petals, diyas, rakhi thread motifs as decorative elements
- Rose gold / maroon / cream palette throughout

---

## 📄 SECTION-BY-SECTION IMPLEMENTATION

---

### SECTION 0: `<AudioPlayer />` — Global Background Music

**Behavior:**
- Starts playing `background_song.mp3` as soon as the user clicks "Open Surprise" on the preloader
- Loops forever
- Small floating music control bottom-right corner (play/pause + volume slider)
- Fades in slowly (volume 0 → 0.7 over 3 seconds)
- Uses `Howler.js`

```jsx
// Implementation with Howler.js
import { Howl } from 'howler';
const sound = new Howl({
  src: ['/assets/music/background_song.mp3'],
  loop: true,
  volume: 0,
  onplay: () => { /* fade in */ }
});
// Fade in: sound.fade(0, 0.7, 3000) after play()
```

**UI:** Floating pill bottom-right: 🎵 icon + song name + pause button. Gentle pulse animation on the icon when playing.

---

### SECTION 1: `<Preloader />` — Opening Screen

**Duration:** 4 seconds then auto-transitions.

**Animation sequence:**
1. Black screen → warm maroon gradient fades in
2. A single diya (lamp) Lottie animation appears center screen, glowing
3. Text appears letter by letter (typewriter): `"Something special is waiting for you... 💕"`
4. Sub-text fades in: `"From your little brother, with all the love in the world"`
5. A shimmer/sparkle effect sweeps across
6. Button appears: `[ Open Your Surprise 🎁 ]` — maroon button with gold border, gentle pulse
7. On click: music starts, preloader fades out revealing Section 2

**Framer Motion variants:**
```js
const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } }}
const letter = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }
```

**Background:** Deep maroon radial gradient, subtle floating gold dust particles (tsParticles)

---

### SECTION 2: `<OpeningCurtain />` — Dramatic Reveal

**Animation sequence:**
1. Two velvet-red curtains fill the screen (left half & right half)
2. On scroll or auto-trigger: curtains split apart (left slides to -100%, right slides to +100%) with GSAP
3. Behind the curtains: warm cream background with flower petals falling slowly
4. Center text floats in: `"Happy Raksha Bandhan"` in `Great Vibes` font, gold color, very large
5. Below: `"Didi, Didi, Didi... this website is just for the three of you 🌸"` in Dancing Script
6. Floating `<FloatingPetals />` component stays active for rest of the site

**GSAP curtain code:**
```js
gsap.to('.curtain-left', { x: '-100%', duration: 1.8, ease: 'power3.inOut' })
gsap.to('.curtain-right', { x: '100%', duration: 1.8, ease: 'power3.inOut' })
```

**Background after curtain:** Ivory/cream with soft bokeh light circles (CSS radial gradients, animated with keyframes)

---

### SECTION 3: `<LetterSection />` — The Envelope & Letter

This is the emotional heart of the website. Recreate the visual from the reference image (red envelope, letter sliding out).

**Animation sequence:**
1. Red envelope appears center screen from below (translateY animation)
2. Envelope flap opens (CSS 3D transform, rotateX on the flap from 0° to -180°)
3. Letter/card slides up out of the envelope (translateY -200px)
4. Letter then "unfolds" — scales from 0.3 to 1 with a slight 3D perspective flip
5. Letter content reveals with a typewriter effect, line by line

**Letter design:**
- Parchment/ivory background
- Faint floral watermark pattern (CSS background-image SVG)
- Thin maroon border with corner ornaments
- Header: small brother-sister cartoon illustration (like reference image 1)
- Text in Dancing Script font

**Letter content (customize emotional message):**
```
Dear Didi (all three of you),

Some things in life are too big for words,
but I'll try anyway...

You three are the reason I know what love feels like
before romance ever taught me.

You've been my protectors, my tormentors (lovingly),
my biggest cheerleaders, and my forever home.

No matter how far life takes us,
every single Raksha Bandhan,
I want you to know —

You are the best thing that ever happened to me.

With all my heart,
Your Bhaiya 💕

P.S. Keep scrolling... there's more 😊
```

**Technical:** The envelope is pure CSS with SVG-like shapes (no images needed). The flap is a CSS triangle shape that rotates in 3D.

---

### SECTION 4: `<GallerySection />` — Memory Gallery

**Header:** `"Our Beautiful Chaos 📸"` in Playfair Display, maroon

**Layout:** A scattered polaroid photo wall — photos are placed at slight random rotations (-8° to +8°) and appear to be laid on a warm wooden/fabric surface.

**Animation:** As user scrolls, photos "fall" into place one by one with a staggered GSAP/Framer Motion entrance (from above, with slight bounce).

**Each polaroid:**
- White card with thick bottom padding (polaroid style)
- Photo inside
- Handwritten caption below (Dancing Script)
- On hover: photo straightens (rotation → 0), scales up 1.1x, casts a shadow, lifts
- A subtle "✨" sparkle effect on hover

**Photo array (src/data/sisters.js):**
```js
export const galleryPhotos = [
  { src: '/assets/photos/gallery/memory1.jpg', caption: '[CAPTION 1]' },
  { src: '/assets/photos/gallery/memory2.jpg', caption: '[CAPTION 2]' },
  { src: '/assets/photos/gallery/memory3.jpg', caption: '[CAPTION 3]' },
  { src: '/assets/photos/gallery/memory4.jpg', caption: '[CAPTION 4]' },
  { src: '/assets/photos/gallery/memory5.jpg', caption: '[CAPTION 5]' },
  { src: '/assets/photos/gallery/memory6.jpg', caption: '[CAPTION 6]' },
];
```

**Replace [CAPTION] with real memory captions like "Eid 2019 🌙" or "Hyderabad trip 💃"**

---

### SECTION 5: `<SisterSection />` — Three Individual Sister Sections

Each sister gets her own full-screen section. They scroll vertically, one after another.

**sister data in `src/data/sisters.js`:**
```js
export const sisters = [
  {
    id: 1,
    name: '[SISTER 1 NAME]',           // e.g. "Priya Didi"
    nickname: '[NICKNAME]',             // e.g. "Pree"
    photo: '/assets/photos/sister1.jpg',
    color: '#C9485B',                   // rose — customize per sister
    bgColor: '#FFF0F3',
    personalMessage: `[WRITE 3-4 LINES OF PERSONAL MESSAGE FOR SISTER 1]`,
    traits: ['[TRAIT 1]', '[TRAIT 2]', '[TRAIT 3]'],  // e.g. 'The Brave One', 'My Role Model'
    favoriteMemory: '[WRITE A FAVORITE MEMORY WITH HER]',
    certificateTitle: 'Best Didi in the Universe',
  },
  {
    id: 2,
    name: '[SISTER 2 NAME]',
    nickname: '[NICKNAME]',
    photo: '/assets/photos/sister2.jpg',
    color: '#D4A017',                   // gold
    bgColor: '#FFF9E6',
    personalMessage: `[PERSONAL MESSAGE FOR SISTER 2]`,
    traits: ['[TRAIT 1]', '[TRAIT 2]', '[TRAIT 3]'],
    favoriteMemory: '[FAVORITE MEMORY WITH HER]',
    certificateTitle: 'The Sunshine Didi',
  },
  {
    id: 3,
    name: '[SISTER 3 NAME]',
    nickname: '[NICKNAME]',
    photo: '/assets/photos/sister3.jpg',
    color: '#9B59B6',                   // purple — customize
    bgColor: '#F8F0FF',
    personalMessage: `[PERSONAL MESSAGE FOR SISTER 3]`,
    traits: ['[TRAIT 1]', '[TRAIT 2]', '[TRAIT 3]'],
    favoriteMemory: '[FAVORITE MEMORY WITH HER]',
    certificateTitle: 'The Heart of Our Family',
  },
];
```

**Each sister section layout:**
```
[LEFT HALF]                    [RIGHT HALF]
Sister photo in frame          Her name in Great Vibes font
(soft glow, flower border)     3 trait "badges" (pill badges in her color)
                               Personal message text
                               Favorite memory quote (blockquote style)
                               "💕 Love you forever" sign-off
```

**Animations:**
- Photo: floats gently up and down (infinite CSS animation, 3s ease-in-out)
- Name: draws in left to right (SVG stroke animation or clip-path)
- Badges: pop in with spring animation, staggered
- Message: fades in line by line on scroll

**Background:** Each section has a unique soft gradient matching the sister's color. Faint traditional mandala pattern as watermark.

---

### SECTION 6: `<FaceRecognitionZone />` — The Surprise Identity Check

**Header:** `"Who's there? 👀💕"` in Playfair Display
**Subheader:** `"Paste or drop a selfie of you with Bhaiya — let's see who you are 🎭"`

**Dropzone UI:**
- Dashed animated border (border-dash animation cycling)
- Center: animated camera emoji + upload icon
- Text: `"Drag & drop your selfie here, or click to choose"`
- Also: `"Or paste (Ctrl+V / Cmd+V) a screenshot"` — handle paste events
- Background: gentle gradient shimmer animation

**On image received:**
1. Image preview appears inside the zone
2. "Scanning..." animation begins:
   - A moving horizontal scan line sweeps across the image
   - Green/gold dots appear at detected face locations
   - Text: "Looking for Bhaiya..." then "Identifying sister..."
3. face-api.js runs in background (see Face Recognition section below)
4. Results appear:

**Result scenarios:**
- ✅ Bhaiya found + Sister identified → `CertificateReveal` component shows
- ❌ Bhaiya NOT found → Toast message: `"Hmm... bhaiya needs to be in this photo! Try again 😄"`
- ❌ No known sister → Toast: `"I couldn't recognize you! Make sure it's a clear photo 💕"`
- 🔄 Still loading → Show spinner with `"Almost there..."`

---

### SECTION 7: `<FaceRecognitionUtils />` — Face API Logic

**File: `src/utils/faceRecognition.js`**

```js
import * as faceapi from 'face-api.js';

const MODEL_URL = '/models';

// Reference images for matching
const REFERENCE_IMAGES = {
  brother: '/assets/photos/brother.jpg',
  sister1: '/assets/photos/sister1.jpg',
  sister2: '/assets/photos/sister2.jpg',
  sister3: '/assets/photos/sister3.jpg',
};

// Load models once
export async function loadModels() {
  await Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
  ]);
}

// Get descriptor from an image URL
async function getDescriptor(imageUrl) {
  const img = await faceapi.fetchImage(imageUrl);
  const detection = await faceapi
    .detectSingleFace(img)
    .withFaceLandmarks()
    .withFaceDescriptor();
  return detection ? detection.descriptor : null;
}

// Main recognition function
export async function recognizeFaces(uploadedImageElement) {
  // Load reference descriptors
  const brotherDesc = await getDescriptor(REFERENCE_IMAGES.brother);
  const sister1Desc = await getDescriptor(REFERENCE_IMAGES.sister1);
  const sister2Desc = await getDescriptor(REFERENCE_IMAGES.sister2);
  const sister3Desc = await getDescriptor(REFERENCE_IMAGES.sister3);

  // Build label descriptors
  const labeledDescriptors = [
    new faceapi.LabeledFaceDescriptors('brother', [brotherDesc]),
    new faceapi.LabeledFaceDescriptors('sister1', [sister1Desc]),
    new faceapi.LabeledFaceDescriptors('sister2', [sister2Desc]),
    new faceapi.LabeledFaceDescriptors('sister3', [sister3Desc]),
  ].filter(ld => ld.descriptors[0] !== null);

  const matcher = new faceapi.FaceMatcher(labeledDescriptors, 0.55); // threshold

  // Detect all faces in uploaded image
  const detections = await faceapi
    .detectAllFaces(uploadedImageElement)
    .withFaceLandmarks()
    .withFaceDescriptors();

  if (!detections || detections.length === 0) {
    return { brotherFound: false, sisterFound: null };
  }

  let brotherFound = false;
  let sisterFound = null;

  for (const detection of detections) {
    const match = matcher.findBestMatch(detection.descriptor);
    if (match.label === 'brother') brotherFound = true;
    if (['sister1', 'sister2', 'sister3'].includes(match.label)) {
      sisterFound = match.label; // 'sister1', 'sister2', or 'sister3'
    }
  }

  return { brotherFound, sisterFound };
}
```

**Important:** Load face-api models from:
`https://github.com/vladmandic/face-api/tree/master/model`
Download these 3 model folders and place them in `public/models/`:
- `ssd_mobilenetv1`
- `face_landmark_68`
- `face_recognition`

---

### SECTION 8: `<CertificateReveal />` — The Personalized Certificate

**Trigger:** Called after face recognition identifies a sister.

**Animation sequence:**
1. Confetti explosion (react-confetti) fills the screen
2. Certificate slides up from bottom with a spring animation
3. Certificate "stamps" itself with a seal animation (scale 0 → 1.2 → 1 with bounce)
4. A ribbon/banner effect sweeps across
5. Certificate content fully visible
6. Two buttons appear: `[ Download Certificate 💾 ]` and `[ Share 🔗 ]`

**Certificate Design (matching reference image 2 exactly):**

```
╔══════════════════════════════════════════════════════╗
║  🌸 [FLORAL CORNER]              [FLORAL CORNER] 🌸  ║
║                                                      ║
║                    BEST SISTER                       ║
║             ─────────────────────                    ║
║         This certificate is proudly presented to     ║
║                                                      ║
║              ✨ [Sister Name] ✨                      ║
║           (in Great Vibes font, maroon)              ║
║                                                      ║
║        for being not just the best sister,           ║
║          ♥ but a true blessing in my life. ♥         ║
║                                                      ║
║    You're my protector, guide, support system,       ║
║    comedian, secret keeper and my biggest strength.  ║
║    No matter what life brings,                       ║
║    thank you for standing by me,                     ║
║    understanding me and loving me endlessly.         ║
║                                                      ║
║    Awarded for a lifetime of love, laughter          ║
║    & memories.                                       ║
║              Happy Raksha Bandhan! 🎊               ║
║                                                      ║
║   [brother-sister                    ┌──────────┐   ║
║    cartoon illustration]             │ World's  │   ║
║                                      │   Best   │   ║
║   Your Brother                       │  Didi  ✦ │   ║
║   ALWAYS YOURS                       └──────────┘   ║
║                                                      ║
║  🌸 [FLORAL CORNER]              [FLORAL CORNER] 🌸  ║
╚══════════════════════════════════════════════════════╝
```

**Each sister's certificate is personalized with:**
- Her name (from sisters.js)
- Her certificateTitle (from sisters.js)
- Her personal message snippet
- Her color theme

**Download:** Use `html2canvas` to capture the certificate div → download as PNG
```js
import html2canvas from 'html2canvas';
const canvas = await html2canvas(certificateRef.current, { scale: 2 });
const link = document.createElement('a');
link.download = `${sisterName}_Best_Sister_Certificate.png`;
link.href = canvas.toDataURL();
link.click();
```

---

### SECTION 9: `<ClosingSection />` — Final Goodbye

**Animation:** Fireworks Lottie animation in background

**Content:**
```
Happy Raksha Bandhan 🎊

[Sparkle text animation — letters each drop in with bounce]

From the luckiest brother in the world 🙏

"You three are my universe.
 This little website is the smallest token
 of the biggest love I have for you.
 
 Tie that rakhi tight, Didi.
 I'm yours. Always."

                    — Bhaiya 💕
```

**Floating elements:** Animated marigold petals, diyas, hearts float across screen continuously

**Rakhi animation:** A rakhi thread animation — the thread "ties" itself around a wrist using SVG path animation (stroke-dashoffset technique)

---

### SECTION 10: `<FloatingPetals />` — Global Ambient Animation

A component that renders behind all sections, always active.

```jsx
// Generates 20 flower petals that float diagonally across the screen
// Random sizes (10px–30px), random pink/gold colors
// Each petal has random: start position, speed (8s–20s), delay, rotation
// Uses CSS @keyframes for performance (not JS animation)
// Petals are emoji: 🌸 🌺 🏵️ ✨ or SVG shapes
```

---

## 🔧 ANIMATION SPECIFICATIONS

### Framer Motion — Global Variants to use throughout:

```js
// Fade up on scroll
export const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

// Pop in with spring
export const popIn = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 15 } }
};

// Stagger children
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
};

// Slide from left
export const slideLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

// Slide from right
export const slideRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};
```

### GSAP — Use for:
- Curtain open effect (Section 2)
- Scroll-triggered animations (ScrollTrigger plugin)
- Letter envelope flap (3D CSS + GSAP timeline)
- Gallery photo falls

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
```

---

## 🎵 AUDIO SYSTEM — Full Implementation

```jsx
// AudioPlayer.jsx
import { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

export default function AudioPlayer({ onReady }) {
  const soundRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);

  const startMusic = () => {
    if (!soundRef.current) {
      soundRef.current = new Howl({
        src: ['/assets/music/background_song.mp3'],
        loop: true,
        volume: 0,
        onload: () => onReady?.(),
      });
    }
    soundRef.current.play();
    soundRef.current.fade(0, volume, 3000);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (playing) {
      soundRef.current?.pause();
      setPlaying(false);
    } else {
      soundRef.current?.play();
      setPlaying(true);
    }
  };

  // Expose startMusic via ref or context so Preloader can call it
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 shadow-lg">
      <button onClick={togglePlay}>{playing ? '⏸️' : '▶️'}</button>
      <span className="text-xs text-maroon font-dancing">🎵 Now Playing</span>
      <input type="range" min="0" max="1" step="0.1" value={volume}
        onChange={e => { setVolume(+e.target.value); soundRef.current?.volume(+e.target.value); }}
        className="w-16 accent-maroon"
      />
    </div>
  );
}
```

---

## 📱 RESPONSIVE DESIGN

- All sections must be fully mobile-responsive
- Sister sections: stack vertically on mobile (photo on top, text below)
- Gallery: 2 columns on mobile, 3 on tablet, scattered layout on desktop
- Certificate: scales to fit mobile screen (transform: scale)
- Dropzone: full width on mobile
- Typography: scale down 20–30% on mobile using `clamp()`:

```css
h1 { font-size: clamp(2rem, 6vw, 4.5rem); }
h2 { font-size: clamp(1.5rem, 4vw, 3rem); }
.great-vibes { font-size: clamp(2.5rem, 8vw, 6rem); }
```

---

## 🌟 SPECIAL EFFECTS — Add All of These

### 1. Sparkle cursor trail
```js
// On mousemove, create temporary sparkle elements that fade and disappear
// Use gold star emojis or CSS clip-path stars
// 8–12 sparkles follow cursor with slight delay (GSAP stagger)
```

### 2. tsParticles background for preloader
```js
// Gold dust particles: very small dots, floating upward, gold/white color
// Low density (40 particles), fully transparent background
```

### 3. Rakhi SVG thread animation on each sister section
```svg
<!-- An SVG path that looks like a rakhi being tied around a wrist -->
<!-- Use stroke-dashoffset animation to draw it over 2 seconds -->
```

### 4. Heart burst on certificate reveal
```js
// When certificate appears, 30+ hearts burst outward from center
// Use react-confetti with custom shapes=['♥']
```

### 5. Section transitions
```js
// Between each section: a soft color wave transition
// The wave is a curved SVG shape that sweeps across in the section's color
// This gives smooth cinematic section changes
```

---

## 🗂️ App.jsx — Main Flow

```jsx
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Sections flow:
// 1. Preloader (shows until user clicks "Open Surprise")
// 2. All other sections appear in sequence (scroll-based)
// 3. FaceRecognitionZone at the bottom
// 4. CertificateReveal appears as overlay when sister is identified

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [identifiedSister, setIdentifiedSister] = useState(null); // null | 'sister1' | 'sister2' | 'sister3'
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <div className="relative overflow-x-hidden">
      <AnimatePresence>
        {!preloaderDone && (
          <Preloader onComplete={() => setPreloaderDone(true)} />
        )}
      </AnimatePresence>

      {preloaderDone && (
        <>
          <AudioPlayer />
          <FloatingPetals />
          <OpeningCurtain />
          <LetterSection />
          <GallerySection />
          {sisters.map(sister => (
            <SisterSection key={sister.id} sister={sister} />
          ))}
          <FaceRecognitionZone
            onSisterIdentified={(sisterKey) => {
              setIdentifiedSister(sisterKey);
              setShowCertificate(true);
            }}
          />
          <ClosingSection />
        </>
      )}

      <AnimatePresence>
        {showCertificate && identifiedSister && (
          <CertificateReveal
            sister={sisters.find(s => `sister${s.id}` === identifiedSister)}
            onClose={() => setShowCertificate(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
```

---

## 📝 TAILWIND CONFIG

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#6B0F1A',
        rose: '#C9485B',
        gold: '#D4A017',
        blush: '#F2A7BB',
        cream: '#FFF5E6',
        petal: '#FFD6E0',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dancing: ['"Dancing Script"', 'cursive'],
        vibes: ['"Great Vibes"', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

---

## ⚠️ IMPORTANT NOTES FOR THE IDE

1. **face-api.js models** must be in `public/models/` — download all 3 model sets from:
   `https://github.com/vladmandic/face-api/tree/master/model`
   These are large files (~6MB total), the app won't work without them.

2. **Reference photos** MUST be:
   - Clear face, front-facing, good lighting
   - At least 300×300 pixels
   - Saved as JPG in `public/assets/photos/`

3. **Face recognition runs 100% in the browser** — no server required, no API keys needed.

4. **Music must be MP3 format** — place in `public/assets/music/background_song.mp3`

5. **For best results with face-api.js:**
   - Use `ssdMobilenetv1` (more accurate than tinyFaceDetector for photos)
   - Set matching threshold to 0.5–0.6 (lower = stricter)
   - Ensure reference images have ONLY ONE face each

6. **Lottie animations:** Download free Lottie JSON files from:
   - `https://lottiefiles.com/search?q=hearts`
   - `https://lottiefiles.com/search?q=fireworks`
   - `https://lottiefiles.com/search?q=diya+lamp`
   Save to `public/assets/lottie/`

7. **Hosting:** Deploy on Vercel (free) — `vercel --prod` from project folder.

8. **For the paste-image feature:** Listen for `document.addEventListener('paste', ...)` events and extract the image from `event.clipboardData.files[0]`.

9. **Performance:** Lazy-load each section using Intersection Observer. Load face-api models only when user scrolls near the recognition zone.

10. **For the envelope animation:** The flap is built with CSS `clip-path: polygon()` + GSAP `rotateX(-180deg)` in perspective space. The letter uses `transform: translateY()` animation.

---

## 🖼️ USER CONTENT CHECKLIST — Fill Before Running

Before running this prompt, fill in these values:

| Item | Value |
|------|-------|
| Brother's name | `Lucky` |
| Sister 1 Name | `Bhagyashree` |
| Sister 1 Nickname | `Dida` |
| Sister 1 Message | `[3-4 personal lines]` |
| Sister 1 Traits | `[trait1, trait2, trait3]` |
| Sister 1 Memory | `[one memory line]` |
| Sister 2 Name | `Mona Didi` |
| Sister 2 Nickname | `Mona Didi` |
| Sister 2 Message | `[3-4 personal lines]` |
| Sister 2 Traits | `[trait1, trait2, trait3]` |
| Sister 2 Memory | `[one memory line]` |
| Sister 3 Name | `Akka Didi` |
| Sister 3 Nickname | `Akka Didi` |
| Sister 3 Message | `[3-4 personal lines]` |
| Sister 3 Traits | `[trait1, trait2, trait3]` |
| Sister 3 Memory | `[one memory line]` |
| Gallery Captions | `[6 memory captions]` |
| Song file name | `background_song.mp3` |

---

## 🚀 HOW TO RUN

```bash
# After IDE generates the code:
npm install
npm run dev

# For production build:
npm run build
npm run preview

# Deploy to Vercel (free hosting):
npx vercel --prod
```

---

## 💌 FINAL INTENT FOR THE AI IDE

Build this website to make 3 sisters cry happy tears. Every detail should feel like it was made with love — not like a template or a demo. The animations must be smooth and cinematic. The text must feel personal and warm. The face recognition should feel like magic when it works.

The sisters should feel like this website was hand-built just for each of them.

Make it beautiful. Make it emotional. Make it unforgettable. 🎊

---

*Generated for: A brother who loves his three sisters more than words can say.*
*Festival: Raksha Bandhan*
*Tech: React + Vite + Framer Motion + GSAP + face-api.js + Howler.js*
