import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { hydrateRoot } from "react-dom/client";
import { ContactForm } from "./contact-form";
import { goToSection, startCounts, startReveals, turnPage } from "./motion";
import { structuredData } from "./structured-data";
import "./styles.css";
import "./compact-ui.css";
import "./motion.css";

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
const contactEmail = "hello@federicoorozco.co";
const cvRequest = `mailto:${contactEmail}?subject=CV%20request`;
const linkedIn = "https://www.linkedin.com/in/federicoorozco-eal/";
const profileLabel = "EAL Specialist · Learning Designer";
const summary = "I design practical tools, teacher learning, and family resources, many of them AI-powered, that help schools serve multilingual learners.";

// The full CV stays private (see AGENTS.md): this link only ever requests it by email.
function CvLink() {
  return <a className="text-link resume-link" href={cvRequest}>Full CV available on request <span aria-hidden="true">↗</span></a>;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const destinationRef = useRef<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) return;
    const scrollY = window.scrollY;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, .site-footer, .skip-link"));
    const previousInert = background.map((element) => element.inert);
    Object.assign(body.style, { position: "fixed", top: `-${scrollY}px`, width: "100%", overflow: "hidden" });
    background.forEach((element) => { element.inert = true; });
    headerRef.current?.querySelector<HTMLAnchorElement>(".mobile-nav a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
      } else if (event.key === "Tab") {
        const controls = Array.from(headerRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      Object.assign(body.style, previous);
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      window.scrollTo(0, scrollY);
      const returnFocus = window.matchMedia("(min-width: 768px)").matches
        ? headerRef.current?.querySelector<HTMLAnchorElement>(".main-nav a") : menuButtonRef.current;
      returnFocus?.focus({ preventScroll: true });
      const destination = destinationRef.current;
      destinationRef.current = null;
      if (destination) goToSection(destination);
    };
  }, [menuOpen]);

  const closeOnLink = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link || !menuOpen) return;
    if (link.getAttribute("href")?.startsWith("#") && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      destinationRef.current = link.hash;
      turnPage(link.hash, () => flushSync(() => setMenuOpen(false)));
      return;
    }
    setMenuOpen(false);
  };

  return <header ref={headerRef} className={`site-header container${menuOpen ? " is-menu-open" : ""}`} id="top" role={menuOpen ? "dialog" : undefined} aria-modal={menuOpen || undefined} aria-label={menuOpen ? "Navigation menu" : undefined} onClick={closeOnLink}>
    <a className="wordmark" href="#top">Federico Orozco<span>.</span></a>
    <nav className="main-nav" aria-label="Main navigation"><a href="#experience">Experience</a><a href="#work">Work</a><a href="#approach">Approach</a><a href="#resources">Resources</a><a href="#speaking">Speaking</a><a href="#about">About</a></nav>
    <a className="header-contact" href="#contact"><span className="contact-long">Start a conversation</span><span className="contact-short">Contact</span><span aria-hidden="true">↓</span></a>
    <button ref={menuButtonRef} type="button" className="mobile-menu-button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"} <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span></button>
    <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}><a href="#experience">Experience</a><a href="#work">Work</a><a href="#approach">Approach</a><a href="#resources">Resources</a><a href="#speaking">Speaking</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
  </header>;
}

// Work people can open today. Give each cover its real pixel size.
const shelf = [
  { title: "Scaffold", kind: "Lesson support tool, in beta", image: "media/scaffold-film-poster.jpg", size: [720, 1280], href: "https://scaffolded.app/" },
  { title: "LinguaFlow", kind: "Mentor text builder", image: "linguaflow-home.jpg", size: [1280, 824], href: "https://readlinguaflow.com/" },
  { title: "My Multilingual Family", kind: "Family guide in 7 languages", image: "family-guide-home.jpg", size: [1280, 824], href: "https://www.mymultilingualfamily.com/" },
  { title: "AI as an Additional Language", kind: "Illustrated book, 72 pages", image: "resources/ai-as-an-additional-language-cover.jpg", size: [935, 1313], href: "/ai-as-an-additional-language/" },
  { title: "AI-Supported EAL Planning Workflow", kind: "Six-step guide for teachers", image: "resources/ai-supported-eal-planning-workflow-diagram.png", size: [1160, 990], href: "/ai-eal-planning-workflow/" },
  { title: "My AI Planning Partner", kind: "README to copy into your AI", image: "resources/planning-readme-cover.jpg", size: [1040, 1300], href: "/readme_file/" },
  { title: "The Language Support Toolkit", kind: "Website for teachers", image: "language-support-toolkit-supports.jpg", size: [1252, 698], href: "https://www.languagesupporttoolkit.app/" },
  { title: "Word Bank Games", kind: "Handbook, 50 classroom games", image: "resources/word-bank-games-cover.jpg", size: [678, 960], href: asset("resources/word-bank-games.pdf") },
  { title: "More Than One Language", kind: "My career as a comic", image: "resources/more-than-one-language-cover.jpg", size: [300, 424], href: asset("resources/more-than-one-language.pdf") },
];

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-top">
      <h1 id="hero-title">I’m an EAL specialist who builds the tools I wish I’d had in my own classroom.</h1>
      <div className="hero-person">
        <img src={asset("federico-orozco-headshot.jpeg")} alt="" width="800" height="800" />
        <p><strong>Federico Orozco</strong>EAL Specialist · Learning Designer<br />16+ years in language education, in South Korea and China</p>
        <div className="hero-actions"><a className="button" href="#experience">View experience</a><a className="button button-quiet" href="#contact">Get in touch</a></div>
      </div>
    </div>
    <div className="shelf" role="region" aria-label="Things Federico has made" tabIndex={0}>
      <ul>{shelf.map((item) => <li key={item.title} style={{ "--ratio": item.size[0] / item.size[1] } as CSSProperties}>
        <a onFocus={(event) => event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })} href={item.href}><img className="cover" src={asset(item.image)} alt="" width={item.size[0]} height={item.size[1]} /><strong>{item.title}</strong><span className="shelf-kind">{item.kind}</span></a>
      </li>)}</ul>
    </div>
  </section>;
}

