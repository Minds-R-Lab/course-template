# Course Template System

A complete, production-ready HTML template system for building mathematics and engineering course websites. Based on the design patterns from the DE (Differential Equations) course.

## Files Included

### Core Files (Shared)
- **`course-config.js`** — Central configuration file for all course-wide settings (titles, instructor info, chapters, exam configuration, footer)
- **`course.js`** — Shared JavaScript utilities (KaTeX initialization, collapsible toggles, math evaluation, ODE solvers, shuffle algorithm)
- **`styles.css`** — Unified stylesheet with CSS variables for theming, content boxes, collapsibles, tables, visualizations, and responsive design

### Template Pages (Customize and Use)

#### 1. **`chapter-template.html`** — Full Chapter Page Template
A complete chapter page with all sections instructors typically need:

**Sections included:**
- **Fixed Navigation** — Logo, chapter links, section anchors (customizable from config)
- **#intro** — Learning objectives (checklist style), definition box, key concepts
- **#theory** — Mathematical theory, theorems with boxes, warnings, tips
- **#method** — Step-by-step solution procedure (numbered list with circle badges)
- **#examples** — Collapsible worked examples with toggle solutions
- **#visualizer** — Plotly.js chart placeholder with sample parabola implementation
- **#practice** — Practice problems with collapsible solutions and reveal buttons
- **Footer** — Reads from COURSE.footer configuration

**Features:**
- Uses content box classes: `.definition-box`, `.theorem-box`, `.example-box`, `.warning-box`, `.tip-box`
- Collapsible sections with `.collapsible` / `.collapsible-toggle` / `.collapsible-content`
- KaTeX math rendering with `$...$` (inline) and `$$...$$` (display) delimiters
- Sample Plotly chart that can be customized
- Extensive `<!-- CUSTOMIZE: -->` comments marking all editable sections
- Responsive design with CSS Grid and media queries

**How to use:**
1. Copy `chapter-template.html` to `ch1-topic.html` (or desired filename)
2. Edit the CUSTOMIZE comments to add your content
3. Replace placeholder math expressions with your actual formulas
4. Modify the Plotly chart configuration for your visualization
5. Update nav links to point to actual chapter files

---

#### 2. **`exam-generator.html`** — Practice Exam Generator
A fully functional exam generation system that creates randomized 5-question exams from a problem pool.

**Features:**
- **Chapter Selection** — Dynamic grid built from `COURSE.examChapters` configuration
- **Exam Generation** — Shuffles and selects 5 random problems from selected chapters
- **Question Types:**
  - Multiple Choice (A/B/C/D) with answer checking and immediate feedback
  - Free Response with reveal button for solution
- **Interactive UI:**
  - Select/deselect chapters with visual feedback
  - Check MC answers with color feedback (green for correct, red for incorrect)
  - Reveal solutions and explanations on demand
  - Reveal All button to show all solutions at once
  - Score summary display
- **Print Styles** — Optimized print stylesheet hides interactive elements
- **Sample Problems Array** — ~10 example problems showing format for MC and free-response questions

**PROBLEMS Array Format:**
```javascript
{
  type: "mc",              // or "free"
  chapter: "ch1",
  statement: "Problem text with $x + y$ math",
  choices: ["Option A", "Option B", "Option C", "Option D"],  // MC only
  correct: "A",            // MC only
  explanation: "Why A is correct",
  solution: "Step-by-step solution"  // free only
}
```

**How to use:**
1. Edit `course-config.js` to set `examChapters` array with chapter info
2. Expand the PROBLEMS array with your own questions
3. Test exam generation by selecting chapters
4. Customize styles by editing CSS variables in `:root`

**Navigation reads from:**
- `COURSE.examChapters` for dynamic chapter cards
- `COURSE.brandName` for logo

---

#### 3. **`videos.html`** — Video Lectures Page
A professional video gallery with coming-soon placeholders.

**Sections:**
- **Hero section** with gradient background
- **Sample video cards** with:
  - HTML5 `<video>` player with controls
  - Video tags (intro, chapter, new)
  - Title, description, metadata (duration, topic)
- **Coming Soon grid** — Placeholder cards with dashed borders and badge
- **Footer** from COURSE config

**Features:**
- Responsive video player (maintains aspect ratio)
- Tag-based filtering options (could be enhanced with JavaScript)
- Hover effects on video cards
- Fully customizable video placeholders

**How to use:**
1. Replace `src="videos/intro.mp4"` with actual video file paths
2. Update video titles, descriptions, and metadata
3. Customize coming-soon placeholders
4. Add more video cards by copying the template structure
5. Optionally add filtering JavaScript if desired

---

#### 4. **`why-study.html`** — Motivational "Why Study" Page
A comprehensive page explaining the importance and real-world relevance of the course.

