import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageItem {
  src: string;
  alt: string;
  /** orientation: 'v' = vertical (portrait); 'h' = horizontal (landscape) */
  o: 'v' | 'h';
}

const IMAGES: ImageItem[] = [
  { src: "/images/lin1.png", alt: "Lin iu 01", o: 'v' },
  { src: "/images/lin8.png", alt: "Lin iu 02", o: 'h' },
  { src: "/images/lin2.png", alt: "Lin iu 03", o: 'v' },
  { src: "/images/lin3.png", alt: "Lin iu 04", o: 'v' },
  { src: "/images/lin4.png", alt: "Lin iu 05", o: 'v' },
  { src: "/images/lin9.png", alt: "Lin iu 06", o: 'h' },
  { src: "/images/lin5.png", alt: "Lin iu 07", o: 'v' },
  { src: "/images/lin10.png", alt: "Lin iu 09", o: 'h' },
  { src: "/images/lin6.png", alt: "Lin iu 08", o: 'v' },
  { src: "/images/lin7.png", alt: "Lin iu 10", o: 'v' },
  { src: "/images/lin11.png", alt: "Lin iu 11", o: 'v' },
  { src: "/images/lin12.png", alt: "Lin iu 12", o: 'h' },
];

function useKey(key: string, handler: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === key) handler();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [key, handler]);
}

function Header({ onShare }: { onShare: () => void }) {
  return (
    <div className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-pink-50/60 dark:supports-[backdrop-filter]:bg-gray-900/70 bg-white/90 dark:bg-gray-900/90 border-b border-pink-200 dark:border-gray-700 shadow-lg">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 bg-clip-text text-transparent drop-shadow">
          For Lin 🌸
        </div>
        <div className="flex gap-2">
          <button
            onClick={onShare}
            className="rounded-full px-4 py-2 text-sm font-semibold bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-md hover:shadow-lg hover:from-rose-500 hover:to-pink-600 active:scale-95 transition"
          >
            Chia sẻ
          </button>
          <a
            href="#gallery"
            className="rounded-full px-4 py-2 text-sm font-semibold border border-amber-400 text-amber-700 dark:text-amber-300 bg-amber-50/70 dark:bg-gray-800 hover:bg-amber-100 dark:hover:bg-gray-700 shadow-sm active:scale-95 transition"
          >
            Xem ảnh
          </a>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pink-100 via-rose-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 relative">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-gray-800 dark:text-gray-100 text-center drop-shadow-md"
        >
          Tặng em một gallery lung linh ✨💝
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-5 text-center text-gray-600 dark:text-gray-300 text-lg"
        >
          Lưu giữ những khoảnh khắc lộng lẫy và đáng nhớ nhất.
        </motion.p>
      </div>
    </section>
  );
}

function Grid({ images, onOpen }: { images: ImageItem[]; onOpen: (i: number) => void }) {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 sm:px-6 pb-24">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-pacifico sm:text-2xl font-bold text-pink-600 dark:text-pink-400">
          💐 Lin iu
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {images.length} ảnh
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {images.map((img, i) => {
          const isH = img.o === "h";
          const spanCls = isH ? "md:col-span-2" : "";
          const aspectCls = isH ? "aspect-[16/10.2]" : "aspect-[3/4]";
          const cardClass = [
            "group w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl focus:outline-none",
            "ring-1 ring-pink-200/60 dark:ring-pink-700/50",
            "hover:ring-pink-300 dark:hover:ring-pink-500",
            "bg-white/60 dark:bg-white/5 backdrop-blur",
            spanCls,
            aspectCls,
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.45 }}
              onClick={() => onOpen(i)}
              className={cardClass}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

function Lightbox({ images, index, onClose, setIndex }: { images: ImageItem[]; index: number; onClose: () => void; setIndex: React.Dispatch<React.SetStateAction<number | null>> }) {
  const prev = useCallback(() => setIndex((i: number | null) => (i !== null ? (i - 1 + images.length) % images.length : 0)), [images.length, setIndex]);
  const next = useCallback(() => setIndex((i: number | null) => (i !== null ? (i + 1) % images.length : 0)), [images.length, setIndex]);

  useKey("Escape", onClose);
  useKey("ArrowLeft", prev);
  useKey("ArrowRight", next);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const img = images[index];

  const download = () => {
    const a = document.createElement("a");
    a.href = img.src;
    a.download = (img.alt || `image-${index + 1}`) + ".jpg";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/95 flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <button onClick={onClose} className="text-white/90 text-sm px-4 py-2 rounded-full bg-rose-600/80 hover:bg-rose-600 shadow">
            Đóng
          </button>
          <div className="text-white/70 text-xs">{index + 1} / {images.length}</div>
          <div className="flex gap-2">
            <button onClick={download} className="text-white/90 text-sm px-4 py-2 rounded-full bg-amber-500/80 hover:bg-amber-500 shadow">
              Tải
            </button>
          </div>
        </div>

        <div className="relative flex-1 flex items-center justify-center px-4 pb-6">
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 px-4 py-3 rounded-full bg-white/20 text-white hover:bg-white/30 shadow-lg">◀</button>

          <motion.img
            key={img.src}
            src={img.src}
            alt={img.alt}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="max-h-[80vh] max-w-[90vw] object-contain select-none rounded-2xl shadow-2xl ring-4 ring-pink-400/70"
          />

          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 px-4 py-3 rounded-full bg-white/20 text-white hover:bg-white/30 shadow-lg">▶</button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const shareSite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "For You", text: "Tặng em một gallery lung linh 💝", url: window.location.href });
      } catch (e) {
        console.error("Error sharing:", e);
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Đã copy link! ✨");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 text-gray-800 dark:text-gray-100 overflow-x-hidden">
      <Header onShare={shareSite} />
      <Hero />
      <Grid images={IMAGES} onOpen={(i) => setOpenIndex(i)} />

      <footer className="pb-10 text-center text-sm text-gray-500 dark:text-gray-400">
        Made by Rio ❤ – {new Date().getFullYear()}
      </footer>

      {openIndex !== null && (
        <Lightbox
          images={IMAGES}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          setIndex={setOpenIndex}
        />
      )}
    </div>
  );
}
