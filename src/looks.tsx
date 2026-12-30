import { useState } from "react";

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export const looks = [
  { id: "work", name: "1 · The work" },
  { id: "portrait", name: "2 · The portrait" },
  { id: "lesson", name: "3 · The lesson" },
] as const;
export type Look = (typeof looks)[number]["id"];

function Actions() {
  return <div className="look-actions"><a className="button" href="#experience">View experience</a><a className="button button-quiet" href="#contact">Get in touch</a></div>;
}

const shelf = [
  { title: "AI as an Additional Language", kind: "Illustrated book, 72 pages", image: "resources/ai-as-an-additional-language-cover.jpg", size: [935, 1313], href: "https://federicoorozco.co/ai-as-an-additional-language/" },
  { title: "The Language Support Toolkit", kind: "Website for teachers", image: "language-support-toolkit-supports.jpg", size: [1252, 698], href: "https://www.languagesupporttoolkit.app/" },
  { title: "Word Bank Games", kind: "Handbook, 50 classroom games", image: "resources/word-bank-games-cover.jpg", size: [678, 960], href: asset("resources/word-bank-games.pdf") },
  { title: "Scaffold", kind: "Lesson support tool, in beta", image: "media/scaffold-film-poster.jpg", size: [720, 1280], href: "https://scaffolded.app/" },
  { title: "My Multilingual Family", kind: "Family guide in 7 languages", image: "family-guide.png", size: [1280, 977], href: "https://www.mymultilingualfamily.com/" },
  { title: "More Than One Language", kind: "My career as a comic", image: "resources/more-than-one-language-cover.jpg", size: [300, 424], href: asset("resources/more-than-one-language.pdf") },
];

function WorkHero() {
  return <section className="look-hero work-hero" aria-labelledby="hero-title">
    <div className="container work-top">
      <h1 id="hero-title">I teach multilingual learners, and I make things that help their teachers and families.</h1>
      <div className="work-person">
        <img src={asset("federico-orozco-headshot.jpeg")} alt="" width="800" height="800" />
        <p><strong>Federico Orozco</strong>EAL Specialist · Learning Designer<br />16+ years in language education, in South Korea and China</p>
        <Actions />
      </div>
    </div>
    <div className="shelf" role="region" aria-label="Things Federico has made" tabIndex={0}>
      <ul>{shelf.map((item) => <li key={item.title} style={{ "--ratio": item.size[0] / item.size[1] } as React.CSSProperties}>
        <a href={item.href}><img src={asset(item.image)} alt="" width={item.size[0]} height={item.size[1]} /><strong>{item.title}</strong><span>{item.kind}</span></a>
      </li>)}</ul>
    </div>
  </section>;
}

function PortraitHero() {
  return <section className="look-hero portrait-hero" aria-labelledby="hero-title">
    <img className="portrait-cutout" src={asset("federico-orozco-cutout.webp")} alt="Federico Orozco" width="800" height="800" />
    <div className="container"><div className="portrait-copy">
      <h1 id="hero-title">Federico Orozco</h1>
      <p className="portrait-role">EAL Specialist · Learning Designer</p>
      <p className="portrait-intro">I support multilingual learners in class, lead teacher learning, and build the tools and family resources that help it last.</p>
      <Actions />
    </div></div>
  </section>;
}

const translations = [
  { lang: "es", name: "Spanish", text: "Las plantas usan la luz del sol, el agua y el aire para producir su propio alimento." },
  { lang: "ko", name: "Korean", text: "식물은 햇빛, 물, 공기를 이용해 스스로 양분을 만듭니다." },
  { lang: "zh-Hans", name: "Chinese", text: "植物利用阳光、水和空气，自己制造养分。" },
];
const supports = ["Key words", "Home language", "Sentence frame"] as const;

function LessonHero() {
  const [support, setSupport] = useState(0);
  const frame = support === 2;
  const part = (text: string) => frame ? <span className="lesson-gap"><span className="visually-hidden">blank</span></span> : support === 0 ? <mark>{text}</mark> : text;
  return <section className="look-hero lesson-hero" aria-labelledby="hero-title">
    <div className="container lesson-grid">
      <div className="lesson-copy">
        <h1 id="hero-title">I help multilingual learners take part in the same lesson as everyone else.</h1>
        <p>I’m Federico Orozco, an EAL specialist and learning designer with 16+ years in language education. I work with students, train teachers, and build the tools and family resources that help it last.</p>
        <Actions />
      </div>
      <div className="lesson-panel">
        <p className="lesson-task">Pick a support for this science sentence</p>
        <div className="lesson-supports" role="group" aria-label="Supports">{supports.map((name, index) => <button key={name} type="button" aria-pressed={index === support} onClick={() => setSupport(index)}>{name}</button>)}</div>
        <p className="lesson-sentence">Plants use {part("sunlight")}, water and air to {part("make their own food")}.</p>
        <div className="lesson-help" aria-live="polite">
          {support === 0 && <dl><div><dt>sunlight</dt><dd>light that comes from the Sun</dd></div><div><dt>make their own food</dt><dd>plants do not eat; they make what they need to grow</dd></div></dl>}
          {support === 1 && <dl>{translations.map((item) => <div key={item.lang}><dt>{item.name}</dt><dd lang={item.lang}>{item.text}</dd></div>)}</dl>}
          {frame && <dl><div><dt>Say it to a partner</dt><dd>“I think plants need ____ because ____.”</dd></div><div><dt>Words to use</dt><dd>sunlight, water, air, food, grow</dd></div></dl>}
        </div>
      </div>
    </div>
  </section>;
}

export function LookHero({ look }: { look: Look }) {
  return look === "work" ? <WorkHero /> : look === "portrait" ? <PortraitHero /> : <LessonHero />;
}

export function LookSwitch({ look, onChange }: { look: Look; onChange: (look: Look) => void }) {
  return <div className="look-switch" role="group" aria-label="Compare the three versions">{looks.map(({ id, name }) => <button key={id} type="button" aria-pressed={id === look} onClick={() => onChange(id)}>{name}</button>)}</div>;
}
