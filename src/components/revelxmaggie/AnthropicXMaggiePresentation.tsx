import PresentationVideo from "./PresentationVideo";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import PresentationGallery, { type PresentationGalleryItem } from "./PresentationGallery";
import experienceGalleries from "./experience-galleries.json";
import NativeSlide from "./NativeSlide";
import PageNavigator from "./PageNavigator";
import CareerSequence from "./CareerSequence";
import LeadershipSlide from "./LeadershipSlide";
import ProductScopeSlide from "./ProductScopeSlide";
import ClickUpCaseStudySlide from "./ClickUpCaseStudySlide";
import TaskTypeFieldsSlide from "./task-type-fields/TaskTypeFieldsSlide";
import AgentSuggestionsSlide from "./AgentSuggestionsSlide";

import AgentExplorationCanvas from "./AgentExplorationCanvas";
import HeadspaceHeroDemo from "../work/HeadspaceHeroDemo";
import BlueDotHeroDemo from "../work/BlueDotHeroDemo";
import usePresentationScale from "../usePresentationScale";

type ExperienceCopy = {
  primary: ReactNode;
};

const yearDot = <span className="axm-year-dot">·</span>;

const experienceCopy: Record<string, ExperienceCopy> = {
  "Nuffsaid Experience": {
    primary: <>2020 {yearDot} Nuffsaid (Acq. ClickUp) {yearDot} Founding Designer</>,
  },
  "Uber Experience": {
    primary: <>2019 {yearDot} Uber Self Driving Cars {yearDot} Sr. Product Designer</>,
  },
  "Headspace Experience": {
    primary: <>2018 {yearDot} Headspace Study during MHCI at Carnegie Mellon</>,
  },
  "User Research": {
    primary: "2019 Bloomberg Study during MHCI at Carnegie Mellon. Team of 5",
  },
};

import { slides, type Slide } from "./slides";
import savedPresenterNotes from "../../../presentation-notes/revel.json";
import videoPosters from "./video-posters.json";
import previewVersions from "./preview-versions.json";
import { prepareMedia, largeProductMedia } from "./prepared-media";


const responsibilityCards = [
  {
    heading: "Workflows & Quality",
    body: "Agentic workflows for design and research: \nPrototype playground, Design System evaluations & rulesets, agents for research protocols, tests, and analysis.",
    icon: "/anthropicxmaggie/icons/workflows.svg",
    tone: "pink",
    iconShape: "wide",
  },
  {
    heading: "People & Performance",
    body: "1:1 cadence, perf management, promotion cases, leveling, calibration, and growth planning, revamped performance rubrics",
    icon: "/anthropicxmaggie/icons/people.svg",
    tone: "orange",
    iconShape: "narrow",
  },
  {
    heading: "Hiring",
    body: "Hiring manager for every Design & UX role. Revamped hiring process to have consistent and high quality bar.",
    icon: "/anthropicxmaggie/icons/hiring.svg",
    tone: "green",
    iconShape: "complete",
  },
  {
    heading: "Cross-Functional Leadership",
    body: "Roadmap goals & reviews. Standards & processes for all product rollouts to include high quality research + design bars. EPD collaboration, squad processes.",
    icon: "/anthropicxmaggie/icons/cross-functional.svg",
    tone: "blue",
    iconShape: "square",
  },
  {
    heading: "Budget & Resources",
    body: "Owns headcount budget. Controlled the tool stack (Figma, UserTesting, Mobbin) and the budget behind it. Designer squad allocations.",
    icon: "/anthropicxmaggie/icons/budget.svg",
    tone: "indigo",
    iconShape: "wide",
  },
  {
    heading: "Culture & Rituals",
    body: "Weekly/Monthly design rituals & meetings: weekly kickoffs, monthly townhalls, design reviews, design system jams. Planned Design Offsites & team bonding activities.",
    icon: "/anthropicxmaggie/icons/culture.svg",
    tone: "brown",
    iconShape: "square",
  },
] as const;