**Sections included:**
- **Hero section** with gradient background
- **Opening motivation** — Big picture overview
- **Core concepts** — Definition boxes for key concepts
- **Real-world applications** — Card grid (4 examples) with icons, equations, takeaways
- **Interactive visualization** — Plotly.js chart showing practical example
- **Historical development** — Timeline with key milestones
- **How this course fits in** — Comparison grid showing prerequisites and follow-up courses
- **Learning outcomes** — Definition box with bulleted achievements
- **Closing encouragement** — Motivational message with tip box
- **Footer** from COURSE config

**Features:**
- Quote boxes with attribution styling
- Timeline component with custom CSS
- Comparison cards in 2-column grid (responsive to 1-column on mobile)
- Example application cards with icons, equations, and key insights
- Extensive CUSTOMIZE comments for all content

**How to use:**
1. Replace all `<!-- CUSTOMIZE: ... -->` comments with your content
2. Update the 4 application example cards with real examples from your field
3. Modify the timeline to reflect the actual historical development
4. Customize the comparison grid to show your course's prerequisites and sequencing
5. Update learning outcomes to match your course objectives

---

## Configuration File: `course-config.js`

All pages read customization from this single file. Edit once, changes apply everywhere.

**Key settings:**
```javascript
COURSE = {
  code: "MATH 201",
  title: "Course Title",
  instructor: { name: "Dr. Name", ... },
  stats: [ { num: "5", label: "Chapters" }, ... ],
  theme: { primary: "#2563eb", ... },
  chapterColors: [ ... ],
  chapters: [ { id: "ch1", title: "...", topics: [...] }, ... ],
  examChapters: [ { ch: 1, badge: "Ch 1", ... }, ... ],
  navLinks: [ ... ],
  footer: { courseName: "...", institution: "..." },
  whyStudy: { title: "...", subtitle: "..." }
}
```

**Recommended customizations:**
1. Update `instructor`, `title`, `code`, `department`
2. Define `examChapters` array for exam generator
3. Set `theme` colors to match your brand
4. Update `footer` information
5. Add your chapters to `chapters` array

---

## Shared Assets

### `styles.css` — Design System
Comprehensive stylesheet with:
- **CSS Variables** — Primary, accent, success, warning, danger colors + light variants
- **Typography** — Headings, paragraphs, lists with consistent sizing
- **Content Boxes** — 5 box types with left-border + background:
  - `.definition-box` (blue)
  - `.theorem-box` (purple)
  - `.example-box` (light blue)
  - `.warning-box` (orange)
  - `.tip-box` (green)
- **Collapsible Sections** — Toggle buttons, content, arrows with rotation animations
- **Visualizations** — Plot containers, controls, grid layouts
- **Tables** — Styled with striped rows, hover effects, rounded corners
- **Responsive Design** — Media queries for mobile, tablet, desktop
- **Navigation** — Fixed header with blur backdrop
- **Cards and Containers** — Shadows, borders, rounded corners, transitions

### `course.js` — JavaScript Utilities
Shared functions used across all pages:

**KaTeX Integration:**
- `initKaTeX(element)` — Render math in any element, called automatically on DOM load
- Supports `$...$` and `$$...$$` delimiters

**Collapsible Sections:**
- `toggleCollapsible(btn)` — Toggle `.active` class on button and next element
- Re-renders KaTeX when content reveals
- Rotates arrow icons automatically

**Math Evaluation:**
- `safeEval(expr, x, y)` — Safely evaluate math expressions with common functions
- Supports: sin, cos, tan, exp, log, sqrt, abs, pi
- Safe via Function constructor with strict mode

**ODE Solvers:**
- `rk4(f, x0, y0, xf, h)` — Fourth-order Runge-Kutta ODE solver
- Returns `[xs, ys]` arrays of solution points
- Used by visualization pages for numerical plots

**Utilities:**
- `shuffle(arr)` — Fisher-Yates shuffle algorithm for randomizing exams

---

## Design Patterns Used

### 1. Content Organization
- **Semantic HTML5** with `<section>`, `<nav>`, `<main>`, `<footer>`
- **Scroll-margin-top** on sections for fixed nav (80px padding)
- **Max-width container** for consistent readability

### 2. Color & Visual Hierarchy
- CSS custom properties for theming
- Gradient buttons for primary actions
- Border-left accent on content boxes
- Numbered circles for step lists
- Icon rows for visual appeal

### 3. Interactive Elements
- **Smooth transitions** (all 0.3s ease)
- **Hover states** on cards, links, buttons
- **Active states** for selected items
- **Collapsible content** with rotating arrows
- **KaTeX math rendering** on reveal

### 4. Responsive Design
- **Mobile-first** CSS
- **Flexible grids** using CSS Grid / Flexbox
- **Media queries** at 768px and 600px breakpoints
- **Touch-friendly** button sizes (min 44px)

### 5. Accessibility
- **Semantic HTML** for screen readers
- **Color contrast** meets WCAG standards
- **Focus states** on interactive elements
- **Descriptive alt text** for images (where applicable)
- **Keyboard navigation** via Tab key

---

## Customization Workflow

