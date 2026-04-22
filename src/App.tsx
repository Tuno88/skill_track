import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {  Menu } from 'lucide-react';

const works = [
  {
    title: 'Movement',
    category: 'Active Member',
    description:
      'An OG with roles of Guilds such as Pathfinders, Scholars, Spartans, Creator, Explorer',
  },
  {
    title: 'Vietnamese Sui Community',
    category: 'Active Member',
    description:
      'Being an active member who participate in many events including offline and online.',
  },
  {
    title: 'Monad',
    category: 'Active Member',
    description:
      'Content Creator with many artwork to support the project.',
  },
] as const;

const heroMedia = {
  main: {
    // label: 'Hero screen video',
    src: '/videos/hello.mp4',
    // poster: '/images/meetup01.jpg',
  },
  // logoStrip: {
  //   label: 'Logo strip video',
  //   src: '/videos/monad01.mp4',
  //   poster: '/images/meetup02.jpg',
  // },
  // badge: {
  //   label: 'Badge video',
  //   src: '/videos/badge-video.mp4',
  //   poster: '/images/badge-video.jpg',
  // },
} as const;

const galleryItems = [
  {
    title: 'Movement Speed',
    subtitle: 'Movement Speed',
    mediaLabel: 'Movement Speed',
    videoSrc: '/videos/movement01.mp4',
    // poster: '/images/meetup01.jpg',
    description: 'Video shows the speed of Movement even faster than first love. This is made for Movement Spartan Contest',
  },
  {
    title: 'Molandak Song',
    subtitle: 'Molandak Song',
    mediaLabel: 'Molandak Song',
    videoSrc: '/videos/molandak.mp4',
    // poster: '/images/gallery-02.jpg',
    description: 'A video about lovely Molandak.',
  },
  {
    title: 'Monad Saigon tour',
    subtitle: 'Monad Saigon tour',
    mediaLabel: 'Monad Saigon tour',
    videoSrc: '/videos/monad01.mp4',
    poster: '/images/gallery-03.jpg',
    description: 'A tour with Monad to the most famous Post Office in Hochiminh.',
  },
  {
    title: 'Movement Song',
    subtitle: 'Movement Song',
    mediaLabel: 'Movement Song',
    videoSrc: '/videos/movement02.mp4',
    poster: '/images/gallery-04.jpg',
    description: 'Just a short clip with the Movement M1 song, Japanese anime vibes for a happy weekend.',
  },
  {
    title: 'Movement Day Celebration',
    subtitle: 'Movement Day Celebration',
    mediaLabel: 'Movement Day Celebration',
    videoSrc: '/videos/movementday.mp4',
    poster: '/images/gallery-05.jpg',
    description: 'We shared the joy of Movement Day with more than 50 students from the Architecture University, celebrating together with refreshing fruit tea. I believe everyone had a wonderful Movement Day! 😊',
  },
  {
    title: 'Everyone wants $MOVE listed on Coinbase',
    subtitle: 'Coinbase',
    mediaLabel: 'Coinbase',
    videoSrc: '/videos/coinbase.mp4',
    poster: '/images/gallery-06.jpg',
    description: 'Everyone wants $MOVE listed on Coinbase.',
  },
  {
    title: 'Spend & Earn with KAST',
    subtitle: 'Spend & Earn with KAST',
    mediaLabel: 'Spend & Earn with KAST',
    videoSrc: '/videos/kast.mp4',
    poster: '/images/gallery-07.jpg',
    description: 'Spend & Earn with KAST',
  },
] as const;

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Selected Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

const glowTextStyle: CSSProperties = {
  textShadow:
    '0 0 6px rgba(255,255,255,0.9), 0 0 18px rgba(255,214,170,0.42), 0 0 40px rgba(255,170,90,0.28)',
};

type GalleryItem = (typeof galleryItems)[number];

type DragState = {
  startX: number;
  deltaX: number;
  isDragging: boolean;
  pointerId: number | null;
};

type FilmStripSegment = {
  index: number;
  x: number;
  y: number;
  scale: number;
  rotateZ: number;
  rotateY: number;
  opacity: number;
  zIndex: number;
  isCenter: boolean;
};

