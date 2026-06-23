import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function SiteBarLeft() {
  const socialLinks = [
    {
      link: "https://www.upwork.com/freelancers/~01fa679a9f86d81ec7?mp_source=share",
      altimgname: "Upwork",
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-orange stroke-2 hover:stroke-[--lightblue] transition-colors" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.5 5h-1A3.5 3.5 0 0 0 14 8.5v3.62A3.5 3.5 0 0 1 10.5 12h-1A3.5 3.5 0 0 1 6 8.5V5H2v3.5A7.5 7.5 0 0 0 9.5 16h1a7.5 7.5 0 0 0 7.5-7.5V5z" />
          <circle cx="17.5" cy="15.5" r="3.5" />
        </svg>
      )
    },
    {
      link: "https://github.com/preymium5-ctrl",
      altimgname: "GitHub",
      icon: () => <Github className="stroke-orange w-8 h-8 hover:stroke-[--lightblue] transition-colors" />
    },
    {
      link: "mailto:contact@rikusato.org",
      altimgname: "Mail",
      icon: () => <Mail className="stroke-orange w-8 h-8 hover:stroke-[--lightblue] transition-colors" />
    }
  ];

  return (
    <div className="absolute flex items-center flex-col justify-center top-0 left-0 ml-8 max-lg:hidden">
      <div className="flex items-center justify-center flex-col">
        <div className="w-[0.25rem] h-[40vh] bg-[--lightblue]" />
      </div>
      <div className="flex flex-col gap-4 mt-4">
        {socialLinks.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="block mb-2 hover:scale-110 transition-transform"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.altimgname}
          >
            {item.icon()}
          </a>
        ))}
      </div>
    </div>
  );
}
