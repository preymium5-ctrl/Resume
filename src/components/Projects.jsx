import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Autoplay, Pagination } from 'swiper/modules';
import { ToastContainer, toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';
import { useLanguage } from '../App';
import ParallaxText from './lS';
import { MOBILE_PROJECTS, WEB_PROJECTS } from '../data/portfolioData';

// Technology icon mapper
const getTechIconPath = (techName) => {
  const logoMap = {
    'React': 'react/react-original.svg',
    'JavaScript': 'javascript/javascript-original.svg',
    'CSS': 'css3/css3-original.svg',
    'Node.js': 'nodejs/nodejs-original.svg',
    'MongoDB': 'mongodb/mongodb-original.svg',
    'Python': 'python/python-original.svg',
    'PostgreSQL': 'postgresql/postgresql-original.svg',
    'AWS': 'amazonwebservices/amazonwebservices-original-wordmark.svg',
    'Cloudflare': 'cloudflare/cloudflare-original.svg',
    'Kotlin': 'kotlin/kotlin-original.svg',
    'Swift': 'swift/swift-original.svg',
    'Firebase': 'firebase/firebase-original.svg',
    'React Native': 'react/react-original.svg',
    'Git': 'git/git-original.svg',
    'HTML5': 'html5/html5-original.svg',
    'TypeScript': 'typescript/typescript-original.svg',
    'Tailwind CSS': 'tailwindcss/tailwindcss-original.svg',
    'Android Studio': 'android/android-original.svg',
    'Xcode': 'xcode/xcode-original.svg',
    'Go': 'go/go-original.svg',
    'Redis': 'redis/redis-original.svg',
    'Prometheus': 'prometheus/prometheus-original.svg',
    'Flutter': 'flutter/flutter-original.svg',
    'Java': 'java/java-original.svg',
    'Dart': 'dart/dart-original.svg',
    'GraphQL': 'graphql/graphql-plain.svg',
    'Mapbox': 'mapbox/mapbox-original.svg',
    'Vite': 'vitejs/vitejs-original.svg',
    'WebSocket': 'socketio/socketio-original.svg',
    'Next.js': 'nextjs/nextjs-original.svg',
    'Docker': 'docker/docker-original.svg',
    'Express': 'express/express-original.svg',
    'Stripe': 'stripe/stripe-original.svg'
  };
  return logoMap[techName] || null;
};

// Render tech icon or placeholder
function TechIcon({ name }) {
  const isSupabase = name === 'Supabase';
  const path = getTechIconPath(name);
  const isInvert = ['Next.js', 'Express', 'GitHub', 'Xcode', 'WebSocket'].includes(name);

  if (isSupabase) {
    return (
      <svg viewBox="0 0 24 24" className="w-[5rem] h-[5rem] text-[#3ecf8e] fill-current">
        <path d="M21.366 12.118a.6.6 0 0 0-.583-.49H14.15l2.673-8.016a.6.6 0 0 0-.964-.627l-10 10a.6.6 0 0 0 .424 1.025h6.633L10.244 22a.6.6 0 0 0 .964.627l10-10a.6.6 0 0 0 .158-.509z"/>
      </svg>
    );
  }

  if (name === 'REST Api' || name === 'REST API') {
    return (
      <svg viewBox="0 0 100 100" className="w-[5rem] h-[5rem] select-none">
        <g transform="translate(12, 12) scale(0.76)">
          <rect x="0" y="0" width="100" height="100" rx="18" fill="#E53E3E" />
          <text x="50" y="63" fill="#1a2238" fontSize="33" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" textAnchor="middle" letterSpacing="0.5">API</text>
        </g>
      </svg>
    );
  }

  if (name === 'Cloud' || name === 'Cloud Hosting') {
    return (
      <svg viewBox="0 0 100 100" className="w-[5rem] h-[5rem] select-none" fill="none" stroke="#1E88E5" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(12, 12) scale(0.76)">
          <path d="M 25 72 C 12 72, 8 58, 18 48 C 14 32, 35 18, 50 25 C 62 15, 82 25, 80 44 C 92 48, 92 68, 78 72 Z" />
          <path d="M 36 60 Q 48 35 62 48" />
        </g>
      </svg>
    );
  }

  if (name === 'LiveKit / WebRTC') {
    return (
      <svg viewBox="0 0 100 100" className="w-[5rem] h-[5rem] select-none">
        <defs>
          <mask id="livekit-mask">
            <rect x="0" y="0" width="100" height="100" fill="white" />
            <rect x="30" y="32" width="40" height="30" rx="8" ry="8" fill="black" />
            <polygon points="35,60 30,72 45,62" fill="black" />
          </mask>
        </defs>
        <g transform="translate(12, 12) scale(0.76)">
          <g mask="url(#livekit-mask)">
            <circle cx="50" cy="34" r="23" fill="#333333" />
            <circle cx="65.2" cy="45" r="23" fill="#333333" />
            <circle cx="59.4" cy="63" r="23" fill="#333333" />
            <circle cx="40.6" cy="63" r="23" fill="#333333" />
            <circle cx="34.8" cy="45" r="23" fill="#333333" />
            <circle cx="50" cy="50" r="20" fill="#333333" />
          </g>
        </g>
      </svg>
    );
  }

  if (name === 'OpenAI' || name === 'OpenAI Whisper') {
    return (
      <svg viewBox="0 0 24 24" className="w-[5rem] h-[5rem] select-none text-[#412991] fill-current">
        <g transform="translate(3, 3) scale(0.75)">
          <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
        </g>
      </svg>
    );
  }

  if (name === 'Stripe') {
    return (
      <svg viewBox="0 0 24 24" className="w-[5rem] h-[5rem] select-none text-[#635bff] fill-current">
        <path d="M13.962 2.083c-.878-.445-1.933-.65-3.003-.65-2.822 0-4.896 1.488-4.896 4.103 0 4.025 5.516 3.376 5.516 5.112 0 .548-.487.818-1.309.818-1.127 0-2.395-.494-3.32-.976l-.756 2.39c.895.467 2.11.8 3.535.8 2.923 0 5.197-1.397 5.197-4.148 0-4.225-5.523-3.486-5.523-5.183 0-.494.448-.779 1.18-.779.917 0 2.016.357 2.823.773l.79-2.32z"/>
      </svg>
    );
  }




  if (path) {
    return (
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`}
        alt={name}
        className={`h-[5rem] w-[5rem] object-contain ${isInvert ? 'logo-invert-dark' : ''}`}
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    );
  }

  return <span className="text-white text-[1.4rem]">{name}</span>;
}

// Button Component
function ProjectButton({ label, link, icon, buttoncolor, onClick }) {
  return (
    <a
      href={link || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="no-underline"
      onClick={onClick}
    >
      <button className={`text-white drop-shadow-2xl border-none py-4 px-8 rounded-lg text-[1.6rem] transition-all duration-200 flex flex-row gap-4 justify-center items-center cursor-pointer ${buttoncolor} shadow-xl hover:scale-100 hover:-translate-y-2 hover:drop-shadow-xl w-max max-lg:text-[1.5rem] max-lg:py-3 max-lg:px-6 max-lg:rounded-lg`}>
        {icon && <img src={icon} alt={`${label}-icon`} className="w-16 bg-transparent" />}
        {label}
      </button>
    </a>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const mobileSwiperRef = useRef(null);
  const webSwiperRef = useRef(null);

  const handleDemoClick = (e) => {
    // Popup toast alert
    const msg = language === 'JP' 
      ? "🦄 ライブデモはまもなく開きます。サーバーを起動しています..." 
      : "🦄 The live demo will open shortly. Starting servers...";
    toast.info(msg);
  };

  const renderProjectSlide = (c, u) => {
    return (
      <SwiperSlide key={u} className="quote-outer-container bg-[--darkblue] text-[--white] project-slide-card">
        <div className="project-slide-info">
          <h2 className="project-slide-title">{c.title}</h2>
          <p className="project-slide-desc">
            {language === 'JP' ? c.description : c.description_EN}
          </p>
          <div className="technologies">
            <h3 className="project-slide-tech-title">{language === 'JP' ? "技術" : "Technologies"}</h3>
            <div className="grid grid-cols-6 max-lg:grid-cols-4 gap-10 max-lg:gap-6 p-4">
              {c.technologies.map((tech, techIdx) => (
                <div 
                  key={techIdx} 
                  className="flex justify-center items-center" 
                  data-tooltip-id="projects-tooltip" 
                  data-tooltip-content={tech.name}
                >
                  <TechIcon name={tech.name} />
                </div>
              ))}
            </div>
          </div>
          {c.appstoreurl || c.playstoreurl ? (
            <div className="buttons flex flex-wrap gap-10 max-lg:gap-4">
              {c.appstoreurl && <ProjectButton label="App Store" link={c.appstoreurl} buttoncolor={c.colors.main} />}
              {c.playstoreurl && <ProjectButton label="Play Store" link={c.playstoreurl} buttoncolor={c.colors.main} />}
            </div>
          ) : null}
        </div>
        <div className="project-slide-right">
          <img
            src={c.image}
            alt={`${c.title}-project-mockup`}
            className={`project-mockup-img ${
              c.title.includes('Vtok') || c.title.includes('Vortex') ? 'aspect-4-3' : ''
            }`}
          />
        </div>
      </SwiperSlide>
    );
  };

  const renderMobileList = (c, u) => {
    // Fallback card view for mobile viewports where Swiper Cards effect is hidden
    return (
      <article key={u} className="bg-darkblue flex flex-col gap-10 w-[80%] h-full border-lightblue border-[0.4rem] p-8 rounded-xl mb-10 min-[1024px]:hidden max-lg:w-[95%] max-lg:p-4 max-lg:gap-6 mx-auto">
        <h2 className="project-slide-title text-white">{c.title}</h2>
        <img src={c.image} alt={c.title} className="h-[35vh] w-full object-cover object-top rounded-3xl" />
        {c.appstoreurl || c.playstoreurl ? (
          <div className="buttons flex gap-10 max-lg:flex-col">
            {c.appstoreurl && <ProjectButton label="App Store" link={c.appstoreurl} buttoncolor={c.colors.main} />}
            {c.playstoreurl && <ProjectButton label="Play Store" link={c.playstoreurl} buttoncolor={c.colors.main} />}
          </div>
        ) : null}
        <p className="project-slide-desc text-white max-lg:text-[1.6rem]">
          {language === 'JP' ? c.description : c.description_EN}
        </p>
        <div className="technologies">
          <h3 className="project-slide-tech-title text-white">{language === 'JP' ? "技術" : "Technologies"}</h3>
          <div className="grid grid-cols-3 gap-10 p-4">
            {c.technologies.map((tech, techIdx) => (
              <div key={techIdx} className="flex justify-center items-center" data-tooltip-id="projects-tooltip" data-tooltip-content={tech.name}>
                <TechIcon name={tech.name} />
              </div>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="skill-banner relative overflow-visible h-100% w-full flex flex-col gap-2" id="projects">
      <ToastContainer className="w-max text-3xl block p-3 max-lg:w-full max-lg:text-[1.4rem]" position="bottom-center" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
      
      <div 
        className="quote-outer-container bg-[--darkblue] -rotate-3 flex justify-center items-center scale-110 pt-32 pb-32 max-lg:pt-16 max-lg:pb-16 max-lg:rotate-0 max-lg:scale-100"
        style={{
          backgroundImage: `url(https://rikusato.org/assets/bannerbg-cef79174.webp)`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="title-container flex flex-col gap-6 mb-24 rotate-3 justify-between items-center max-lg:rotate-0 max-lg:w-full max-lg:px-4 max-lg:mb-10">
          <div style={{ textAlign: 'center' }}>
            <p className="text-[--white] mt-16 mb-6">
              <span className="text-[--orange]">&lt;</span>
              {language === 'JP' ? "プロジェクト" : "Projects"}
              <span className="text-[--orange]">/&gt;</span>
            </p>
            <h2 className="text-[--white] mb-16">{language === 'JP' ? "私のプロジェクト" : "My Projects"}</h2>
          </div>

          {/* Mobile Projects Header */}
          <h3 className="text-[--white] mb-6 text-center">{language === 'JP' ? "モバイル" : "Mobile"}</h3>

          {/* Mobile Swiper Deck */}
          <div className="projects-swiper-container min-[1921px]:px-96">
            <Swiper
              onSwiper={(swiper) => (mobileSwiperRef.current = swiper)}
              effect="cards"
              grabCursor={true}
              modules={[EffectCards, Autoplay, Pagination]}
              className="w-full"
              loop={false}
              autoplay={{ delay: 4000, disableOnInteraction: true, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
            >
              {MOBILE_PROJECTS.map(renderProjectSlide)}
            </Swiper>
            
            {/* Swiper Custom Navigation */}
            <button
              aria-label="Previous mobile project"
              onClick={() => {
                if (mobileSwiperRef.current) {
                  if (mobileSwiperRef.current.isBeginning) {
                    mobileSwiperRef.current.slideTo(mobileSwiperRef.current.slides.length - 1);
                  } else {
                    mobileSwiperRef.current.slidePrev();
                  }
                }
              }}
              className="absolute left-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange max-lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button
              aria-label="Next mobile project"
              onClick={() => {
                if (mobileSwiperRef.current) {
                  if (mobileSwiperRef.current.isEnd) {
                    mobileSwiperRef.current.slideTo(0);
                  } else {
                    mobileSwiperRef.current.slideNext();
                  }
                }
              }}
              className="absolute right-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange max-lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          {/* Web Projects Header */}
          <h3 className="text-[--white] mt-16 mb-6 text-center">{language === 'JP' ? "ウェブ" : "Web"}</h3>

          {/* Web Swiper Deck */}
          <div className="projects-swiper-container min-[1921px]:px-96">
            <Swiper
              onSwiper={(swiper) => (webSwiperRef.current = swiper)}
              effect="cards"
              grabCursor={true}
              modules={[EffectCards, Autoplay, Pagination]}
              className="w-full"
              loop={false}
              autoplay={{ delay: 4000, disableOnInteraction: true, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
            >
              {WEB_PROJECTS.map(renderProjectSlide)}
            </Swiper>
            
            {/* Swiper Custom Navigation */}
            <button
              aria-label="Previous web project"
              onClick={() => {
                if (webSwiperRef.current) {
                  if (webSwiperRef.current.isBeginning) {
                    webSwiperRef.current.slideTo(webSwiperRef.current.slides.length - 1);
                  } else {
                    webSwiperRef.current.slidePrev();
                  }
                }
              }}
              className="absolute left-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange max-lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button
              aria-label="Next web project"
              onClick={() => {
                if (webSwiperRef.current) {
                  if (webSwiperRef.current.isEnd) {
                    webSwiperRef.current.slideTo(0);
                  } else {
                    webSwiperRef.current.slideNext();
                  }
                }
              }}
              className="absolute right-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange max-lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

        </div>
      </div>
      <div className="bg-[--lightblue] h-[4.8vh] -rotate-3 flex justify-center items-center scale-110 relative z-[1] w-full min-[1921px]:h-[3.3vh]">
        <ParallaxText baseVelocity={-2}>
          <span>
            <span style={{ color: 'var(--orange)' }}>&lt;</span>
            {language === 'JP' ? "GitHubで他のプロジェクトを見る" : "More Projects on Github"}
            <span style={{ color: 'var(--orange)' }}>/&gt;</span>
          </span>
        </ParallaxText>
      </div>
      <Tooltip place="top" id="projects-tooltip" style={{ fontSize: "1.5rem", backgroundColor: "var(--orange)", zIndex: 1000 }} />
    </section>
  );
}
export { TechIcon, ProjectButton };
