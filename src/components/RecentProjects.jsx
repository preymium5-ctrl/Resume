import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useLanguage } from '../App';
import { LATEST_WORK } from '../data/portfolioData';
import { TechIcon } from './Projects';

export default function RecentProjects() {
  const { language } = useLanguage();
  const swipersRef = useRef([]);

  const renderTechTag = (tech, idx) => {
    const isSupabase = tech.name === 'Supabase';
    const styleColor = tech.name === 'GraphQL' ? '#e10098' : null;

    return (
      <div 
        key={idx} 
        className="border-lightblue border-[0.25rem] rounded-xl p-4 flex flex-col items-center justify-center gap-2 bg-[rgba(255,255,255,0.03)]"
      >
        <TechIcon name={tech.name} />
        <span className="text-[1.2rem]">{tech.name}</span>
      </div>
    );
  };

  return (
    <section className="skill-banner relative overflow-visible w-full flex flex-col gap-2" id="recent-projects">
      <div 
        className="quote-outer-container bg-[--darkblue] -rotate-3 flex justify-center items-center pt-24 pb-24 max-lg:pt-16 max-lg:pb-16 max-lg:rotate-0 max-lg:scale-100"
        style={{
          backgroundImage: `url(https://rikusato.org/assets/bannerbg-cef79174.webp)`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="title-container flex flex-col gap-6 mb-12 rotate-3 justify-between items-center max-lg:rotate-0 max-lg:w-full max-lg:px-4">
          <div style={{ textAlign: 'center' }}>
            <p className="text-[--white] mt-4 mb-4">
              <span className="text-[--orange]">&lt;</span>
              {language === 'JP' ? "最近のプロジェクト" : "Recent Projects"}
              <span className="text-[--orange]">/&gt;</span>
            </p>
            <h2 className="text-[--white] mb-8">{language === 'JP' ? "最新の作品" : "Latest Work"}</h2>
          </div>

          <div className="w-[80vw] grid grid-cols-1 gap-12 lg:grid-cols-2 max-lg:w-full max-lg:gap-8">
            {LATEST_WORK.map((proj, idx) => (
              <article key={idx} className="relative bg-darkblue border-lightblue border-[0.4rem] rounded-2xl p-10 text-[--white] flex flex-col gap-8 shadow-2xl max-lg:p-5 max-lg:gap-5">
                <div className="flex flex-col gap-4">
                  <h3 className="text-[--white] text-[2.2rem] font-bold">{proj.title}</h3>
                  <p className="project-slide-desc text-white opacity-90">
                    {language === 'JP' ? proj.description : proj.description_EN}
                  </p>
                </div>

                {/* Nested Photo Swiper Showcase */}
                <div className="relative w-full h-[28rem] lg:h-[34rem] overflow-hidden rounded-xl">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    pagination={{ clickable: true }}
                    className="w-full h-full"
                    onSwiper={(swiper) => (swipersRef.current[idx] = swiper)}
                  >
                    {proj.photos.map((photo, photoIdx) => (
                      <SwiperSlide key={photoIdx} className="w-full h-full bg-[#0a0f1d]/40 flex items-center justify-center p-2">
                        <img 
                          src={photo} 
                          alt={`${proj.title}-photo-${photoIdx + 1}`} 
                          className="max-w-full max-h-full object-contain" 
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* Photos swiper manual overlays navigation */}
                  <button
                    aria-label="Previous image"
                    onClick={() => swipersRef.current[idx]?.slidePrev()}
                    className="absolute left-[2rem] top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-transparent text-lightblue flex items-center justify-center cursor-pointer border-2 border-lightblue hover:text-orange hover:border-orange transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                  </button>
                  <button
                    aria-label="Next image"
                    onClick={() => swipersRef.current[idx]?.slideNext()}
                    className="absolute right-[2rem] top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-transparent text-lightblue flex items-center justify-center cursor-pointer border-2 border-lightblue hover:text-orange hover:border-orange transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>

                {/* Technologies used box grid */}
                <div>
                  <h4 className="mt-4 mb-2 text-[1.6rem] font-bold">{language === 'JP' ? "技術" : "Technologies"}</h4>
                  <div className="grid grid-cols-3 gap-4 md:grid-cols-4">
                    {proj.technologies.map(renderTechTag)}
                  </div>
                </div>

                {/* Optional Web deployment link */}
                {proj.category === 'web' && proj.deploymenturl && (
                  <div className="pt-2">
                    <a 
                      href={proj.deploymenturl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-[--white] no-underline"
                    >
                      <span className="text-[1.6rem] main-btn inline-block py-3 px-6 rounded-lg font-bold hover:scale-105 transition-transform">
                        Live Demo
                      </span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