export function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}
export function getFilmStripSegment(
  index: number,
  activeIndex: number,
  total: number
): FilmStripSegment {
  const offset = getWrappedOffset(index, activeIndex, total);

  // chỉ render 5 card gần nhất
  if (Math.abs(offset) > 2) {
    return {
      index,
      x: 0,
      y: 0,
      scale: 0,
      rotateZ: 0,
      rotateY: 0,
      opacity: 0,
      zIndex: 0,
      isCenter: false,
    };
  }

  const spacing = 260;
  const x = offset * spacing;
  const y = 0;

  const distance = Math.abs(offset);
  const scale = 1 - distance * 0.12;
  const rotateZ = 0;
  const rotateY = offset * -8;
  const opacity = 1 - distance * 0.22;
  const zIndex = 100 - distance * 10;

  return {
    index,
    x,
    y,
    scale,
    rotateZ,
    rotateY,
    opacity,
    zIndex,
    isCenter: offset === 0,
  };
}
// export function getFilmStripSegment(index: number, activeIndex: number, total: number): FilmStripSegment {
//   const offset = getWrappedOffset(index, activeIndex, total);
//   const radiusX = 600;
//   const radiusY = 100;
//   const angleStep = 0.2;
//   const angle = offset * angleStep;
//   const normalized = Math.min(1, Math.abs(offset) / 3.2);
//   const x = Math.sin(angle) * radiusX;
//   const y = Math.pow(Math.abs(Math.sin(angle)), 1.15) * radiusY + Math.abs(offset) * 4;
//   const scale = 1 - normalized * 2;
//   const rotateZ = offset * 0.5;
//   const rotateY = offset * -3;
//   const opacity = Math.max(0.24, 1 - normalized * 0.55);
//   const zIndex = 100 - Math.round(Math.abs(offset) * 10);

//   return {
//     index,
//     x,
//     y,
//     scale,
//     rotateZ,
//     rotateY,
//     opacity,
//     zIndex,
//     isCenter: offset === 0,
//   };
// }

function Grain() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-screen"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 20%, white 0.7px, transparent 0.8px), radial-gradient(circle at 80% 30%, white 0.6px, transparent 0.8px), radial-gradient(circle at 50% 80%, white 0.7px, transparent 0.8px)',
        backgroundSize: '180px 180px, 220px 220px, 260px 260px',
      }}
    />
  );
}

function VideoFrame({
  label,
  src,
  poster,
  className = '',
  rounded = 'rounded-[22px]',
}: {
  label: string;
  src: string;
  poster?: string;
  className?: string;
  rounded?: string;
}){
  return (
    <div className={`relative overflow-hidden border-2 border-cyan-400/90 bg-cyan-400/10 ${rounded} ${className}`}>
      <video className="h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),rgba(0,0,0,0.35))]" />
      <div className="absolute left-3 top-3 rounded-full border border-cyan-300/70 bg-black/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-200">
        {label}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }){
  return <div className="mb-6 text-[11px] uppercase tracking-[0.34em] text-white/45">{children}</div>;
}