function GallerySlide({ title, activeIndex, onSelect }: { title: string; activeIndex: number; onSelect: (index: number) => void }) {
  const copy = experienceCopy[title];
  const galleryItems = experienceGalleries[title as keyof typeof experienceGalleries] as PresentationGalleryItem[];

  return (
    <div className="axm-gallery-slide">
      <PresentationGallery items={galleryItems} alignment="center" activeIndex={activeIndex} onSelect={onSelect} />
      <div className="axm-gallery-title">
        <p className="axm-gallery-title-primary">{copy.primary}</p>
      </div>
    </div>
  );
}

function CombinedStudySlide() {
  return <div className="axm-combined-study" data-node-id="360:35185">
    <div className="axm-combined-study-media axm-combined-study-media--headspace">
      <HeadspaceHeroDemo compactOnMobile={false} />
    </div>
    <PresentationVideo className="axm-combined-study-media axm-combined-study-media--bloomberg"
      src="/anthropicxmaggie/video/bloomberg.mp4" aria-label="Bloomberg machine learning platform prototype"
      autoPlay loop muted playsInline preload="auto" />
    <div className="axm-combined-study-caption">
      <p className="axm-combined-study-title">2019 Headspace &amp; Bloomberg during MHCI at Carnegie Mellon. Team of 5</p>
    </div>
  </div>;
}

const useCaseImages = [
  { src: "/anthropicxmaggie/use-cases/cadence-smart-scheduling.png", alt: "Cadence smart scheduling dashboard" },
  { src: "/anthropicxmaggie/use-cases/q3-revenue-pipeline.png", alt: "Q3 revenue pipeline dashboard" },
  { src: "/anthropicxmaggie/use-cases/halyard-executive-overview.png", alt: "Halyard executive overview dashboard" },
  { src: "/anthropicxmaggie/use-cases/the-forge-plot-engine.png", alt: "The Forge plot engine dashboard" },
] as const;

function UseCasesSlide() {
  return (
    <div className="axm-use-cases" data-node-id="370:35455">
      <h1 data-node-id="370:35457">Use cases</h1>
      <div className="axm-use-cases-grid">
        {useCaseImages.map(({ src, alt }, index) => (
          <figure className="axm-use-case-card" key={src} data-card-index={index + 1}>
            <img src={src} alt={alt} />
          </figure>
        ))}
      </div>
    </div>
  );
}

function AgentRoiSlide() {
  return (
    <div className="axm-agent-roi" data-node-id="380:35455">
      <h1 data-node-id="380:35828">Agent ROI calculator</h1>
      <div className="axm-agent-roi-panel" data-node-id="380:35456">
        <img src="/presentation-shared/agent-roi/time-benchmark.png" alt="Agent time benchmark calculator" data-node-id="380:36281" />
      </div>
    </div>
  );
}

function ClickUpOverviewCaption({ title, projectSubtitle = false }: { title?: string; projectSubtitle?: boolean }) {
  return (
    <>
      <p className="axm-overview-headline">{title ? <span>{title}</span> : <><span>2023 {yearDot} ClickUp is a multiplayer all-in-one work OS, building all the primitives of work.</span><span>(Project management, Chat, Calendar, Docs, Whiteboards, and more)</span></>}</p>
      {projectSubtitle && (
        <p className="axm-overview-metrics axm-overview-project-subtitle">
          <span>A demonstration of how we use product design agentic workflows to ship 0-1 projects as quickly as possible.</span>
          <span>Prototyped in June<span className="axm-overview-metrics-separator"> | </span>Team: CEO, 1 PM, 2 Eng leads<span className="axm-overview-metrics-separator"> | </span>Responsibility: IC Design, Rapid prototyping</span>
        </p>
      )}
    </>
  );
}

function ClickUpGrowthCaption() {
  return <p className="axm-overview-growth-copy">Along with Core product features, I also oversaw growth including: activation, onboarding, retention, monetization, and expansion. Launched over +150 in-app experiments over 3 years.</p>;
}

