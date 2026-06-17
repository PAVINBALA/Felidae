# FELIDAE Cinematic Website

A premium, anti-gravity dark-themed cinematic website featuring a scroll-driven canvas animation.

## Setup Instructions

1. **Frames Preparation**: Ensure your 240 sequential JPG frames are named `ezgif-frame-001.jpg` through `ezgif-frame-240.jpg`. Place them in the `/public/frames/` directory. (Note: These frames might already be placed if you used the automated setup).

2. **Audio Setup**: Place your looping ambient drone audio file named `ambient-drone.mp3` in the `/public/audio/` directory. You will need to provide this file.

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **View the Site**: Open [http://localhost:3000](http://localhost:3000) in your browser. Target framerate is 60fps on desktop Chrome.

## Tech Stack
- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP ScrollTrigger techniques (via Framer Motion scroll abstractions)

## Components
- **FrameCanvas**: Scroll-bound canvas engine rendering the JPG array.
- **ParticleField**: CSS-animated amber embers drifting upward.
- **LoadingScreen**: Global loading overlay tracking the prefetching of images.
- **CustomCursor**: Next.js client-side custom cursor with lerp.
- **TextReveal**: Reusable component for blurred or clip-path based staggered text reveals.
- **AmbientAudio**: Audio controller for the muted-by-default drone track.
