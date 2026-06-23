# Task: Investigate Tech Stack Hover Tooltip
## Plan
1. [x] Navigate to http://localhost:5173/#skills
2. [x] Find a tech stack card (e.g., HTML5 or React) and get its DOM element / coordinates.
   - Found first card at (206, 408) (scaled coordinates).
3. [x] Move mouse to hover over the card.
4. [x] Wait for tooltip to appear.
5. [x] Capture a screenshot showing the hover state.
   - Captured and saved screenshot `first_skill_hover_state_1781949446069.png`.
6. [x] Get DOM tree during hover or analyze the tooltip structure.
   - Analyzed component structure by loading `TechStack.jsx` via the dev server.
7. [x] Report findings.

## Findings
- **Hover Container HTML:**
  ```html
  <div 
    class="skill-item cursor-pointer flex flex-col items-center justify-center gap-6 rounded-2xl p-8 border-solid border-[0.25rem] text-center bg-[--darkblue]" (or bg-[--icewhite])
    data-tooltip-id="my-tooltip" 
    data-tooltip-content="[Skill Title]"
  >
    <!-- Rendered Icon (SVG or img) -->
    <img src="..." alt="[Skill Title]-icon" class="h-[10rem]" />
    <h3 class="max-lg:text-[2rem] min-[1024px]:hidden">[Skill Title]</h3>
  </div>
  ```
- **Tooltip HTML:**
  ```html
  <div 
    id="my-tooltip" 
    class="react-tooltip" 
    style="font-size: 1.5rem; z-index: 10; background-color: var(--orange);"
  >
    [Skill Title]
  </div>
  ```