function ClickUpDesignSystemCaption() {
  return <p className="axm-overview-growth-copy">Led team to create our first ever design system Kora. Invested in internal tool: vibe coding prototype library for the whole org</p>;
}

function SlideContent({ slide, onSlideKey, galleryIndex, onGallerySelect }: { slide: Slide; onSlideKey: (event: KeyboardEvent) => void; galleryIndex: number; onGallerySelect: (index: number) => void }) {
  if (slide.number === 31) return <AgentExplorationCanvas />;
  if (slide.kind === "about") {
    return (
      <div className="axm-about" data-node-id="438:35459">
        <h1 data-node-id="438:35461">Maggie Chan</h1>
        <div className="axm-about-photo"><img src="/anthropicxmaggie/maggie.png" alt="Maggie Chan" /></div>
        <div className="axm-about-details" data-node-id="438:35462">
          <p>Latest: VP of Design and Research at ClickUp<br />Lives in Bay Area (San Ramon)</p>
        </div>
      </div>
    );
  }
  if (slide.kind === "career") return <CareerSequence />;
  if (slide.kind === "leadership-heading") {
    return (
      <div className="axm-leadership-heading" data-node-id="448:134320">
        <header data-node-id="448:134322">
          <p>Section 2</p>
          <h1>{slide.name}</h1>
        </header>
      </div>
    );
  }
  if (slide.kind === "leadership") return <LeadershipSlide number={slide.number} />;
  if (slide.kind === "product-scope") return <ProductScopeSlide number={slide.number} title={slide.name} />;
  if (slide.kind === "clickup-case-study") return <ClickUpCaseStudySlide number={slide.number} title={slide.name} />;
  if (slide.kind === "task-type-fields") return <TaskTypeFieldsSlide number={slide.number} />;
  if (slide.kind === "agent-suggestions") return <AgentSuggestionsSlide number={slide.number} title={slide.name} />;
  if (slide.kind === "agent-suggestions-demo") {
    return (
      <iframe
        className="axm-agent-suggestions-demo"
        src="/anthropicxmaggie/prototypes/agent-suggestions/demo.html"
        title={slide.name}
        onLoad={event => event.currentTarget.contentWindow?.addEventListener("keydown", onSlideKey)}
      />
    );
  }
  if (slide.kind === "typography-study") {
    return (
      <figure className="axm-typography-study" data-node-id="438:35464">
        <img src={slide.imageSrc} alt="Annotated diagram of letterforms" data-node-id="438:35467" />
        <figcaption>2013 {yearDot} Studied Graphic Design</figcaption>
      </figure>
    );
  }
  if (slide.kind === "bluedot") {
    const [year, company, ...role] = slide.name.split(" ");
    return (
      <figure className="axm-bluedot-demo">
        <BlueDotHeroDemo stackOnMobile={false} sparseChart />
        <figcaption>{year} {yearDot} {company} {yearDot} {role.join(" ")}</figcaption>
      </figure>
    );
  }
  if (slide.kind === "why-anthropic") {
    return <div className="axm-why-anthropic" data-node-id="357:143638">
      <div className="axm-why-anthropic-logo" data-node-id="357:143660"><img src="/anthropicxmaggie/slides/why-anthropic-logo.png" alt="Anthropic" /></div>
      <div className="axm-why-anthropic-copy" data-node-id="357:143656">
        <p><strong>Why Anthropic?</strong><br /><span>Designing for beneficial AI<br />Closer to model development, not just a layer on top<br />Builder first role<br />Talent dense environment<br />Claude is something I use<br />This area that really interests me<br />Going back to a hybrid work situation would be exciting</span></p>
      </div>
    </div>;
  }
  if (slide.kind === "appendix") return <div className="axm-appendix"><h1>Appendix</h1></div>;
  if (slide.kind === "figma-frame") {
    return (
      <div className="axm-figma-frame-slide">
        <img className="axm-figma-frame-slide-base" src={slide.imageSrc} alt="ClickUp editor toolbar states and tooltip examples" />
        <PresentationVideo className="axm-figma-frame-slide-video" src="/anthropicxmaggie/video/doc-concept.mp4" aria-label="ClickUp document concept demonstration" autoPlay loop muted playsInline preload="auto" />
        <img className="axm-figma-frame-slide-bottom" src="/anthropicxmaggie/slides/slide-after-03-bottom.png" alt="" aria-hidden="true" />
        <span className="axm-figma-frame-slide-index-mask" aria-hidden="true" />
      </div>
    );
  }
  if (slide.kind === "project-overview") {
    return (
      <div className="axm-overview axm-project-overview">
        <div className="axm-green-panel axm-green-panel--slide-27">
          <PresentationVideo className="axm-overview-video axm-overview-video--slide-27" src={slide.videoSrc} aria-label="Super agents as teammates" autoPlay loop muted playsInline preload="auto" />
        </div>
        <p className="axm-overview-headline"><span>Project 2: Super agents as "specialist" teammates</span></p>
        <p className="axm-overview-metrics axm-overview-tagline">Reconceptualizing Agents 0 to 1. Iterating via feedback and experiments.</p>
        <p className="axm-overview-metrics axm-overview-project-subtitle axm-overview-super-agents-subtitle">
          <span>Timeline: Multiple projects over 8 months, First launched Dec 2025<span className="axm-overview-metrics-separator"> | </span>Team: CEO, 4 designers<span className="axm-overview-metrics-separator"> | </span>Role: Team Lead</span>
        </p>
      </div>
    );
  }
  if (slide.number === 112 || slide.number === 111) {
    return <div className="axm-overview axm-playground-overview">
      <div className="axm-green-panel axm-green-panel--slide-05">
        <PresentationVideo className="axm-overview-video axm-overview-video--slide-05" src={slide.videoSrc}
          aria-label={`${slide.name} demo`} autoPlay loop muted playsInline preload="auto" />
      </div>
      <p className="axm-overview-growth-copy">{slide.number === 111
        ? 'Design infrastructure team: rulesets for coding agents. Mining our coding activity to define a baseline set of rules that "self-improves". Code is now our source of truth.'
        : 'Design infrastructure team: prototyping playground enabled org (leaders, PMs, marketing team, CFO, etc.) to vibecode share, remix, branch high fidelity prototypes.'}</p>
    </div>;
  }
  if (slide.kind === "overview") {
    return <div className="axm-overview"><div className={`axm-green-panel${slide.videoSrc ? " axm-green-panel--slide-05" : ""}${slide.number === 12 ? " axm-green-panel--slide-12" : ""}${slide.number === 3 ? " axm-green-panel--clickup-overview" : ""}`}>{slide.imageSrc ? <img className="axm-overview-video axm-overview-image" src={slide.imageSrc} alt="ClickUp Multi-Player Artifacts" /> : <PresentationVideo className={`axm-overview-video${slide.videoSrc ? " axm-overview-video--slide-05" : ""}`} src={slide.videoSrc ?? "/anthropicxmaggie/video/clickup-demo.mp4"} width={slide.number === 3 ? 2412 : undefined} height={slide.number === 3 ? 1428 : undefined} aria-label="ClickUp product demo" autoPlay loop muted playsInline preload="auto" onLoadedMetadata={event => { event.currentTarget.playbackRate = slide.videoSrc ? 1.25 : 1; }} />}</div>{slide.videoSrc ? <ClickUpDesignSystemCaption /> : <ClickUpOverviewCaption title={slide.number === 12 ? "Project 1: ClickUp Multi-Player Artifacts" : undefined} projectSubtitle={slide.number === 12} />}</div>;
  }
  if (slide.kind === "divider") {
    return (
      <div className="axm-overview axm-overview--divider">
        <div className="axm-green-panel">
          <PresentationVideo
            className="axm-divider-video"
            src="/anthropicxmaggie/video/clickup-growth.mp4"
            aria-label="ClickUp growth"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>
        <ClickUpGrowthCaption />
      </div>
    );
  }
  if (slide.kind === "responsibilities") {
    return (
      <div className="axm-responsibilities">
        <p className="axm-responsibilities-intro">
          Leadership &amp; management responsibilties
          <br />
          <span>In true startup fashion, I led the org&nbsp; and stayed close to the craft, often shipping features myself. Now: Player coach to a team of 5 designers, 2 researchers.</span>
        </p>
        <div className="axm-card-grid">
          {responsibilityCards.map(({ heading, body, icon, tone, iconShape }) => (
            <article className={`axm-card axm-card--${tone}`} key={heading}>
              <div className={`axm-card-icon axm-card-icon--${iconShape}`}>
                <img src={icon} alt="" aria-hidden="true" />
              </div>
              <div className="axm-card-content">
                <h2>{heading}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }
  if (slide.kind === "gallery") return <GallerySlide title={slide.name} activeIndex={galleryIndex} onSelect={onGallerySelect} />;
  if (slide.kind === "combined-study") return <CombinedStudySlide />;
  if (slide.kind === "use-cases") return <UseCasesSlide />;
  if (slide.kind === "agent-roi") return <AgentRoiSlide />;
  return <NativeSlide number={slide.number} />;
}

const navigationSteps = slides.flatMap(slide => {
  const items = slide.kind === "gallery"
    ? experienceGalleries[slide.name as keyof typeof experienceGalleries] as PresentationGalleryItem[]
    : null;
  return items ? items.map((item, galleryIndex) => ({ slide, galleryIndex, notesId: item.notesId ?? String(galleryIndex), name: `${slide.name} · ${item.label}`, previewSrc: item.media ? slide.previewSrc : item.src }))
    : [{ slide, galleryIndex: 0, notesId: "0", name: slide.name, previewSrc: slide.previewSrc }];
});
const navigationPages = navigationSteps.map((step, index) => ({ number: index + 1, name: step.name, previewSrc: `/revelxmaggie/previews/current/slide-${String(index + 1).padStart(2, "0")}.jpg?v=${(previewVersions as Record<string, string>)[String(index + 1)]}` }));

function NotesText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const update = () => setMore(node.scrollHeight - node.clientHeight - node.scrollTop > 1);
    const observer = new ResizeObserver(update);
    observer.observe(node);
    node.addEventListener("scroll", update);
    update();
    return () => { observer.disconnect(); node.removeEventListener("scroll", update); };
  }, [text]);
  return <div ref={ref} className={`axm-notes-text axm-notes-scroll${more ? " axm-notes-scroll--more" : ""}`} tabIndex={0} aria-label="Presenter notes text">{text.replace(/[\u2028\u2029]/g, "\n").replace(/\n[\t \r\n]*\n/g, "\n")}</div>;
}

export default function AnthropicXMaggiePresentation() {
  const presentationRef = usePresentationScale({ fitAvailableSpace: true });
  const [index, setIndex] = useState(0);
  
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback((direction: number) => setIndex((value) => (value + direction + navigationSteps.length) % navigationSteps.length), []);
const onTouchStart = useCallback((event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    const target = event.target as Element | null;
    if (event.touches.length !== 1 || !touch || target?.closest?.(
      "button, a, input, textarea, select, [contenteditable], [role='button'], iframe, video, audio, canvas, .axm-gallery-viewport, .axm-exploration-viewport, .axm-agent-suggestions-demo, [data-swipe-ignore]",
    )) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback((event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    const edge = 24;
    if (start.x < edge || start.x > window.innerWidth - edge) return;
    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    go(deltaX < 0 ? 1 : -1);
  }, [go]);
  const [notesOpen, setNotesOpen] = useState(false);
  const notes: Record<string, string> = savedPresenterNotes;
  const notesKey = `${navigationSteps[index].slide.number}:${navigationSteps[index].notesId}`;
  const { slide, galleryIndex } = navigationSteps[index];
  

  useEffect(() => {
    // Give the opening slide priority, then download the two large originals sequentially.
    const timer = window.setTimeout(() => { void (async () => {
      for (const src of largeProductMedia) await prepareMedia(src);
    })(); }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  // Warm only the next two steps; unrelated prototypes must not compete for bandwidth.
  useEffect(() => {
    const videos: HTMLVideoElement[] = [];
    const images: HTMLImageElement[] = [];
    for (const step of navigationSteps.slice(index + 1, index + 3)) {
      const gallery = step.slide.kind === "gallery" ? experienceGalleries[step.slide.name as keyof typeof experienceGalleries] as PresentationGalleryItem[] : null;
      const item = gallery?.[step.galleryIndex];
      const video = item?.media === "video" ? item.src : step.slide.videoSrc
        ?? (step.slide.number === 3 ? "/anthropicxmaggie/video/clickup-demo.mp4"
          : step.slide.number === 4.2 ? "/anthropicxmaggie/slides/product-scope/core-product.mp4"
          : step.slide.number === 4.3 ? "/anthropicxmaggie/video/clickup-growth.mp4" : undefined);
      const image = video ? (videoPosters as Record<string, string>)[video] : item && !item.media ? item.src : step.previewSrc;
      if (image) { const img = new Image(); img.src = image; void img.decode().catch(() => {}); images.push(img); }
      if (video && largeProductMedia.includes(video)) { void prepareMedia(video); }
      else if (video && !videos.some(node => node.getAttribute("src") === video)) {
        const node = document.createElement("video");
        node.preload = "auto"; node.muted = true; node.src = video; node.load(); videos.push(node);
      }
    }
    return () => { videos.forEach(node => { node.removeAttribute("src"); node.load(); }); };
  }, [index]);

  const onSlideKey = useCallback((event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const target = event.target as Element | null;
    if (event.defaultPrevented || target?.closest?.("input, textarea, select, [contenteditable], dialog, [role='menu']")) return;
    event.preventDefault();
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && focused.matches(".axm-notes-toggle")) focused.blur();
    go(event.key === "ArrowLeft" ? -1 : 1);
  }, [go]);

  useEffect(() => {
    window.addEventListener("keydown", onSlideKey);
    return () => window.removeEventListener("keydown", onSlideKey);
  }, [onSlideKey]);

  return <div className={`axm-deck-shell${notesOpen ? " axm-deck-shell--notes" : ""}`}>
          <main ref={presentationRef} className="axm-presentation" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={() => { touchStartRef.current = null; }}>
      <div className="axm-stage-viewport"><div className="axm-stage">
        <section key={slide.number} className={`axm-slide${slide.kind === "gallery" && galleryIndex !== 0 ? "" : " axm-slide--fade-in"}`} aria-label={`Slide ${index + 1}: ${slide.name}`}>
          <SlideContent slide={slide} onSlideKey={onSlideKey} galleryIndex={galleryIndex} onGallerySelect={next => setIndex(navigationSteps.findIndex(step => step.slide === slide && step.galleryIndex === next))} />

        </section>
      </div></div>
    </main>
    <footer className="axm-deck-toolbar">
      <PageNavigator pages={navigationPages} index={index} onSelect={setIndex} />
      <button className="axm-notes-toggle text-caption" type="button" aria-expanded={notesOpen} aria-controls="revel-notes" onClick={() => setNotesOpen(open => !open)}>
        <span>{notesOpen ? "Hide presenter notes" : "Show presenter notes"}</span>
        <span className="axm-notes-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none"><path d={notesOpen ? "M4 6 L8 10 L12 6" : "M4 10 L8 6 L12 10"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </button>
    </footer>
    <aside id="revel-notes" className="axm-notes-drawer" inert={!notesOpen} aria-hidden={!notesOpen} aria-label="Presenter notes">
      <div className="axm-notes-content">
        <p className="axm-notes-heading text-caption">Presenter’s notes</p>
        <NotesText key={notesKey} text={notes[notesKey] ?? ""} />
      </div>
    </aside>
  </div>;
}
