# Task: Verify Local Resume Website

## Checklist
- [x] Open http://localhost:5173/ in a new browser tab.
- [x] Verify initial layout and components loaded.
- [x] Toggle language switcher (EN/JA) and check translations/layout behavior.
- [x] Scroll through all sections and check visual fidelity against rikusato.org.
  - Note: In "Skills" section, live has title "Skills" and subtitle "My TechStack and Skills". Local has "Technical Stack" and "Structured categories displaying languages, frameworks, and developer tools in my workflows."
  - Projects: Matches perfectly with cards, tags, links, and layout.
  - Marquee Ticker & Journey Header: Infinite ticker marquee works, matches live content, and Journey section starts identically.
  - Journey Timeline: Both show career milestones identically.
  - Sidebars: Local replica has Upwork/GitHub sidebars on left/right. Live page DOM doesn't show them at y=0 or y=9000.
  - Footer & ServiceStatus: Checking local page footer to see if it renders properly.
- [x] Document findings and any discrepancies.
  - Theme Toggle: Works correctly on local page.
  - Language Switcher (JA mode):
    - Nav links and main paragraph translate correctly.
    - DISCREPANCY: The "My Projects" button under the hero section disappears completely on the local page in Japanese mode (whereas on the live page it translates to "私のプロジェクト").
    - DISCREPANCY: Console errors about unrecognized `<oS />` component casing / React attribute warning.
    - DISCREPANCY: Local page scrolling content is not rendering correctly below Tech Stack section (stuck visually).