const projects = [
  {
    name: "Scaffold", film: { src: "media/scaffold-film.mp4", poster: "media/scaffold-film-poster.jpg", captions: "media/scaffold-film.en.vtt", size: [720, 1280], seconds: 30 }, role: "Designed and built by Federico", status: "Live beta", audience: "Teachers", logo: "scaffold-icon.png",
    href: "https://scaffolded.app/", action: "Open beta",
    description: "Turn teacher input into structured language support.", contribution: "Support teacher planning and language instruction.",
    evidence: "Piloted with teachers at an international school.", download: "resources/scaffold-teacher-introduction.pdf",
    // TODO: Add an authentic Scaffold screenshot.
  },
  {
    name: "LinguaFlow", film: { src: "media/linguaflow-film.mp4", poster: "media/linguaflow-film-poster.jpg", captions: "", size: [864, 1080], seconds: 44 }, role: "Designed and built by Federico", status: "Live", audience: "Teachers", logo: "lingua-icon.png",
    href: "https://www.readlinguaflow.com/", action: "Open project",
    description: "Mentor texts and language analysis for purposeful classroom planning.",
    contribution: "Make instructional decisions explicit.", evidence: "Used by teachers at an international school.",
    download: "resources/linguaflow-teacher-introduction.pdf",
  },
  {
    name: "My Multilingual Family", role: "Designed and built by Federico", status: "Live", audience: "Families", logo: "mmlf-logo.svg",
    href: "https://www.mymultilingualfamily.com/", action: "Open project",
    description: "A WIDA family guide in 7 languages.", contribution: "Strengthen family understanding and partnership.",
    evidence: "English, Spanish, French, Chinese, Japanese, Korean, and German · organized around the six WIDA levels.",
    screenshot: "family-guide-home.jpg", screenshotAlt: "My Multilingual Family interface showing the six WIDA levels", screenshotSize: [1280, 824],
  },
  {
    name: "The Language Support Toolkit", status: "Live", audience: "Teachers", logo: "language-support-toolkit-logo.png",
    href: "https://www.languagesupporttoolkit.app/", action: "Explore toolkit",
    description: "Language supports and adaptable AI prompts for everyday lessons.", contribution: "Translate language demands into classroom support.",
    download: "resources/language-support-toolkit-teacher-introduction.pdf",
    screenshot: "language-support-toolkit-supports.jpg", screenshotAlt: "Language Support Toolkit page offering six supports: adapt a text, build a word bank, translate a visual, support speaking, scaffold writing, and find language demands", screenshotSize: [1252, 698],
    // TODO: Add verified evidence for the Language Support Toolkit.
  },
  {
    name: "Classroom Compass", role: "Co-created with a head of student services", status: "Live", audience: "Teachers", logo: "classroom-compass-mark.svg",
    href: "https://lenguajelabs-design.github.io/classroom-compass/", action: "Open project",
    description: "A co-created guide for navigating classroom decisions.", contribution: "Co-create guidance teachers can use.",
    // TODO: Add verified evidence and an authentic Classroom Compass screenshot.
  },
  {
    name: "Multilingual Minded", status: "Live", audience: "Teachers", monogram: "MM", role: "Designed and built by Federico",
    href: "https://lenguajelabs-design.github.io/Multilingual-Minded/", action: "Open project",
    description: "Classroom support for multilingual learners who may also be neurodivergent. Free for teachers.",
    contribution: "Bring EAL and learning support into one conversation.",
    // TODO: Replace the monogram with the real logo and add verified evidence.
  },
];

