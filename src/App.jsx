import React, { useState, useEffect, createContext, useContext, Suspense } from 'react';
import Hero from './components/Hero';
import HeaderIntro from './components/HeaderIntro';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import RecentProjects from './components/RecentProjects';
import ClientStories from './components/ClientStories';
import AboutMe from './components/AboutMe';
import ServiceStatus from './components/ServiceStatus';
import SideBarRight from './components/SideBarRight';
import SiteBarLeft from './components/SiteBarLeft';
import OS from './components/OS';
import Dr from './components/Dr';
import BannerQuote from './components/BannerQuote';
import RadialGradient from './components/RadialGradient';

// Contexts
export const LanguageContext = createContext(null);
export const ThemeContext = createContext(null);
export const ActiveSectionContext = createContext(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageContextProvider");
  return context;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeContextProvider");
  return context;
}

export function useActiveSection() {
  const context = useContext(ActiveSectionContext);
  if (!context) throw new Error("useActiveSection must be used within an ActiveSectionContextProvider");
  return context;
}

function App() {
  // Theme state
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    window.localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(nextTheme);
  };

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? 'dark' : 'light';
    const activeTheme = savedTheme || systemTheme;
    setTheme(activeTheme);
    document.documentElement.classList.add(activeTheme);
  }, []);

  // Language state
  const [language, setLanguage] = useState('EN');

  const toggleLanguage = () => {
    if (language === 'EN') {
      setLanguage('JP');
      window.localStorage.setItem('language', 'JP');
      document.documentElement.classList.add('JP');
    } else {
      setLanguage('EN');
      window.localStorage.setItem('language', 'EN');
      document.documentElement.classList.remove('JP');
    }
  };

  useEffect(() => {
    const savedLang = window.localStorage.getItem('language');
    if (savedLang) {
      setLanguage(savedLang);
      if (savedLang === 'JP') {
        document.documentElement.classList.add('JP');
      }
    } else if (window.matchMedia("(prefers-color-scheme: JP)").matches) {
      setLanguage('JP');
      document.documentElement.classList.add('JP');
    }
  }, []);

  // Active section state
  const [activeSection, setActiveSection] = useState('Home');
  const [timeOfLastClick, setTimeOfLastClick] = useState(0);

  useEffect(() => {
    const sectionIds = ['home', 'skills', 'projects', 'blog', 'about-me'];
    const idToNameMap = {
      'home': 'Home',
      'skills': 'Skills',
      'projects': 'Projects',
      'blog': 'Blog',
      'about-me': 'About me'
    };

    const handleScroll = () => {
      // Prevent updates if we clicked a navigation link recently to avoid double triggers during transit
      if (Date.now() - timeOfLastClick < 1000) return;

      let mostProminentSection = null;
      let maxVisibleHeight = 0;

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        // Calculate the visible height of the section in the viewport
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(window.innerHeight, rect.bottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        if (visibleHeight > maxVisibleHeight) {
          maxVisibleHeight = visibleHeight;
          mostProminentSection = id;
        }
      });

      if (mostProminentSection) {
        const name = idToNameMap[mostProminentSection];
        if (name) {
          setActiveSection(name);
        }
      }
    };

    // Run once on load/render to set the correct active section
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [timeOfLastClick]);


  // Sticky navbar wrapper component
  const LayoutWrapper = ({ children }) => {
    return (
      <div className="z-10">
        <Hero />
        {children}
      </div>
    );
  };

  // Floating Theme Switcher Button bottom right
  const ThemeSwitcherButton = () => {
    const isDark = theme === 'dark';
    
    // Custom inline SVGs for Sun and Moon to match live site exactly
    const SunIcon = () => (
      <svg fill="currentColor" viewBox="0 0 16 16" className="w-6 h-6 text-[--orange]">
        <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z" />
      </svg>
    );

    const MoonIcon = () => (
      <svg fill="currentColor" viewBox="0 0 16 16" className="w-6 h-6 text-[--orange]">
        <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278zM4.858 1.311A7.269 7.269 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.316 7.316 0 0 0 5.205-2.162c-.337.042-.68.063-1.029.063-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286z" />
      </svg>
    );

    return (
      <div className="fixed right-10 bottom-5 z-50 max-lg:bottom-28 max-lg:right-4">
        <button
          className={`shortcut-btn w-[4rem] h-[4rem] bg-opacity-80 backdrop-blur-[0.5rem] border border-white border-opacity-40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 ${isDark ? "bg-[--darkblue]" : "bg-white"}`}
          onClick={toggleTheme}
          aria-label="Switch Dark and Light"
        >
          {isDark ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>
    );
  };

  const Footer = () => (
    <footer className="bg-darkblue flex justify-around items-center gap-10 p-10 max-lg:flex-col max-lg:pb-48 max-lg:gap-6 max-lg:p-6 relative z-[1]">
      <div className="flex gap-10 max-lg:gap-4">
        <span className="text-white text-4xl font-bold max-lg:text-[2rem] max-lg:text-center max-lg:leading-snug">
          Let's build together awesome projects !!!
        </span>
      </div>
      <div>
        <Suspense fallback={<div>Loading...</div>}>
          <ServiceStatus />
        </Suspense>
      </div>
    </footer>
  );

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <ActiveSectionContext.Provider value={{ activeSection, setActiveSection, timeOfLastClick, setTimeOfLastClick }}>
          <LayoutWrapper>
            <ThemeSwitcherButton />
            
            <header className="h-screen" id="home">
              <OS position="left" color="orange" height={10} smoothness={true} />
              <Suspense fallback={<div>Loading...</div>}>
                <SiteBarLeft />
                <HeaderIntro />
                <SideBarRight />
              </Suspense>
            </header>

            <main className="relative overflow-x-clip">
              <Suspense fallback={<div>Loading...</div>}>
                <BannerQuote style="withBG" quoteIndex={0} containerType="quote" />
                <Dr thickness="0.25rem" direction="outer-right-to-inner-left" color="lightblue" height="small" dividerStyle="solid" />
                
                <TechStack />
                <Dr thickness="0.25rem" direction="inner-right-to-middle" color="lightblue" height="middle" dividerStyle="solid" />
                
                <BannerQuote style="noBG" quoteIndex={1} containerType="statement" />
                <Dr thickness="0.25rem" direction="middle" color="lightblue" height="extraLarge" dividerStyle="solid" />
                
                <Projects />
                <Dr thickness="0.25rem" direction="middle" color="lightblue" height="small" dividerStyle="solid" />
                
                <RecentProjects />
                <Dr thickness="0.25rem" direction="middle-to-inner-right" color="lightblue" height="middle" dividerStyle="solid" />
                
                <ClientStories />
                
                <div className="relative -mt-10">
                  <RadialGradient opacity="opacity-30" scale="scale-y-100" position="-top-24" />
                  <Dr thickness="0.25rem" direction="middle-to-inner-right" color="lightblue" height="middle" dividerStyle="solid" />
                  <AboutMe />
                </div>
              </Suspense>
            </main>

            <Footer />
          </LayoutWrapper>
        </ActiveSectionContext.Provider>
      </ThemeContext.Provider>
    </LanguageContext.Provider>
  );
}

export default App;
