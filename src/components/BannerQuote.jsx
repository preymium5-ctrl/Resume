import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../App';
import { QUOTES } from '../data/portfolioData';

const sentenceVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.015,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.1, ease: 'easeOut' },
  },
};

function AnimatedQuote({ text }) {
  // Split string into characters for letter-by-letter reveal
  return (
    <motion.span
      variants={sentenceVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px" }}
      style={{ display: 'inline-block' }}
    >
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          style={{ display: 'inline' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function BannerQuote({ style, quoteIndex, containerType }) {
  const { language } = useLanguage();
  const quote = QUOTES[quoteIndex];
  const text = language === 'JP' ? quote.jp : quote.en;

  if (style === 'withBG') {
    return (
      <section className="quote-banner relative overflow-x-clip z-[1]">
        <div 
          className="quote-outer-container bg-[--darkblue] h-[50vh] -rotate-3 flex justify-center items-center scale-110 max-lg:h-full min-[1921px]:px-96"
          style={{
            backgroundImage: `url(https://rikusato.org/assets/bannerbg-cef79174.webp)`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="quote-container rotate-3 flex items-center flex-col justify-center p-56 max-lg:p-20">
            <h2 className={`text-[--white] text-center text-8xl mb-20 mt-20 max-lg:text-[3rem] max-lg:mb-10 max-lg:leading-tight ${containerType}-container-title`}>
              <AnimatedQuote text={text} />
            </h2>
            <p className="text-[--grey]">{quote.author}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="quote-banner relative overflow-x-clip min-[1921px]:px-96">
      <div className="h-[50vh] -rotate-3 flex justify-center items-center scale-110">
        <div className="statement-container rotate-3 flex items-center flex-col justify-center p-56 max-lg:p-20 w-full">
          <h2 className={`text-[--black] text-center text-9xl mb-20 mt-20 max-lg:text-[3rem] max-lg:mb-10 max-lg:leading-tight ${containerType}-container-title`}>
            <AnimatedQuote text={text} />
          </h2>
        </div>
      </div>
    </section>
  );
}