function GalleryFilmCard({
  item,
  segment,
  onOpen,
}: {
  item: GalleryItem;
  segment: FilmStripSegment;
  onOpen: (item: GalleryItem) => void;
}){
  return (
    <button
      type="button"
      onClick={() => {
        if (segment.isCenter) onOpen(item);
      }}
      className="absolute left-1/2 top-1/2 h-[250px] w-[220px] cursor-grab select-none active:cursor-grabbing sm:h-[290px] sm:w-[260px] md:h-[360px] md:w-[320px] lg:h-[430px] lg:w-[380px]"
      style={{
        transform: `translate(-50%, -50%) translate3d(${segment.x}px, ${segment.y}px, 0px) rotateZ(${segment.rotateZ}deg) rotateY(${segment.rotateY}deg) scale(${segment.scale})`,
        opacity: segment.opacity,
        zIndex: segment.zIndex,
        transformStyle: 'preserve-3d',
        transition: 'transform 820ms cubic-bezier(0.22, 1, 0.36, 1), opacity 820ms ease, filter 500ms ease',
        filter: segment.isCenter ? 'none' : 'saturate(0.84) brightness(0.92)',
      }}
      aria-label={segment.isCenter ? `Open ${item.title}` : item.title}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[10px] border-[10px] border-black bg-black shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[18px] items-center justify-around bg-black px-2">
          {Array.from({ length: 18 }).map((_, hole) => (
            <span key={`top-${hole}`} className="h-[6px] w-[9px] rounded-[1px] bg-[#274f87] opacity-95" />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[18px] items-center justify-around bg-black px-2">
          {Array.from({ length: 18 }).map((_, hole) => (
            <span key={`bottom-${hole}`} className="h-[6px] w-[9px] rounded-[1px] bg-[#274f87] opacity-95" />
          ))}
        </div>

        <div className="absolute inset-[18px_0_18px_0] bg-[#ecede8]">
          <VideoFrame
            label={item.mediaLabel}
            src={item.videoSrc}
            // poster={item.poster}
            className="h-full w-full rounded-none border-0"
            rounded="rounded-none"
          />
        </div>
        

        {segment.isCenter ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex justify-center">
            <div className="rounded-full border border-white/20 bg-black/55 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/90">
              Click to open fullscreen
            </div>
          </div>
        ) : null}
      </div>
    </button>
  );
}


function FilmStripTrack({
  activeIndex,
  onOpen,
}: {
  activeIndex: number;
  onOpen: (item: GalleryItem) => void;
}) {
  const segments = galleryItems.map((item, index) => ({
    item,
    segment: getFilmStripSegment(index, activeIndex, galleryItems.length),
  }));

  const ordered = [...segments].sort((a, b) => a.segment.zIndex - b.segment.zIndex);

  return (
    <>
      <div className="pointer-events-none absolute left-1/2 top-[49%] h-[250px] w-[88%] max-w-[1240px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-t border-white/10 opacity-55" />
      <div className="pointer-events-none absolute left-1/2 top-[56%] h-[88px] w-[92%] max-w-[1320px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(10,24,60,0.4),transparent_72%)] blur-xl" />

      {ordered.map(({ item, segment }) => (
        <React.Fragment key={`${item.mediaLabel}-${segment.index}`}>
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[16px] origin-center rounded-full bg-black/90"
            style={{
              width: '420px',
              transform: `translate(-50%, -50%) translate3d(${segment.x}px, ${segment.y + 8}px, 0px) rotate(${segment.rotateZ}deg) scaleX(${segment.scale})`,
              opacity: Math.max(0.12, segment.opacity * 0.42),
              zIndex: Math.max(1, segment.zIndex - 1),
            }}
          >
            <div className="absolute inset-x-0 top-0 flex h-full items-center justify-around px-4">
              {Array.from({ length: 22 }).map((_, hole) => (
                <span key={`track-${segment.index}-${hole}`} className="h-[5px] w-[10px] rounded-[1px] bg-[#274f87] opacity-75" />
              ))}
            </div>
          </div>

          <GalleryFilmCard item={item} segment={segment} onOpen={onOpen} />
        </React.Fragment>
      ))}
    </>
  );
}

function FullscreenModal({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[#080808] shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-7">
          <div>
            <div className="font-serif text-3xl text-white" style={glowTextStyle}>
              {item.title}
            </div>
            <div className="mt-1 text-sm uppercase tracking-[0.24em] text-white/45">{item.subtitle}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:border-white/35 hover:bg-white/5"
          >
            Close
          </button>
        </div>

        <div className="aspect-video w-full bg-black p-4 md:p-6">
          <VideoFrame label={`${item.mediaLabel} fullscreen`} src={item.videoSrc}  className="h-full w-full" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="border-t border-white/10 bg-black/90 px-5 py-4 lg:hidden">
      <div className="flex flex-col gap-3">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} onClick={onClose} className="text-sm text-white/75">
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          className="mt-2 rounded-full border border-white/15 px-4 py-2 text-center text-sm text-white"
        >
          人生は祭だ！Life is a festival !
        </a>
      </div>
    </div>
  );
}

export default function ShaderInspiredPortfolio() {
  const [active, setActive] = useState(0);
  const [galleryActive, setGalleryActive] = useState(2);
  const [menuOpen, setMenuOpen] = useState(false);
  const [fullscreenItem, setFullscreenItem] = useState<GalleryItem | null>(null);
  const dragState = useRef<DragState | null>(null);
  const autoSlideRef = useRef<number | null>(null);

  const currentWork = useMemo(() => works[active], [active]);

  const nextWork = () => setActive((prev) => (prev + 1) % works.length);
  const prevWork = () => setActive((prev) => (prev - 1 + works.length) % works.length);
  const nextGallery = () => setGalleryActive((prev) => (prev + 1) % galleryItems.length);
  const prevGallery = () => setGalleryActive((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);

  const stopAutoSlide = () => {
    if (typeof window === 'undefined') return;
    if (autoSlideRef.current !== null) {
      window.clearInterval(autoSlideRef.current);
      autoSlideRef.current = null;
    }
  };

  const startAutoSlide = () => {
    if (typeof window === 'undefined' || fullscreenItem) return;
    stopAutoSlide();
    autoSlideRef.current = window.setInterval(() => {
      setGalleryActive((prev) => (prev + 1) % galleryItems.length);
    }, 3200);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (fullscreenItem) {
      stopAutoSlide();
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }

    document.body.style.overflow = '';
    startAutoSlide();
    return undefined;
  }, [fullscreenItem]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragState.current = {
      startX: event.clientX,
      deltaX: 0,
      isDragging: true,
      pointerId: event.pointerId,
    };
    stopAutoSlide();
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current?.isDragging) return;
    dragState.current.deltaX = event.clientX - dragState.current.startX;
  };

  const handlePointerUp = (event?: ReactPointerEvent<HTMLDivElement>) => {
    if (event && dragState.current?.pointerId === event.pointerId) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!dragState.current) {
      startAutoSlide();
      return;
    }

    const { deltaX } = dragState.current;
    const threshold = 70;

    if (deltaX <= -threshold) {
      nextGallery();
    } else if (deltaX >= threshold) {
      prevGallery();
    }

    dragState.current = null;
    startAutoSlide();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_38%),linear-gradient(to_bottom,#0a0a0a,#050505_35%,#030303)]" /> */}
      <Grain />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-8 xl:px-10">
          <a href="#home" className="flex items-center gap-3 text-white/95">
            {/* <span className="inline-block h-5 w-5 rounded-full bg-[linear-gradient(135deg,#2dd4bf,#60a5fa,#f97316,#facc15)] shadow-[0_0_18px_rgba(96,165,250,0.35)]" /> */}
            <span className="text-[22px] font-semibold uppercase italic tracking-[0.08em]" style={glowTextStyle}>
              Julie.here
            </span>
          </a>

          <nav className="hidden items-center gap-12 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[18px] font-semibold text-white/80 underline decoration-white/45 underline-offset-[8px] transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-[18px] font-semibold text-white/90 underline decoration-white/45 underline-offset-[8px]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm">
                ☎
              </span>
              <span>人生は祭だ！Life is a festival !
</span>
            </a>
          </div>

          <button
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex rounded-full border border-white/15 p-2 text-white/85 lg:hidden"
            aria-label="Toggle menu"
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} /> : null}
      </header>

      <main>
        <section id="home" className="relative min-h-screen overflow-hidden border-b border-white/10 pt-[88px]">
          {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(255,205,160,0.16),transparent_18%),radial-gradient(circle_at_58%_74%,rgba(255,155,105,0.2),transparent_16%),radial-gradient(circle_at_35%_22%,rgba(255,255,255,0.08),transparent_20%),linear-gradient(to_bottom,rgba(0,0,0,0.85),rgba(18,8,5,0.88)_55%,rgba(10,4,3,0.95))]" /> */}
          {/* <div className="absolute inset-x-0 top-[128px] h-px bg-white/10" />
          <div className="absolute right-[8%] top-[16%] h-[420px] w-[420px] rounded-full bg-black blur-3xl" />
          <div className="absolute bottom-0 left-0 right-0 h-[38vh] bg-black" /> */}

          <div className="relative mx-auto grid min-h-[calc(100vh-50px)] w-full max-w-[1600px] grid-cols-1 items-end gap-8 px-5 pb-10 pt-10 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-3 xl:px-10">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative z-20 flex h-full flex-col justify-start pt-20 lg:pt-30"
            >
              <h1
                className="max-w-[760px] font-serif text-[15vw] font-semibold leading-[0.88] tracking-[-0.07em] text-white sm:text-[15vw] md:text-[12vw] lg:text-[8.3vw]"
                style={glowTextStyle}
              >
                Hello,
                <br />
                I'm Julie
                <br />
               
              </h1>

              <div
  className="mt-8 max-w-[520px] font-serif text-[28px] font-semibold leading-[1.08] text-white md:text-[38px]"
  style={glowTextStyle}
