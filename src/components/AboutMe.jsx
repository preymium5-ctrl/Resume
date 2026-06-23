import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useLanguage } from '../App';
import { ABOUT_SECTIONS } from '../data/portfolioData';
import { ArrowUpRight, Compass, Trees, Rocket } from 'lucide-react';
import './AboutMe.css';

export default function AboutMe() {
  const { language } = useLanguage();
  const [inView, setInView] = useState(false);
  const inViewRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    if (inViewRef.current) {
      observer.observe(inViewRef.current);
    }

    return () => {
      if (inViewRef.current) {
        observer.unobserve(inViewRef.current);
      }
    };
  }, []);
  const [typingStarted, setTypingStarted] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showUpworkButton, setShowUpworkButton] = useState(false);

  const progressCircleRef = useRef(null);
  const progressContentRef = useRef(null);

  const onAutoplayTimeLeft = (s, time, progress) => {
    if (progressCircleRef.current) {
      progressCircleRef.current.style.setProperty('--progress', String(1 - progress));
    }
    if (progressContentRef.current) {
      progressContentRef.current.textContent = `${Math.ceil(time / 1000)}s`;
    }
  };

  const paragraphs = language === 'JP' ? ABOUT_SECTIONS.paragraphs_JP : ABOUT_SECTIONS.paragraphs_EN;
  const upworkText = "Are you interested in me? Please come to me on Upwork.";
  const typingDelay = 1200;
  const charSpeed = 80;

  useEffect(() => {
    if (inView) {
      setTypingStarted(false);
      setTypedText('');
      setShowUpworkButton(false);
      const timer = setTimeout(() => setTypingStarted(true), typingDelay);
      return () => clearTimeout(timer);
    }
    setTypingStarted(false);
    setTypedText('');
    setShowUpworkButton(false);
  }, [inView]);

  useEffect(() => {
    if (!typingStarted) return;
    let charIdx = 0;
    const interval = setInterval(() => {
      charIdx += 1;
      setTypedText(upworkText.slice(0, charIdx));
      if (charIdx >= upworkText.length) {
        clearInterval(interval);
        setShowUpworkButton(true);
      }
    }, charSpeed);
    return () => clearInterval(interval);
  }, [typingStarted]);

  return (
    <section 
      className="about-me about-scene relative -mt-24 pt-24" 
      id="about-me"
      style={{
        backgroundImage: `url(/image/Landscape.png)`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="about-overlay absolute inset-0 pointer-events-none" style={{
        backgroundColor: "rgba(0,0,0,0.55)",
        boxShadow: "inset 0 0 120px rgba(0,0,0,0.65), inset 0 -60px 140px rgba(0,0,0,0.6), inset 0 60px 140px rgba(0,0,0,0.6)"
      }} />



      <div className="about-layout relative z-10 about-xl-padding">
        {inView && (
          <button 
            aria-label={language === 'JP' ? '私について' : 'About me'} 
            className="about-avatar-button absolute z-20 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
            style={{
              backgroundColor: 'var(--darkblue)',
              border: '3px solid var(--orange)',
              padding: '3px'
            }}
          >
            <img 
              src="/image/Portrait.png" 
              alt="avatar" 
              className="w-full h-full rounded-full object-cover" 
            />
          </button>
        )}

        {typingStarted && (
          <div 
            className="about-upwork-bubble absolute z-20 rounded-xl shadow-2xl" 
            style={{
              backgroundColor: 'var(--darkblue)',
              border: '1.5px solid var(--lightblue)',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)'
            }}
            role="status" 
            aria-live="polite"
          >
            <p className="about-upwork-text leading-snug font-medium" style={{ color: '#ffffff' }}>
              {typedText}
            </p>
            {showUpworkButton && (
              <div className="about-upwork-actions flex justify-end">
                <a 
                  href="https://www.upwork.com/freelancers/~01fa679a9f86d81ec7?mp_source=share" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="about-upwork-link inline-flex items-center justify-center gap-2 rounded-md bg-[#6fda44] font-bold hover:brightness-110 transition"
                  style={{
                    color: '#000000'
                  }}
                  aria-label="Go to my Upwork profile"
                >
                  Upwork
                  <ArrowUpRight className="about-upwork-icon" style={{ color: '#000000' }} />
                </a>
              </div>
            )}
          </div>
        )}

        <div className="about-content relative z-2 flex flex-col">
          <div className="about-heading w-full select-none">
            <p className="about-kicker text-white font-bold">
              <span className="text-orange">&lt;</span>
              {language === 'JP' ? ABOUT_SECTIONS.title : ABOUT_SECTIONS.title_EN}
              <span className="text-orange">/&gt;</span>
            </p>
            <h3 className="about-title text-white font-black leading-tight">
              {language === 'JP' ? ABOUT_SECTIONS.description : ABOUT_SECTIONS.description_EN}
            </h3>
          </div>

          <Swiper
            spaceBetween={100}
            centeredSlides={true}
            autoplay={{ delay: 10000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            onAutoplayTimeLeft={onAutoplayTimeLeft}
            className="about-slider w-full relative z-2"
          >
            {paragraphs.map((item, index) => (
              <SwiperSlide 
                key={index}
                className="about-card bg-[--darkblue] text-[--white] flex flex-col justify-center items-start border-solid border-[--lightblue] hover:border-orange duration-500 transition-all text-left cursor-grab shadow-2xl shadow-black/40"
              >
                <div className="about-card-head flex flex-row justify-start items-center">
                  <div className="about-icon-wrap flex items-center justify-center">
                    {item.icon === 'compass' ? (
                      <Compass className="about-lucide-icon text-[--lightblue] stroke-[1.5]" />
                    ) : item.icon === 'trees' ? (
                      <Trees className="about-lucide-icon text-[--lightblue] stroke-[1.5]" />
                    ) : item.icon === 'rocket' ? (
                      <Rocket className="about-lucide-icon text-[--lightblue] stroke-[1.5]" />
                    ) : (
                      <img src={item.icon} alt={item.title} className="about-img-icon" />
                    )}
                  </div>
                  <div>
                    <h2 className="about-card-title">{item.title}</h2>
                  </div>
                </div>
                <div className="about-code-row flex flex-row">
                  <div className="about-code-tags flex flex-col items-center justify-between">
                    <p className="text-white">
                      <span className="text-orange">&lt;</span>
                      h3
                      <span className="text-orange">/&gt;</span>
                    </p>
                    <div className="about-code-line-wrap flex justify-between items-center">
                      <div />
                      <div className="about-code-line bg-[--lightblue]" />
                      <div />
                    </div>
                    <p className="text-white">
                      <span className="text-orange">&lt;</span>
                      h3
                      <span className="text-orange">/&gt;</span>
                    </p>
                  </div>
                  <div className="about-description">
                    <p className="about-description-text text-white">{item.description}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <div className="about-progress autoplay-progress absolute z-10 flex items-center justify-center font-bold text-orange" slot="container-end">
              <svg viewBox="0 0 48 48" ref={progressCircleRef}>
                <circle cx="24" cy="24" r="20" />
              </svg>
              <span ref={progressContentRef}></span>
            </div>
          </Swiper>
        </div>
      </div>

      <div ref={inViewRef} className="w-px h-px opacity-0" />
    </section>
  );
}
