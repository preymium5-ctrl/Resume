import React, { useState, useEffect } from 'react';
import { Home, Cpu, FolderGit2, MessageSquareText, User } from 'lucide-react';
import { useTheme, useLanguage, useActiveSection } from '../App';

const NAVIGATION_ITEMS = [
  { jp: "ホーム", en: "Home", hash: "#home", icon: Home },
  { jp: "スキル", en: "Skills", hash: "#skills", icon: Cpu },
  { jp: "プロジェクト", en: "Projects", hash: "#projects", icon: FolderGit2 },
  { jp: "ブログ", en: "Blog", hash: "#blog", icon: MessageSquareText },
  { jp: "私について", en: "About me", hash: "#about-me", icon: User }
];

export default function Hero() {
  const { theme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSection();
  
  const [isSticky, setIsSticky] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight * 0.1;
      setIsSticky(scrollY >= threshold);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setIsMobile(true);
        setIsSticky(false);
      } else {
        setIsMobile(false);
        setIsSticky(window.scrollY >= window.innerHeight * 0.1);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const NavLink = ({ link, linkEn, children }) => {
    const [isHovered, setIsHovered] = useState(false);
    const isActive = isHovered || linkEn === activeSection;

    const activeClass = isActive 
      ? "transition-all duration-200 relative" 
      : "opacity-20 transition-all duration-700";

    return (
      <a
        href={link}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative ${activeClass}`}
        aria-current="page"
      >
        <span>
          {isActive && <span className="text-[--orange] absolute -left-5 top-0 max-lg:hidden">&lt;</span>}
          {children}
          {isActive && <span className="text-[--orange] absolute top-0 -right-10 max-lg:hidden">/&gt;</span>}
        </span>
      </a>
    );
  };

  const LanguageSwitcher = () => (
    <div className="language-switch-container">
      <input 
        className="tgl tgl-style" 
        id="toggle-language" 
        type="checkbox" 
        onChange={toggleLanguage} 
        checked={language === "EN"} 
      />
      <label 
        className="tgl-btn" 
        htmlFor="toggle-language" 
        data-tg-off="JP" 
        data-tg-on="EN"
      />
    </div>
  );

  return (
    <>
      {!isMobile && (
        <nav className={`floating-header max-lg:hidden flex-row flex justify-center items-center gap-14 xl:gap-20 font-semibold p-5 w-max transition-all ease-in-out duration-300 ${isSticky ? `px-16 py-5 rounded-full border border-white border-opacity-40 bg-opacity-70 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${theme === "dark" ? "bg-darkblue" : "bg-white"}` : "bg-transparent border-transparent"}`}>
          {NAVIGATION_ITEMS.map((item, idx) => (
            <NavLink key={idx} link={item.hash} linkEn={item.en}>
              <div onClick={() => {
                setActiveSection(item.en);
                setTimeOfLastClick(Date.now());
              }}>
                {language === 'JP' ? item.jp : item.en}
              </div>
            </NavLink>
          ))}
          <LanguageSwitcher />
        </nav>
      )}

      {isMobile && (
        <nav className={`max-lg:flex w-[100vw] flex-row justify-between fixed bottom-0 left-0 z-50 bg-darkblue p-5 text-center items-center transition-all ease-in-out duration-100 rounded-t-3xl bg-opacity-100 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${theme === "dark" ? "bg-darkblue" : "bg-white"}`}>
          {NAVIGATION_ITEMS.map((item, idx) => (
            <NavLink key={idx} link={item.hash} linkEn={item.en}>
              {item.en === activeSection ? (
                <div className="text-[3.2rem] flex flex-col items-center">
                  <item.icon />
                </div>
              ) : (
                <div 
                  className="text-[2rem] flex flex-col items-center" 
                  onClick={() => {
                    setActiveSection(item.en);
                    setTimeOfLastClick(Date.now());
                    if (item.en === 'Home') {
                      document.body.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <item.icon />
                </div>
              )}
            </NavLink>
          ))}
          <LanguageSwitcher />
        </nav>
      )}
    </>
  );
}