>
  Here’s a little about me
</div>

<div className="mt-6 flex justify-center text-white/70 text-2xl animate-bounce">
  ↓
</div>
             
            </motion.div>

            
            <motion.div
  initial={{ opacity: 0, scale: 0.98, y: 24 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
  className="relative flex items-center justify-start -pt-0 lg:-pt-0"
>
  <video
    src={heroMedia.main.src}
    autoPlay
    muted
    loop
    playsInline
    className="relative flex items-center justify-start -translate-y-2 lg:-translate-y-15"
  />
</motion.div>
          </div>
        </section>

        <section id="work" className="border-t border-white/10 px-3 py-10 md:px-6 md:py-14 xl:px-8">
        
          <div className="mx-auto max-w-[1880px] overflow-hidden rounded-[30px] border border-black/30 bg-[linear-gradient(to_bottom,#06033a,#234b7e)] shadow-[0_20px_90px_rgba(0,0,0,0.45)]">
            <div className="relative min-h-[840px] overflow-hidden px-4 pb-10 pt-24 sm:px-6 md:min-h-[900px] md:px-8 lg:px-10">
              <div className="pointer-events-none absolute inset-x-0 top-[108px] h-px bg-white/10" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(to_bottom,rgba(0,0,0,0.08),transparent_24%)]" />

              <div className="relative z-10 text-center">
                <h2 className="font-serif text-[48px] font-semibold tracking-[-0.05em] text-white md:text-[74px]" style={glowTextStyle}>
                  {/* {galleryItems[galleryActive].title} */}
                  My Selected Work
                </h2>
                <div className="mt-2 flex items-center justify-center gap-4 font-serif text-[18px] text-white/90 md:text-[22px]" style={glowTextStyle}>
                  <span>{galleryItems[galleryActive].subtitle}</span>
                
                </div>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
                  {galleryItems[galleryActive].description}
                </p>
              </div>

              <div
                className="relative mx-auto mt-16 h-[520px] w-full max-w-[1540px] select-none [perspective:2200px] md:mt-10 md:h-[620px] lg:h-[700px]"
                style={{ transformStyle: 'preserve-3d' }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={(event) => {
                  if (dragState.current?.isDragging) handlePointerUp(event);
                }}
              >
                <div className="absolute inset-x-[8%] bottom-[6%] h-[26%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(7,22,58,0.55),rgba(7,22,58,0.22)_40%,transparent_70%)] blur-2xl" />
                <div className="absolute left-1/2 top-[47%] h-[76%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/5 opacity-30 blur-[1px]" />
                <FilmStripTrack activeIndex={galleryActive} onOpen={(selected) => setFullscreenItem(selected)} />
              </div>

              <button
                onClick={prevGallery}
                className="absolute bottom-[54px] left-[26px] z-20 flex h-[64px] w-[64px] items-center justify-center rounded-[12px] border border-black/50 bg-black/90 text-[34px] text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:scale-[1.04] md:bottom-[58px] md:left-[42px]"
                aria-label="Previous gallery item"
                type="button"
              >
                ←
              </button>

              <button
                onClick={nextGallery}
                className="absolute bottom-[54px] right-[26px] z-20 flex h-[64px] w-[64px] items-center justify-center rounded-[12px] border border-black/50 bg-black/90 text-[34px] text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:scale-[1.04] md:bottom-[58px] md:right-[42px]"
                aria-label="Next gallery item"
                type="button"
              >
                →
              </button>

              <div className="absolute bottom-[62px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
                {galleryItems.map((item, index) => {
                  const isActive = index === galleryActive;
                  return (
                    <button
                      key={item.mediaLabel}
                      onClick={() => setGalleryActive(index)}
                      className={`rounded-full transition ${
                        isActive
                          ? 'h-5 w-5 border-2 border-white/70 bg-transparent'
                          : 'h-3.5 w-3.5 bg-white/80 hover:bg-white'
                      }`}
                      aria-label={`Go to gallery item ${index + 1}`}
                      type="button"
                    >
                      {isActive ? <span className="block h-full w-full rounded-full bg-white/15" /> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section className="border-t border-white/10 px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionLabel>Projects & Contributions </SectionLabel>
            <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.28em] text-white/45">
                    {String(active + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                    {currentWork.category}
                  </span>
                </div>
                <h3 className="mt-8 text-4xl font-medium tracking-[-0.05em] md:text-6xl">{currentWork.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/58 md:text-lg">{currentWork.description}</p>
                <div className="mt-8 flex gap-3">
                  <button
                    type="button"
                    onClick={prevWork}
                    className="rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:border-white/35 hover:bg-white/5"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={nextWork}
                    className="rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:border-white/35 hover:bg-white/5"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {works.map((work) => (
                  <div key={work.title} className="rounded-[24px] border border-white/10 bg-white/[0.02] p-5">
                    <div className="text-xs uppercase tracking-[0.26em] text-white/38">{work.category}</div>
                    <div className="mt-2 text-2xl font-medium tracking-[-0.04em]">{work.title}</div>
                    <div className="mt-3 text-sm leading-6 text-white/52">{work.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.3fr]">
            <div>
              <SectionLabel>About Me</SectionLabel>
              <h2 className="max-w-md text-4xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                I love connecting with people.
I enjoy conversations —
sharing, helping, and growing together
with others in the community.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-white/62 md:text-lg">
              <p>
                I’ve been in Web3 for over 2 years,
supporting projects, holding tokens,
helping new members get started,
creating content and art,
joining online AMAs and IRL events,
and helping organize community meetups.
              </p>
              <p>
                Art and content creation weren’t my strengths at first,
but I’m learning a little more every day.
With the help of AI,
I’ve created things
that I’m truly proud of.
              </p>
              <p>
                I’m currently working full-time in Web3.
What I value the most is freedom —
the freedom of time,
and the freedom to choose
which projects I believe in.
              </p>
              <p>
                I know this space also involves luck.
I haven’t had a big breakthrough yet,
but I believe that
with consistent effort and smarter thinking,
my moment will come.
              </p>
              <p>
                Before Web3,
I had a very different journey.
              </p>
              <p>
                I worked as a Japanese translator,
connecting foreign students with factories in Japan,
helping them understand and communicate.

I was also a customer support agent
for accommodation services for travelers in Japan.

And at one point,
I worked as an Odoo developer in Hanoi.
              </p>
              <p >Each experience shaped me,
and gave me memories I truly treas</p>
              <p >Now, working full-time in Web3,
I can travel from place to place
while still doing what I love —</p>
              <p >connecting people and projects.</p>
              <p >At the end of the day,
I simply love working with people.</p>
              <p >My belief is simple —</p>
              <p >Life isn’t always easy.
Everyone has their own challenges.</p>
              <p >But those challenges
are lessons for us to learn,
to grow,
and to become better.</p>
              <p >If we stay kind,
if we keep smiling,
we can become a small light
for the people we meet.</p>
              <p >So live meaningfully.
Live happily.</p>
              <p >Be like the sun —
shining, warming,
and sharing your light with others.</p>
              <p >Because in the end,
everyone is the main character
of their own story.</p>
              <p >So live in a way
that one day,
you can look back
and smile at your journey.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="max-w-4xl text-4xl font-medium tracking-[-0.05em] md:text-6xl">
                Building, Learning, Becoming
              </h2>
              <div className="mt-5 max-w-2xl text-base leading-7 text-white/58 md:text-lg">
                <p>I’m a highly dedicated and hardworking individual
who is ready to commit long hours when needed.</p>
<p>I communicate fluently in Vietnamese and English,
with basic proficiency in Japanese.</p>
<p>I’m always eager to learn, grow,
and adapt quickly in new environments.</p>
<p>I enjoy working with people,
building connections,
and helping others understand and engage with projects more effectively.</p>





              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
              {/* <div className="text-xs uppercase tracking-[0.28em] text-white/38">Email:ms.tung88@gmail.com </div> */}
              {/* <div className="mt-4 text-2xl font-medium tracking-[-0.04em]">ms.tung88@gmail.com</div> */}

              <div className="mt-8 space-y-3 text-white/60">
                {/* <div>Instagram</div> */}
                {/* <div ><a href=''>Email</a></div> */}
                <div><a href='https://x.com/CryptoTuno74701' target="_blank">X / Twitter</a></div>
                {/* <div>LinkedIn</div> */}
              </div>

              {/* <a
                href="mailto:hello@yourstudio.com"
                className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:border-white/35 hover:bg-white/5"
              >
                <span>Book a call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a> */}
            </div>
          </div>
        </section>

        
      </main>

      <AnimatePresence>
        {fullscreenItem ? <FullscreenModal item={fullscreenItem} onClose={() => setFullscreenItem(null)} /> : null}
      </AnimatePresence>
    </div>
  );
}
