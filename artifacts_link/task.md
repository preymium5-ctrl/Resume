# Tasks — Replicating rikusato.org

- [x] Reconfigure Styling system with scraped stylesheet
- [x] Reconstruct translations and data source (`scraped_data.json`)
- [x] Create layout widgets (`oS.jsx` -> `OS.jsx`, `Dr.jsx`, `lS.jsx`)
- [x] Rebuild navigation & sidebar grids in `Hero.jsx`
- [x] Implement Mobile & Web project deck carousels in `Projects.jsx`
- [x] Implement grid of secondary projects in `RecentProjects.jsx`
- [x] Implement Upwork client feedback and essays in `ClientStories.jsx`
- [x] Implement Upwork message status widget & hobbies slider in `AboutMe.jsx`
- [x] Assemble routing page structure in `App.jsx`
- [x] Rename `oS.jsx` to `OS.jsx` to resolve React casing warnings and allow complete page rendering
- [x] Size waving hand icon inline in `HeaderIntro.jsx` to fix hero section content height overflow that hid the "My Projects" / "私のプロジェクト" button in Japanese mode
- [x] Validate production build compiles cleanly (`npm run build`)
- [x] Fix the rotating marquee ribbon blank space on the right side of the screen by looping spans in [lS.jsx](file:///e:/Resume/src/components/lS.jsx)
- [x] Fix duplicate hover tooltips on tech stack cards by renaming tooltip IDs to `tech-stack-tooltip` in [TechStack.jsx](file:///e:/Resume/src/components/TechStack.jsx)
- [x] Add AWS and Cloudflare mappings to `logoMap` in [TechStack.jsx](file:///e:/Resume/src/components/TechStack.jsx)
- [x] Fix duplicate hover tooltips in [Projects.jsx](file:///e:/Resume/src/components/Projects.jsx) by renaming data attributes/tooltips to `projects-tooltip`
- [x] Update swiper next/prev custom buttons in [Projects.jsx](file:///e:/Resume/src/components/Projects.jsx) to use tail-less chevrons `<` / `>` with blue circles and white arrows
- [x] Customize About Me section card descriptions and render dynamic Lucide icons (Compass, Trees, Rocket) in [AboutMe.jsx](file:///e:/Resume/src/components/AboutMe.jsx) and [portfolioData.js](file:///e:/Resume/src/data/portfolioData.js)
- [x] Optimize avatar button and bubble text colors inline to ensure high visibility and contrast in dark mode
- [x] Remove the `<About me/>` section headers from [AboutMe.jsx](file:///e:/Resume/src/components/AboutMe.jsx)
- [x] Fix Swiper button SVG chevrons to be fully visible by replacing uncompiled Tailwind JIT classes with standard SVG attributes (`fill="none" stroke="currentColor"`)
- [x] Fix top-bar navigation scroll highlight to update correctly on scroll by updating IntersectionObserver options and dependency bindings in [App.jsx](file:///e:/Resume/src/App.jsx) and refactoring navigation items in [Hero.jsx](file:///e:/Resume/src/components/Hero.jsx)
- [x] Replace REST API, Cloud, and WebRTC custom border boxes in [Projects.jsx](file:///e:/Resume/src/components/Projects.jsx) with clean vector SVG logos (Code brackets, Cloud, Video camera)
- [x] Compile build and verify changes in the browser
- [x] Restore the `<About me/>` and `A few code snippets about me` headers in `AboutMe.jsx` and align them with the card
- [x] Verify compilation and visual layout on local server

