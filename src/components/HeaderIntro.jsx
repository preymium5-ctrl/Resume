import React from 'react';
import { useLanguage, useActiveSection } from '../App';
import { HERO_DATA } from '../data/portfolioData';
import RadialGradient from './RadialGradient';

// Custom inline hand waving icon SVG
function WaveHandIcon({ className }) {
  return (
    <svg 
      viewBox="0 0 256 256" 
      fill="currentColor" 
      className={className}
      style={{ width: '1em', height: '1em', display: 'inline-block', verticalAlign: 'middle', marginLeft: '0.2em' }}
    >
      <path d="M220.2,100l-18-31.18a28,28,0,0,0-47.3-1.92L139.56,40.31a28,28,0,0,0-48.12-.63,28,28,0,0,0-43,34.78l3.34,5.79a28,28,0,0,0-22,41.92l38,65.82a87.46,87.46,0,0,0,53.43,41,88.56,88.56,0,0,0,22.92,3A88,88,0,0,0,220.2,100Zm-6.67,62.63A72,72,0,0,1,81.63,180l-38-65.82a12,12,0,0,1,20.79-12l22,38.1a8,8,0,1,0,13.85-8l-38-65.81a12,12,0,0,1,13.5-17.59,11.9,11.9,0,0,1,7.29,5.59l34,58.89a8,8,0,0,0,13.85-8l-26-45h0a12,12,0,0,1,20.78-12L160,107.78a48.08,48.08,0,0,0-11,61,8,8,0,0,0,13.86-8,32,32,0,0,1,11.71-43.71,8,8,0,0,0,2.93-10.93l-10-17.32a12,12,0,0,1,20.78-12l18,31.18A71.49,71.49,0,0,1,213.53,162.62ZM184.27,29.93a8,8,0,0,1,9.8-5.66c15.91,4.27,29,14.11,36.86,27.73a8,8,0,0,1-13.86,8c-5.72-9.92-15.36-17.12-27.14-20.27A8,8,0,0,1,184.27,29.93ZM80.91,237a8,8,0,0,1-11.24,1.33c-11-8.69-20.11-19.58-28.6-34.28a8,8,0,0,1,13.86-8c7.44,12.88,15.27,22.32,24.65,29.72A8,8,0,0,1,80.91,237Z" />
    </svg>
  );
}

// Mouse scroll wheel icon SVG
function MouseScrollIcon({ className }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 3zm4 8a4 4 0 0 1-8 0V5a4 4 0 1 1 8 0v6zM8 0a5 5 0 0 0-5 5v6a5 5 0 0 0 10 0V5a5 5 0 0 0-5-5z" />
    </svg>
  );
}

export default function HeaderIntro() {
  const { language } = useLanguage();
  const { setActiveSection, setTimeOfLastClick } = useActiveSection();

  return (
    <section className="hero flex flex-col justify-center gap-10 items-center h-full max-lg:h-full max-lg:gap-6 max-lg:px-6">
      <RadialGradient scale="scale-y-125" opacity="opacity-30" />
      <img
        src={HERO_DATA.profilepicture}
        alt="Rocky Jake Santos"
        className="w-1/6 drop-shadow-2xl rounded-full shadow-2xl avatar-img max-lg:w-1/2"
      />
      <h1>
        {language === 'JP' ? HERO_DATA.title.jp : HERO_DATA.title.en}
        <WaveHandIcon className="wave text-7xl inline-block text-[--orange]" />
      </h1>
      <h2>{HERO_DATA.subtitle}</h2>
      <p className="w-1/2 text-center max-lg:hidden">
        {language === 'JP' ? HERO_DATA.description.jp : HERO_DATA.description.en}
      </p>
      <div className="button-container flex items-center justify-center mr-8 gap-10 mb-12 max-lg:flex-col max-lg:items-center max-lg:mr-0 max-lg:gap-4 max-lg:mb-6">
        {HERO_DATA.buttons.map((btn, index) => (
          <a
            key={index}
            href={`#${btn.name.toLowerCase()}`}
            className={`text-white drop-shadow-2xl border-none py-4 px-8 rounded-lg text-[1.6rem] transition-all duration-200 flex flex-row gap-4 justify-center items-center cursor-pointer ${btn.color} shadow-xl hover:scale-100 hover:-translate-y-2 hover:drop-shadow-xl w-max`}
            onClick={() => {
              setActiveSection(btn.name);
              setTimeOfLastClick(Date.now());
              const element = document.getElementById(btn.name.toLowerCase());
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {language === 'JP' ? btn.label.jp : btn.label.en}
          </a>
        ))}
      </div>
      <div className="scroll-down-container animate-bounce flex gap-6">
        <MouseScrollIcon className="text-[2.6rem]" />
      </div>
    </section>
  );
}
