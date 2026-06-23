import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Tooltip } from 'react-tooltip';
import { useLanguage, useTheme } from '../App';
import { SKILLS_WEB, SKILLS_MOBILE } from '../data/portfolioData';
import RadialGradient from './RadialGradient';

// Map technology title to Devicon path
const getDeviconPath = (title) => {
  const logoMap = {
    'HTML5': 'html5/html5-original.svg',
    'CSS3': 'css3/css3-original.svg',
    'JavaScript': 'javascript/javascript-original.svg',
    'TypeScript': 'typescript/typescript-original.svg',
    'React': 'react/react-original.svg',
    'Next.js': 'nextjs/nextjs-original.svg',
    'Vite': 'vitejs/vitejs-original.svg',
    'Node.js': 'nodejs/nodejs-original.svg',
    'Express': 'express/express-original.svg',
    'MongoDB': 'mongodb/mongodb-original.svg',
    'MySQL': 'mysql/mysql-original.svg',
    'Tailwind CSS': 'tailwindcss/tailwindcss-original.svg',
    'Git': 'git/git-original.svg',
    'GitHub': 'github/github-original.svg',
    'Rust': 'rust/rust-original.svg',
    'Flutter': 'flutter/flutter-original.svg',
    'React Native': 'react/react-original.svg',
    'Firebase': 'firebase/firebase-original.svg',
    'Swift': 'swift/swift-original.svg',
    'Kotlin': 'kotlin/kotlin-original.svg',
    'GraphQL': 'graphql/graphql-plain.svg',
    'Android Studio': 'androidstudio/androidstudio-original.svg',
    'Xcode': 'xcode/xcode-original.svg',
    'AWS': 'amazonwebservices/amazonwebservices-original-wordmark.svg',
    'Cloudflare': 'cloudflare/cloudflare-original.svg'
  };
  return logoMap[title] || 'react/react-original.svg';
};

const SkillCategoryPanel = ({ skillsData, theme }) => {
  const getIconColor = (theme, skill) => 
    Array.isArray(skill.color) 
      ? (theme === 'dark' ? skill.color[1] : skill.color[0]) 
      : (typeof skill.color === 'string' ? skill.color : '#000000');

  const renderIcon = (theme, skill) => {
    if (skill.title === 'Supabase') {
      return (
        <svg 
          viewBox="0 0 24 24" 
          className="h-[10rem] w-[10rem]"
          style={{ 
            color: '#3ecf8e', 
            fill: 'currentColor'
          }}
        >
          <path d="M21.366 12.118a.6.6 0 0 0-.583-.49H14.15l2.673-8.016a.6.6 0 0 0-.964-.627l-10 10a.6.6 0 0 0 .424 1.025h6.633L10.244 22a.6.6 0 0 0 .964.627l10-10a.6.6 0 0 0 .158-.509z"/>
        </svg>
      );
    }

    const logoPath = getDeviconPath(skill.title);
    const isNextExpressGithubXcode = ['Next.js', 'Express', 'GitHub', 'Xcode'].includes(skill.title);
    
    return (
      <img 
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logoPath}`} 
        alt={`${skill.title}-icon`} 
        className="h-[10rem]"
        style={theme === 'dark' && isNextExpressGithubXcode ? { filter: 'invert(1)' } : {}}
      />
    );
  };

  return (
    <article className={`h-auto rounded-2xl p-16 pt-32 grid grid-cols-2 min-[1600px]:grid-cols-3 gap-10 relative z-10 max-lg:w-full max-lg:grid-cols-2 max-lg:p-8 max-lg:pt-32 ${theme === 'dark' ? 'bg-[--blackblue] dark-mode-shadow' : 'bg-[--icewhite] dark-shadow'}`}>
      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-t-xl">
        <p className="font-black text-4xl">
          <span className="text-[--orange]">&lt;</span>
          {skillsData[0].skillsTitle}
          <span className="text-[--orange]">/&gt;</span>
        </p>
      </div>
      {skillsData[0].skills.map((skill, idx) => (
        <div
          key={idx}
          className={`skill-item cursor-pointer flex flex-col items-center justify-center gap-6 rounded-2xl p-8 border-solid border-[0.25rem] text-center ${theme === 'dark' ? 'bg-[--darkblue]' : 'bg-[--icewhite]'}`}
          data-tooltip-id="tech-stack-tooltip"
          data-tooltip-content={skill.title}
          style={{ borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.animation = 'pulse 2s infinite';
            e.currentTarget.style.transform = 'scale(1)';
            document.documentElement.style.setProperty('--box-shadow-color', `${getIconColor(theme, skill)}40`);
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.animation = '';
            e.currentTarget.style.transform = '';
            document.documentElement.style.setProperty('--box-shadow-color', 'inherit');
          }}
        >
          {renderIcon(theme, skill)}
          <h3 className="max-lg:text-[2rem] min-[1024px]:hidden">{skill.title}</h3>
        </div>
      ))}
    </article>
  );
};

export default function TechStack() {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['0 1', '1.33 1']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <>
      <section className="relative tech-stack max-lg:p-16" id="skills">
        <RadialGradient scale="scale-y-[3]" opacity="opacity-30" position="top-[55rem]" />
        
        <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
          <motion.div ref={containerRef} style={{ scale, opacity }}>
            <p className="font-black mb-6">
              <span className="text-[--orange]">&lt;</span>
              Skills
              <span className="text-[--orange]">/&gt;</span>
            </p>
            <h2>{language === 'JP' ? '私のテックスタックとスキル' : 'My TechStack and Skills'}</h2>
          </motion.div>
        </div>

        <div className="flex gap-40 justify-center max-lg:flex-col max-lg:gap-10">
          <div className="w-1/3 max-lg:w-full">
            <SkillCategoryPanel skillsData={SKILLS_WEB} theme={theme} />
          </div>
          <div className="w-1/3 max-lg:w-full">
            <SkillCategoryPanel skillsData={SKILLS_MOBILE} theme={theme} />
          </div>
        </div>
      </section>
      
      <Tooltip 
        place="top" 
        id="tech-stack-tooltip" 
        style={{ fontSize: '1.5rem', zIndex: 10, backgroundColor: 'var(--orange)' }} 
      />
    </>
  );
}