function ProjectRows() {
  // Safari older than 16.4 only knows the prefixed full-screen API, so mark the full-screen video with a class too.
  useEffect(() => {
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    const sync = () => {
      const active = doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
      document.querySelectorAll(".project-film video").forEach((video) => video.classList.toggle("is-fullscreen", video === active));
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    return () => { document.removeEventListener("fullscreenchange", sync); document.removeEventListener("webkitfullscreenchange", sync); };
  }, []);
  return <div className="case-study-list">{projects.map((project) => (
    <article className="case-study-row" key={project.name}>
      <div className="case-study-identity">
        <div className="project-logo">{project.logo ? <img src={asset(project.logo)} alt={`${project.name} logo`} width="72" height="72" /> : <span aria-hidden="true">{project.monogram}</span>}</div>
        <div><p className="project-status"><i className={project.status === "Live beta" ? "is-beta" : ""} aria-hidden="true" />{project.status}<span>·</span>{project.audience}</p>
          <h3>{project.name}</h3><p className="project-description">{project.description}</p>{project.role && <p className="project-role">{project.role}</p>}</div>
      </div>
      <div className="case-study-contribution">
        <p className="eyebrow">Contribution</p><p>{project.contribution}</p>
        {project.evidence && <small>{project.evidence}</small>}
        {project.film && <figure className="project-film"><video controls preload="none" playsInline poster={asset(project.film.poster)} width={project.film.size[0]} height={project.film.size[1]} style={{ aspectRatio: project.film.size.join(" / ") }} aria-label={`${project.name}: ${project.film.seconds}-second film`}><source src={asset(project.film.src)} type="video/mp4" />{project.film.captions && <track kind="captions" src={asset(project.film.captions)} srcLang="en" label="English" default />}</video><figcaption>Watch the {project.film.seconds}-second film</figcaption></figure>}
        {project.screenshot && <details className="project-preview"><summary>View the tool</summary><img src={asset(project.screenshot)} alt={project.screenshotAlt} width={project.screenshotSize?.[0]} height={project.screenshotSize?.[1]} loading="lazy" /></details>}
      </div>
      <div className="case-study-actions">
        <a className="project-link" href={project.href}>{project.action} <span aria-hidden="true">↗</span></a>
        {project.download && <a className="download-link" href={asset(project.download)} download>Teacher introduction <span aria-hidden="true">↓</span></a>}
      </div>
    </article>
  ))}</div>;
}

const books = [
  {
    title: "AI as an Additional Language",
    subtitle: "An illustrated field guide for teachers who build",
    eyebrow: "New · Free illustrated field guide",
    meta: "72 pages · 144 entries · 15 essential terms to start with",
    description: "AI literacy for teachers who want to understand, not just use, AI.",
    cover: "ai-as-an-additional-language-cover.jpg",
    alt: "Cover of AI as an Additional Language, an illustrated field guide for teachers who build",
    href: "/ai-as-an-additional-language/",
  },
  {
    title: "Word Bank Games",
    subtitle: "50 vocabulary games for multilingual learners in the elementary classroom",
    eyebrow: "Featured · Free teacher handbook",
    meta: "58 pages · Works with any unit word bank · Free to copy and share for classroom use",
    description: "Low-prep games with scaffolds for WIDA levels 2–3, a game picker, and printable templates. None of them needs special materials.",
    cover: "word-bank-games-cover.jpg",
    alt: "Cover of Word Bank Games, a free handbook of 50 vocabulary games for elementary multilingual learners",
    pdf: "word-bank-games.pdf",
  },
];

function ClassroomResources() {
  return (
    <section className="section container" id="resources" aria-labelledby="resources-title">
      <div className="section-heading">
        <div><p className="eyebrow">Classroom resources</p><h2 id="resources-title">Handbooks, readers, and prompts for multilingual classrooms.</h2></div>
      </div>
      {books.map((book) => (
        <article className="resource-feature" key={book.title}>
          <img className="resource-feature-cover" src={asset(`resources/${book.cover}`)} alt={book.alt} width="340" height="480" loading="lazy" />
          <div className="resource-feature-copy">
            <p className="eyebrow">{book.eyebrow}</p>
            <h3>{book.title}</h3>
            <p className="resource-feature-sub">{book.subtitle}</p>
            <p>{book.description}</p>
            <p className="resource-feature-meta">{book.meta}</p>
            {book.href
              ? <a className="button" href={book.href} aria-label={`See the book: ${book.title}`}>See the book <span aria-hidden="true">→</span></a>
              : <a className="button" href={asset(`resources/${book.pdf}`)} download aria-label={`Download ${book.title} (PDF)`}>Download the handbook <span aria-hidden="true">↓</span></a>}
          </div>
        </article>
      ))}
      <div className="resource-list">
        <article className="resource-item">
          <figure>
            <img className="resource-image" src={asset("resources/space-explorer-moon.jpg")} alt="The near side of Earth's Moon" width="340" height="480" loading="lazy" />
            <figcaption>NASA / GSFC / ASU</figcaption>
          </figure>
          <div className="resource-copy">
            <p className="eyebrow">Grade 5 science</p>
            <h3>Space Explorer</h3>
            <p>Five science readers with real photographs, home-language support, read-aloud tools, and printable PDFs.</p>
            <a className="project-link" href="https://lenguajelabs-design.github.io/Grade-5-Science-Unit-Researching-Space/">Open Space Explorer <span aria-hidden="true">↗</span></a>
            <a className="text-link resource-note" href={asset("resources/space-explorer-field-notes.pdf")}>Teacher field notes (PDF) <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="resource-item">
          <img className="resource-image" src={asset("resources/earth-explorers-atmosphere.jpg")} alt="Illustration of Earth's curved horizon and atmosphere" width="340" height="480" loading="lazy" />
          <div className="resource-copy">
            <p className="eyebrow">Grade 4 science</p>
            <h3>Earth Explorers</h3>
            <p>Four illustrated readers about Earth’s spheres, with paragraph-by-paragraph support in Japanese, Korean, and Simplified Chinese, plus read-aloud audio.</p>
            <a className="project-link" href="https://lenguajelabs-design.github.io/Grade-4-The-Earth-Spheres/">Open Earth Explorers <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="resource-item">
          <img className="resource-image" src={asset("resources/teacher-prompt-sheet-cover.jpg")} alt="First page of the Copy, paste, adapt teacher prompt sheet" width="340" height="440" loading="lazy" />
          <div className="resource-copy">
            <p className="eyebrow">Teacher prompt sheet · AI</p>
            <h3>Copy, paste, adapt.</h3>
            <p>Five copy-ready AI prompts that turn one lesson into a word bank, a review game, and a visual presentation for multilingual learners.</p>
            <a className="project-link" href={asset("resources/teacher-prompt-sheet.pdf")} download aria-label="Download the Copy, paste, adapt teacher prompt sheet (PDF)">Download the prompt sheet <span aria-hidden="true">↓</span></a>
          </div>
        </article>
      </div>
    </section>
  );
}

// TODO: Supply 1–2 approved quotes with name and role. Empty by design: no placeholder quotes can ship.
const approvedTestimonials: { quote: string; name: string; role: string }[] = [];
function Testimonials() {
  if (!approvedTestimonials.length) return null;
  return <aside className="container testimonials" aria-label="Colleague reflections">{approvedTestimonials.map((item) =>
    <figure key={item.name}><blockquote>{item.quote}</blockquote><figcaption>{item.name} · {item.role}</figcaption></figure>)}</aside>;
}

const workflowSteps = ["Set up the planning space", "Ground the work", "Profile the learners", "Define consistent supports", "Create connected resources", "Reflect and refine"];
function PlanningWorkflow() {
  return (
    <article className="planning-workflow" id="planning-workflow" aria-labelledby="workflow-title">
      <div className="workflow-copy">
        <p className="eyebrow">Planning in practice</p>
        <h3 id="workflow-title">AI-Supported EAL Planning Workflow</h3>
        <p>A six-step workflow that connects curriculum, WIDA standards, and learners’ language strengths. Teacher judgment guides each stage; classroom reflection shapes the next plan.</p>
        <a className="button workflow-link" href="/ai-eal-planning-workflow/">Read the workflow <span aria-hidden="true">→</span></a>
        <small className="workflow-format">For teachers and EAL teams · Also an <a href={asset("resources/ai-supported-eal-planning-workflow.pdf")}>8-page illustrated guide (PDF)</a></small>
      </div>
      <a className="workflow-visual" href={asset("resources/ai-supported-eal-planning-workflow.pdf")} aria-label="Open the illustrated workflow guide (PDF)">
        <img className="cover" src={asset("resources/ai-supported-eal-planning-workflow-diagram.png")} alt="Diagram of the workflow: six steps in sequence, with an ongoing reflective feedback loop from step six back to steps two to five" width="1160" height="990" loading="lazy" />
      </a>
      <ol className="workflow-steps">{workflowSteps.map((step) => <li key={step}>{step}</li>)}</ol>
    </article>
  );
}

function PlanningReadme() {
  return (
    <article className="planning-workflow planning-readme" id="planning-readme" aria-labelledby="readme-title">
      <div className="workflow-copy">
        <p className="eyebrow">Where to start</p>
        <h3 id="readme-title">Plan with a specialist.</h3>
        <p className="readme-subtitle">Give your AI a README.</p>
        <p>A README is a plain-text file that explains a project and how to work on it. This one tells an AI planning partner how you teach: your curriculum, your learners’ strengths, and the way you plan. Copy it, add your own context, and build on it after each lesson.</p>
        <div className="readme-actions">
          <a className="button workflow-link" href="/readme_file/#guide">Plan a lesson with me <span aria-hidden="true">→</span></a>
          <a className="text-link" href="/readme_file/">Get the README</a>
        </div>
        <small className="workflow-format">Free to adapt · No coding required</small>
      </div>
      <a className="workflow-visual" href="/readme_file/" aria-label="Open the planning README">
        <img className="cover" src={asset("resources/planning-readme-cover.jpg")} alt="The opening lines of the README file, titled My AI Planning Partner" width="1040" height="1300" loading="lazy" />
      </a>
    </article>
  );
}

const approach = [
  { title: "Find the friction", description: "Start from a recurring problem teachers or families actually face." },
  { title: "Ground it in research", description: "Draw on second-language acquisition, WIDA, and UDL." },
  { title: "Build with teachers", description: "Prototype quickly and test it in real classrooms." },
  { title: "Refine and share", description: "Improve from feedback and make it easy for others to use." },
];
// TODO: Add the school profile of Federico's EAL teaching to the first role as feature: { label, href } once the link is supplied.
const roles: { date: string; title: string; school: string; logo: string; description: string; feature?: { label: string; href: string } }[] = [
  { date: "2022 — Present · China", title: "EAL Specialist Teacher", school: "Suzhou Singapore International School", logo: "credentials/ssis.png",
    description: "Supports Grade 4–5 multilingual learners and partners with classroom teachers. Led or co-led 5–6 staff PD sessions on language-aware teaching. Co-produces monthly family word banks for every subject, with kid-friendly definitions and images, plus a curated Padlet of videos and articles. Most recently co-led “Every lesson is a language lesson,” a staff PD session on EAL strategies teachers can use the next day (November 2026)." },
  { date: "2019 — 2022 · South Korea", title: "5th Grade English Teacher", school: "Kyungbok Elementary", logo: "credentials/kyungbok.png",
    description: "Designed communicative, task-based instruction across reading, writing, speaking, and listening." },
  { date: "2017 — 2019 · Remote", title: "ECAT Grader, English proficiency assessment", school: "iTEP International", logo: "credentials/itep.png",
    description: "Scored spoken English for the ECAT assessment using standardized rubrics, with ongoing calibration for inter-rater reliability." },
  { date: "March 2011 — February 2019 · South Korea", title: "Head Teacher Trainer", school: "Gapyeong English Education Center, Seoul Metropolitan Office of Education", logo: "credentials/smoe.png",
    description: "Taught residential English programs for visiting elementary students from Seoul at a center that drew about 5,000 participants a year, then moved into teacher training: trained 150+ Korean English teachers through monthly two- and three-week programs, designed 3–4 training programs (including one for vice principals), and mentored 8–10 native English-speaking trainers.",
    feature: { label: "Center attendance: 2011 press report (Korean)", href: "https://www.enoz.co.kr/community/noticeView?idx=43" } },
];
// To swap or drop a logo, change or remove its `logo` here.
const qualifications: { name: string; logo?: string; logoAlt?: string }[] = [
  { name: "CELTA", logo: "credentials/cambridge-english.png", logoAlt: "Cambridge Assessment English logo" },
  { name: "Washington, DC teaching license · ESL, PreK–12", logo: "credentials/osse.png", logoAlt: "Office of the State Superintendent of Education (OSSE)" },
];
const symposia = [
  { date: "December 2026", hours: "16 hours" },
  { date: "December 2025", hours: "16 hours" },
];
const safeguarding = "Child protection for international schools (completed annually), children’s mental wellbeing, and AI and safeguarding.";
const ibWorkshops = "Your Exhibition (Category 2, 2023) and Making the PYP Happen (2022)";
const languages = [["English", "Native or bilingual"], ["Spanish", "Native or bilingual"], ["Italian", "Elementary"], ["Korean", "Elementary"], ["Chinese", "Elementary"]];
const courses = [
  { name: "WIDA Writing with Multilingual Learners in the Elementary Grades", institution: "WIDA Licensed Workshop · Wisconsin Center for Education Products and Services (WCEPS) · 12 hours", year: "July 2026" },
  { name: "Articulating the Intangibles of Teaching: Aligning Your Purpose and Practice for Instructional Leadership", institution: "Harvard Graduate School of Education, Professional Education certificate", year: "2025" },
  { name: "Universal Design for Learning: Apply", institution: "HGSE Professional Education certificate", year: "2025" },
  { name: "Universal Design for Learning: Explore", institution: "HGSE Professional Education certificate", year: "2024" },
  { name: "Differentiated Instruction Made Practical", institution: "HGSE Professional Education certificate", year: "2022" },
];

// The "Upcoming" label is added in the browser, never in the prerendered HTML, and disappears after `upcomingUntil`. Add slides or a handout as `link` once supplied.
const sessions: { date: string; type: string; title: string; venue: string; detail: string; upcomingUntil?: string; link?: { label: string; href: string } }[] = [
  { date: "February 9, 2027", type: "Webinar · 8 AM UK time", title: "Every Lesson Is a Language Lesson: Using AI to Strengthen Tier 1 Instruction for Multilingual Learners",
    venue: "Oxford Collaborative for Multilingualism in Education (OCME)", detail: "Part of the Research into Practice webinar series", upcomingUntil: "2027-02-10T00:00:00Z" },
  { date: "January 23, 2027", type: "Conference session", title: "Language Support in Every Classroom: Building Teacher Capacity with AI",
    venue: "EdTechGZ 2027 · American International School of Guangzhou, Science Park Campus", detail: "40-minute session", upcomingUntil: "2027-01-24T00:00:00+08:00" },
  { date: "November 2026", type: "Staff PD · Co-led", title: "Every Lesson Is a Language Lesson",
    venue: "Suzhou Singapore International School", detail: "EAL strategies teachers can use the next day",
    link: { label: "Open the companion toolkit", href: "https://www.languagesupporttoolkit.app/" } },
];

function Upcoming({ until }: { until: string }) {
  const [upcoming, setUpcoming] = useState(false);
  useEffect(() => setUpcoming(Date.now() < Date.parse(until)), [until]);
  return upcoming ? <p className="session-upcoming">Upcoming</p> : null;
}

function Speaking() {
  return <section className="speaking-section section container" id="speaking" aria-labelledby="speaking-title">
    <div className="section-heading"><div><p className="eyebrow">Speaking &amp; workshops</p><h2 id="speaking-title">Language support, shared with teachers.</h2></div></div>
    <ol className="session-list">{sessions.map((session) => <li key={session.title}>
      <div className="session-meta"><p className="session-date">{session.date}</p><p>{session.type}</p>{session.upcomingUntil && <Upcoming until={session.upcomingUntil} />}</div>
      <div><h3>{session.title}</h3><p className="session-venue">{session.venue}</p><p className="session-detail">{session.detail}</p>{session.link && <a className="role-feature" href={session.link.href}>{session.link.label} <span aria-hidden="true">↗</span></a>}</div>
    </li>)}</ol>
    <p className="session-more"><a className="button" href="/appearances/">See all appearances <span aria-hidden="true">→</span></a></p>
  </section>;
}

const statement = [
  { text: "Multilingual learners are not behind. They are building" },
  { text: "language, identity, confidence,", emphasis: true },
  { text: "and academic access at the same time." },
];
const statementLength = statement.flatMap((part) => part.text.split(" ")).length;
// Each word carries its position (0 to 1) so motion.css can build the sentence as it is scrolled to.
function Statement() {
  let position = 0;
  return <h2 id="point-title">{statement.map(({ text, emphasis }) => {
    const words = text.split(" ").map((word) => <Fragment key={word}><span className="build-word" style={{ "--at": position++ / (statementLength - 1) } as CSSProperties}>{word}</span>{" "}</Fragment>);
    return emphasis ? <em key={text}>{words}</em> : <Fragment key={text}>{words}</Fragment>;
  })}</h2>;
}

// Federico's brand values. Each example must be something the page already shows.
const values = [
  { name: "Collaborate", description: "I plan and build alongside teachers, specialists, and families.", example: "Classroom Compass, co-created with a head of student services", href: "#work" },
  { name: "Innovate", description: "I use AI to bring a specialist’s questions into everyday lesson planning.", example: "Scaffold, now in beta and piloted with teachers", href: "#work" },
  { name: "Elevate", description: "I help teachers build their own expertise, so language support doesn’t depend on one person.", example: "Every Lesson Is a Language Lesson, staff PD", href: "#speaking" },
];
function Values() {
  return <section className="values-section section container" id="values" aria-labelledby="values-title">
    <div className="values-lead">
      <h2 id="values-title">I build tools that put a language specialist in the room with every teacher.</h2>
      {/* The rings from Federico's LinkedIn banner. Decorative: keep them free of numbers and labels. */}
      <svg className="values-rings" viewBox="0 0 636 731" aria-hidden="true" focusable="false"><circle cx="214" cy="214" r="208" /><circle cx="422" cy="517" r="208" /><circle className="is-accent" cx="322" cy="352" r="208" /></svg>
    </div>
    <ul className="values-list">{values.map((value) => <li key={value.name}>
      <h3>{value.name}</h3>
      <div><p>{value.description}</p><a href={value.href}>{value.example} <span aria-hidden="true">↓</span></a></div>
    </li>)}</ul>
  </section>;
}

export function App() {
  useEffect(() => startReveals(), []);
  useEffect(() => startCounts(), []);
  useEffect(() => {
    // Pointer clicks on in-page links turn the page. Keyboard use, modified clicks and the open phone menu are handled elsewhere.
    const onClick = (event: globalThis.MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      turnPage(link.hash, () => goToSection(link.hash));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData({ jobTitle: profileLabel, description: summary, email: contactEmail, linkedIn, projects })) }} />
    <a className="skip-link" href="#experience">Skip to experience</a>
    <SiteHeader />
    <main>
      <Hero />
      <section className="proof-strip container" aria-label="Experience and work in numbers">
        {[["16+", "years in language education"], ["10,000+", "elementary students taught in residential English programs (estimated)"], ["150+", "Korean English teachers trained"], ["6", "tools for teachers and families"]].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}
      </section>
      <Values />
      <section className="experience-section section container" id="experience" aria-labelledby="experience-title">
        <div className="section-heading"><div><p className="eyebrow">Experience &amp; credentials</p><h2 id="experience-title">Classroom depth.<br /><em>A wider perspective.</em></h2></div><div><p>Teacher training, classroom teaching, language assessment, and EAL support in South Korea and China.</p><CvLink /></div></div>
        <div className="experience-grid">
          <div><h3 className="eyebrow column-label">Selected experience</h3><ol className="timeline">{roles.map((role) => <li key={role.title}><div className="experience-logo">{role.logo ? <img src={asset(role.logo)} alt={`${role.school} logo`} width="72" height="72" /> : <span aria-hidden="true">{role.school.charAt(0)}</span>}</div><div><p className="role-date">{role.date}</p><h4>{role.title}</h4><p className="institution">{role.school}</p><p className="role-description">{role.description}</p>{role.feature && <a className="role-feature" href={role.feature.href}>{role.feature.label} <span aria-hidden="true">↗</span></a>}</div></li>)}</ol><p className="earlier-career"><strong>English Teacher · 2009 — 2010 · South Korea</strong>Wonderland Kindergarten, Daegu.</p><p className="earlier-career"><strong>Earlier career · Chicago</strong>Multilingual data analysis (Spanish &amp; Italian) at Accuity and editorial research management at Schofield Media.</p></div>
          <div className="education-column"><h3 className="eyebrow column-label">Education &amp; professional learning</h3><h4 className="group-title">Degrees</h4>
            <div className="degree"><img src={asset("credentials/nsu.png")} alt="Nova Southeastern University logo" width="64" height="64" /><div><h5>Master of Arts in TEFL</h5><p>Nova Southeastern University</p></div></div>
            <div className="degree"><img src={asset("credentials/uic.png")} alt="University of Illinois Chicago logo" width="64" height="64" /><div><h5>Bachelor's Degree, Italian Studies</h5><p>University of Illinois Chicago</p></div></div>
            <h4 className="group-title">Professional learning</h4><ul className="course-list"><li className="course-featured"><img className="course-logo" src={asset("credentials/wceps.png")} alt="WCEPS logo" width="56" height="56" /><div><p className="eyebrow">Most recent</p><h5>{courses[0].name}</h5><p>{courses[0].institution}</p><small>{courses[0].year}</small></div></li></ul>
            <div className="professional-education"><div className="professional-education-heading"><img src={asset("credentials/harvard-gse.png")} alt="Harvard Graduate School of Education logo" width="56" height="56" /><p>Harvard Graduate School of Education<span>Professional Education · Certificates</span></p></div><ul className="course-list">{courses.slice(1).map((course) => <li key={course.name}><h5>{course.name}</h5><p>{course.institution}</p><small>{course.year}</small></li>)}</ul></div>
            <div className="professional-education"><div className="professional-education-heading"><img src={asset("credentials/mlrc.png")} alt="Multilingual Learning Research Center logo" width="56" height="56" /><p>Multilingual Learning Research Center<span>Research symposium · Attended</span></p></div><ul className="course-list">{symposia.map((item) => <li key={item.date}><h5>MLRC Research Symposium</h5><p>Action research and practices for improving outcomes for multilingual learners · {item.hours}</p><small>{item.date}</small></li>)}</ul></div>
            <div className="professional-education"><div className="professional-education-heading"><span className="pe-initials" aria-hidden="true">IB</span><p>International Baccalaureate Organization<span>PYP workshops: {ibWorkshops}</span></p></div></div>
            <h4 className="group-title">Licenses &amp; certificates</h4><ul className="qualification-list">{qualifications.map((item) => <li key={item.name}>{item.logo && <img src={asset(item.logo)} alt={item.logoAlt} height="20" />}{item.name}</li>)}</ul>
            <h4 className="group-title">Safeguarding &amp; wellbeing training</h4><p className="training-line">{safeguarding}</p>
            <h4 className="group-title">Languages</h4><ul className="language-list">{languages.map(([name, level]) => <li key={name}><strong>{name}</strong><span>{level}</span></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="point-of-view section container" aria-labelledby="point-title">
        <p className="eyebrow section-label">Point of view</p>
        <div><Statement /></div>
      </section>
      <section className="work-section section container" id="work" aria-labelledby="work-title">
        <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2 id="work-title">Six projects, six ways to support multilingual learners.</h2></div><p>Shaped by classroom teaching, teacher learning, and conversations with families. Scaffold and LinguaFlow have been used by teachers at an international school.</p></div>
        <ProjectRows />
      </section>
      <section className="approach-band" id="approach" aria-labelledby="approach-title">
        <div className="section container">
          <p className="eyebrow">Approach</p>
          <h2 id="approach-title">Find the friction. Make the next move visible.</h2>
          <ol className="approach-grid">{approach.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>
          <PlanningWorkflow />
          <PlanningReadme />
        </div>
      </section>
      <ClassroomResources />
      <Testimonials />
      <Speaking />
      <section className="capstone-section section container" id="research" aria-labelledby="capstone-title">
        <div className="capstone-layout">
          <p className="eyebrow">Research · MLRC action-research capstone</p>
          <h2 id="capstone-title">From scores to shared understanding.</h2>
          <p className="section-description">An action-research project developed through the Multilingual Learning Research Center, translating WIDA language-development information into a clearer resource for teachers, families, and school leaders.</p>
          <div className="capstone-actions"><a className="button" href={asset("resources/mlrc-action-research-capstone.pdf")} download>Read the capstone <span aria-hidden="true">↓</span></a><a className="text-link" href="https://www.mymultilingualfamily.com/">Visit My Multilingual Family <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="research-next">
          <a className="research-next-image" href="/ealtube/" tabIndex={-1} aria-hidden="true"><img src="/ealtube/ealtube-share.png" alt="" width="1200" height="627" loading="lazy" /></a>
          <div>
            <p className="eyebrow">The question I’m exploring now</p>
            <h3>How can AI build teacher capacity, not just teaching materials?</h3>
            <p>EALTube gathers 70 YouTube videos around that question, sorted by what the AI is for. It also shares the prompt, so teachers can build a library for a question of their own.</p>
            <a className="button" href="/ealtube/">Explore EALTube <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="about-section section container" id="about" aria-labelledby="about-title">
        <div className="about-portrait"><img src={asset("federico-orozco-headshot.jpeg")} alt="Federico Orozco" width="800" height="800" loading="lazy" /></div><div><p className="eyebrow">About Federico</p><h2 id="about-title">Classroom teacher.<br /><em>Learning designer.</em></h2>
          <p className="section-description">I'm an EAL specialist and learning designer with 16+ years in language education, after an earlier career in multilingual research and data.</p><p className="section-description">I connect pedagogy, research, and practical design to help schools serve multilingual learners, building tools, teacher learning, and family resources that people actually use.</p>
          <p className="about-current">Currently EAL Specialist Teacher at Suzhou Singapore International School, China.</p>
          <p className="about-languages">Speaks English and Spanish (native or bilingual), with elementary Italian, Korean, and Chinese.</p>
          <a className="career-comic" href={asset("resources/more-than-one-language.pdf")} target="_blank" rel="noopener"><img className="cover" src={asset("resources/more-than-one-language-cover.jpg")} alt="Cover of More Than One Language, a comic about Federico's career" width="300" height="424" loading="lazy" /><span><small>My career as a comic</small><strong>More Than One Language</strong><em>Five ideas about multilingual learners · 7 pages (PDF) ↗</em></span></a>
        </div>
      </section>
      <section className="contact-band" id="contact" aria-labelledby="contact-title">
        <div className="section container contact-layout">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s talk about multilingual learners <em>at your school.</em></h2>
            <div className="contact-actions">
              <p>Tell me a little about your school and what you have in mind. You can also write to me directly.</p>
              <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail} <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={cvRequest}>Request the full CV <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <ContactForm email={contactEmail} />
        </div>
      </section>
    </main>
    <footer className="site-footer container"><div><a className="wordmark" href="#top">Federico Orozco<span>.</span></a><p>{profileLabel}</p></div><p className="footer-summary">{summary}</p><div className="footer-contact"><a href={`mailto:${contactEmail}`}>{contactEmail} <span aria-hidden="true">↗</span></a><a href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div><p className="footer-legal">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Federico Orozco</p></footer>
  </>;
}

// The build prerenders this same page into index.html (see scripts/prerender.mjs), so the browser only makes it interactive.
if (typeof document !== "undefined") hydrateRoot(document.getElementById("root")!, <App />);
