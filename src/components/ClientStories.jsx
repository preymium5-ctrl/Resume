import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage, useTheme } from '../App';
import { COLLABORATION_INTRO, COLLABORATION_ITEMS } from '../data/portfolioData';

const getEssayCategory = (textTheme, language) => {
  const categories = {
    stack: { jp: "技術の幅", en: "Across the stack" },
    communication: { jp: "コミュニケーション", en: "Client communication" },
    quality: { jp: "品質への意志", en: "Quality" },
    speed: { jp: "スピードと規律", en: "Speed & discipline" }
  };
  return language === 'JP' ? categories[textTheme].jp : categories[textTheme].en;
};

export default function ClientStories() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const [zoomedImage, setZoomedImage] = useState(null);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["0 1", "1.05 1"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  useEffect(() => {
    if (!zoomedImage) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setZoomedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomedImage]);

  const isDark = theme === 'dark';
  const sectionBg = isDark ? "bg-[--blackblue]" : "bg-[--icewhite]";
  const cardBg = isDark ? "bg-[--darkblue]/90" : "bg-[--white]";
  const textColor = isDark ? "text-[--white]" : "text-[--darkblue]";
  const descColor = isDark ? "text-[--icewhite]/85" : "text-[--grey]";
  const borderColor = "border-[--lightblue]";

  const renderCard = (item) => {
    const isLarge = item.kind === "screenshot" && item.scale === "large";
    const langKey = language === 'JP' ? 'jp' : 'en';

    return (
      <article
        key={item.id}
        className={`${cardBg} rounded-2xl border-[0.35rem] ${borderColor} shadow-xl shadow-black/10 p-8 flex flex-col gap-6 max-lg:p-5 max-lg:gap-4 ${isLarge ? "lg:col-span-2" : ""}`}
      >
        {item.kind === "text" && item.textTheme && (
          <p className="text-[--orange] font-semibold text-[1.35rem] tracking-wide uppercase">
            ◆ {getEssayCategory(item.textTheme, language)}
          </p>
        )}

        <div className="flex flex-col gap-2">
          <h3 className={`${textColor} text-[2.6rem] leading-tight`}>
            {item.title[langKey]}
          </h3>
          {item.subtitle && (
            <p className={`${descColor} text-[1.65rem]`}>
              {item.subtitle[langKey]}
            </p>
          )}
          {item.meta && (
            <p className={`${descColor} text-[1.45rem]`}>
              {item.meta[langKey]}
            </p>
          )}
        </div>

        {item.kind === "screenshot" && item.image && (
          <button
            type="button"
            onClick={() => setZoomedImage(item.image)}
            className="group block w-full overflow-hidden rounded-xl border-2 border-[--orange]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[--orange] cursor-zoom-in"
            aria-label={language === 'JP' ? "レビュー画像を拡大" : "Open review screenshot"}
          >
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="w-full max-h-[28rem] object-cover object-top transition opacity-95 group-hover:opacity-100 group-hover:scale-[1.02] duration-500"
            />
            <span className={`block text-center text-[1.35rem] pt-2 ${descColor}`}>
              {language === 'JP' ? "タップで拡大" : "Click to enlarge"}
            </span>
          </button>
        )}

        <p className={`${descColor} text-[1.55rem] leading-relaxed`}>
          {item.body[langKey]}
        </p>

        {item.clientQuote && (
          <blockquote className={`border-l-4 border-[--orange] pl-6 py-2 my-2 ${textColor} text-[1.5rem] leading-relaxed italic`}>
            “{item.clientQuote[langKey]}”
          </blockquote>
        )}

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[1.25rem] px-3 py-1 rounded-full border ${borderColor} ${isDark ? "bg-black/30" : "bg-[--icewhite]/60"} ${textColor}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    );
  };

  return (
    <>
      <section id="blog" className={`relative z-10 ${sectionBg} py-24 px-8 max-lg:py-16 max-lg:px-4`}>
        <div className="max-w-[120rem] mx-auto flex flex-col gap-14">
          <motion.div
            ref={containerRef}
            style={{ scale, opacity }}
            className="max-w-[85rem]"
          >
            <p className={`font-black mb-4 ${textColor}`}>
              <span className="text-[--orange]">&lt;</span>
              {language === 'JP' ? COLLABORATION_INTRO.heading.jp : COLLABORATION_INTRO.heading.en}
              <span className="text-[--orange]">/&gt;</span>
            </p>
            <h2 className={`${textColor} mb-6`}>
              {language === 'JP' ? COLLABORATION_INTRO.kicker.jp : COLLABORATION_INTRO.kicker.en}
            </h2>
            <p className={`${descColor} text-[1.75rem] leading-relaxed max-w-[68rem]`}>
              {language === 'JP' ? COLLABORATION_INTRO.intro.jp : COLLABORATION_INTRO.intro.en}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {COLLABORATION_ITEMS.map(renderCard)}
          </div>
        </div>
      </section>

      {zoomedImage && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={language === 'JP' ? "レビュー画像" : "Review image"}
          onClick={() => setZoomedImage(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-[--white] text-[2rem] font-bold hover:text-[--orange] z-[210]"
            onClick={() => setZoomedImage(null)}
            aria-label={language === 'JP' ? "閉じる" : "Close"}
          >
            ✕
          </button>
          <img
            src={zoomedImage}
            alt=""
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