### Step 1: Edit `course-config.js`
```javascript
const COURSE = {
  title: "Your Course Title",
  instructor: { name: "Your Name", ... },
  examChapters: [
    { ch: 1, badge: "Ch 1", color: "#059669", title: "First-Order ODEs", topics: "..." },
    // ... add more chapters
  ],
  chapters: [ ... ], // Define chapters and topics
  footer: { ... }    // Update footer info
}
```

### Step 2: Create Chapter Pages
1. Copy `chapter-template.html` → `ch1-intro.html`
2. Search for `<!-- CUSTOMIZE: -->` comments
3. Replace with your content:
   - Learning objectives
   - Definitions and theorems
   - Examples and solutions
   - Practice problems
4. Replace Plotly chart with your visualization

### Step 3: Populate Exam Generator
1. Edit `exam-generator.html`
2. Expand the `PROBLEMS` array:
   ```javascript
   const PROBLEMS = [
     { type: "mc", chapter: "ch1", statement: "...", choices: [...], correct: "A", explanation: "..." },
     { type: "free", chapter: "ch1", statement: "...", solution: "..." },
     // ... add 5+ problems per chapter
   ]
   ```

### Step 4: Add Videos
1. Edit `videos.html`
2. Replace video `src` attributes with your file paths
3. Update titles, descriptions, metadata
4. Customize coming-soon placeholders

### Step 5: Customize "Why Study" Page
1. Edit `why-study.html`
2. Replace all CUSTOMIZE comments with your content
3. Update application examples with real use cases
4. Modify learning outcomes to match your goals

### Step 6: Test & Deploy
- Open each HTML file in browser
- Verify KaTeX math renders correctly
- Test collapsible sections and reveal buttons
- Check responsive design on mobile (resize browser)
- Verify all navigation links work
- Test exam generator with different chapter selections

---

## Advanced Customization

### Change Color Theme
Edit `:root` CSS variables in `styles.css` or override in individual pages:
```css
:root {
  --primary: #2563eb;        /* Main blue */
  --accent: #7c3aed;         /* Purple */
  --success: #059669;        /* Green */
  --warning: #d97706;        /* Orange */
  --danger: #dc2626;         /* Red */
  /* ... plus -light variants */
}
```

### Add New Box Types
Add to `styles.css`:
```css
.custom-box {
  background: var(--custom-light);
  border-left: 5px solid var(--custom);
  padding: 1.5rem;
  border-radius: var(--radius);
  margin: 1.5rem 0;
}
```

### Extend Collapsible Functionality
Modify `course.js` `toggleCollapsible()` function to:
- Track open/closed state
- Animate height changes
- Add custom callbacks
- Support nested collapsibles

### Add More Exam Features
Enhance `exam-generator.html`:
- Score tracking and analytics
- Difficulty selection (Easy/Medium/Hard)
- Time limits with countdown
- Answer review mode
- Statistics on question performance
- Export results as PDF

### Create Custom Visualizations
Replace Plotly examples with:
- **Three.js** for 3D visualization
- **D3.js** for complex data visualization
- **Observable** for interactive notebooks
- **Canvas/WebGL** for custom graphics

---

## File Size Summary

| File | Size | Purpose |
|------|------|---------|
| `chapter-template.html` | 16 KB | Full chapter page template |
| `exam-generator.html` | 22 KB | Practice exam system |
| `videos.html` | 11 KB | Video lectures gallery |
| `why-study.html` | 18 KB | Motivational course overview |
| `styles.css` | 13 KB | Shared stylesheet |
| `course.js` | 4.6 KB | Shared utilities |
| `course-config.js` | 5.6 KB | Configuration file |
| **Total** | **~90 KB** | Complete system |

---

## Browser Support

- **Modern browsers** (Chrome, Firefox, Safari, Edge 2020+)
- **KaTeX** via CDN (no local setup needed)
- **Plotly.js** via CDN (no local setup needed)
- **CSS Grid & Flexbox** supported in all modern browsers
- **CSS custom properties (variables)** supported in all modern browsers
- **ES6 JavaScript** (arrow functions, let/const, template literals)

---

## Tips for Success

1. **Start with course-config.js** — This is your single source of truth
2. **Use CUSTOMIZE comments** as a checklist of what needs editing
3. **Copy-paste templates** rather than editing originals to preserve backups
4. **Test math rendering** after adding content with `$$\text{your equation}$$`
5. **Keep problem sets updated** in `exam-generator.html` as you teach
6. **Use browser DevTools** (F12) to debug CSS and JavaScript
7. **Preview on mobile** early and often (use browser's device emulation)
8. **Document your additions** with comments for future maintainability

---

## Need Help?

- **KaTeX syntax:** https://katex.org/docs/supported.html
- **Plotly.js:** https://plotly.com/javascript/
- **CSS Grid Guide:** https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- **Web Colors:** https://htmlcolorcodes.com/

---

**Last Updated:** March 31, 2026
**Based on:** DE Course (Mathematics for Engineering) design system
**Template Version:** 1.0
