/* ============================================
   COURSE CONFIGURATION
   ============================================
   Edit this single file to customize your course.
   All pages read from this config automatically.
   ============================================ */

const COURSE = {

  // ── Course Identity ──
  code: "MATH 201",              // Course code shown in nav badge
  title: "Course Title Here",    // Main title (e.g., "Calculus II")
  subtitle: "A brief tagline describing the course scope and approach.",
  brandName: "Course Name",      // Short name for nav logo (e.g., "Calc 2")
  heroHighlight: "Course Title", // The word(s) with gradient highlight in hero

  // ── Instructor ──
  instructor: {
    name: "Dr. Mohamed Mabrok",
    initials: "MM",
    role: "Associate Professor",
    department: "Mathematics & Statistics, Qatar University",
    email: "m.a.mabrok@gmail.com",
    photo: "instructor.jpg",       // Place your photo in the root folder
  },

  // ── Hero Stats (shown in stats bar) ──
  stats: [
    { num: "5",   label: "Chapters" },
    { num: "25+", label: "Topics" },
    { num: "100+",label: "Problems" },
    { num: "Live", label: "Visualizations" },
  ],

  // ── Color Theme (CSS custom properties) ──
  // Defaults match DE course; change for a different course "feel"
  theme: {
    primary:      "#2563eb",
    primaryLight: "#dbeafe",
    primaryDark:  "#1e40af",
    accent:       "#7c3aed",
    accentLight:  "#ede9fe",
    success:      "#059669",
    successLight: "#d1fae5",
    warning:      "#d97706",
    warningLight: "#fef3c7",
    danger:       "#dc2626",
    dangerLight:  "#fee2e2",
  },

  // ── Chapter colors (for mind map and chapter cards) ──
  chapterColors: [
    { main: "#059669", light: "#d1fae5", gradient: ["#059669", "#10b981"] },  // Ch 1
    { main: "#2563eb", light: "#dbeafe", gradient: ["#2563eb", "#3b82f6"] },  // Ch 2
    { main: "#7c3aed", light: "#ede9fe", gradient: ["#7c3aed", "#8b5cf6"] },  // Ch 3
    { main: "#d97706", light: "#fef3c7", gradient: ["#d97706", "#f59e0b"] },  // Ch 4
    { main: "#dc2626", light: "#fee2e2", gradient: ["#dc2626", "#ef4444"] },  // Ch 5
  ],

  // ── Chapter Definitions ──
  // Each chapter: { id, title, shortTitle, description, tagline, topics[] }
  // Each topic:   { id, title, icon, description, mathPreview, file }
  chapters: [
    {
      id: "ch1",
      title: "Chapter Title",
      shortTitle: "Ch 1 Short Name",
      description: "Brief description of this chapter's content and goals.",
      tagline: "A catchy summary phrase",
      status: "available",  // "available" or "coming-soon"
      topics: [
        {
          id: "ch1-topic1",
          title: "1.1 — Topic Name",
          icon: "T",
          description: "One-line description of this topic.",
          mathPreview: "y' = f(x,y)",   // LaTeX for the topic card
          file: "ch1-topic1.html",
        },
        {
          id: "ch1-topic2",
          title: "1.2 — Another Topic",
          icon: "A",
          description: "Description of the second topic.",
          mathPreview: "\\int f(x)\\,dx",
          file: "ch1-topic2.html",
        },
        // Add more topics as needed...
      ],
    },
    {
      id: "ch2",
      title: "Second Chapter Title",
      shortTitle: "Ch 2 Short Name",
      description: "Brief description of this chapter.",
      tagline: "Summary phrase",
      status: "available",
      topics: [
        {
          id: "ch2-topic1",
          title: "2.1 — Topic Name",
          icon: "T",
          description: "Topic description.",
          mathPreview: "",
          file: "ch2-topic1.html",
        },
      ],
    },
    // Add chapters 3, 4, 5, etc. following the same pattern...
  ],

  // ── Mind Map Connections ──
  // Define how chapters relate to each other
  // type: "prerequisite" (solid) or "related" (dashed)
  connections: [
    { from: "ch1", to: "ch2", type: "prerequisite", label: "prerequisite" },
    // { from: "ch2", to: "ch3", type: "related", label: "transforms solve 2nd order" },
  ],

  // ── Exam Generator Chapters ──
  // Maps chapter numbers to display info for the exam generator
  examChapters: [
    { ch: 1, badge: "Ch 1", color: "#059669", title: "Chapter 1 Title", topics: "Topic A, Topic B, Topic C" },
    { ch: 2, badge: "Ch 2", color: "#2563eb", title: "Chapter 2 Title", topics: "Topic D, Topic E" },
    // Add more as needed...
  ],

  // ── Navigation Links ──
  // Shown in the top nav bar of the home page
  navLinks: [
    { label: "Home",           href: "index.html",          active: true },
    { label: "Exam Generator", href: "exam-generator.html", active: false },
    { label: "Videos",         href: "videos.html",         active: false },
  ],

  // ── Footer ──
  footer: {
    courseName: "Course Title",
    year: new Date().getFullYear(),
    instructor: "Dr. Mohamed Mabrok",
    department: "Mathematics & Statistics Department",
    institution: "Qatar University",
  },

  // ── Why Study Page ──
  whyStudy: {
    title: "Why Study This Subject?",
    subtitle: "A motivating introduction to the importance of this topic.",
    // Content is in why-study.html — this just configures the hero
  },

  // ── Videos Page ──
  videos: {
    title: "Video Lectures",
    subtitle: "Supplemental video content to enhance your understanding.",
  },

  // ── Applications Bar (bottom of mind map) ──
  applications: "Application 1  ·  Application 2  ·  Application 3  ·  Application 4  ·  Application 5",
};
