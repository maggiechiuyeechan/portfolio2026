import type { SlideCredit } from "./collaborators";

export type Slide = { number: number; name: string; kind: "about" | "typography-study" | "bluedot" | "career" | "why-anthropic" | "overview" | "leadership-heading" | "leadership" | "product-scope" | "clickup-case-study" | "agent-suggestions" | "agent-suggestions-demo" | "task-type-fields" | "figma-frame" | "project-overview" | "divider" | "appendix" | "responsibilities" | "gallery" | "combined-study" | "use-cases" | "agent-roi" | "placeholder"; previewNumber?: number; previewSrc?: string; videoSrc?: string; imageSrc?: string; credits?: readonly SlideCredit[] };

const sourceSlides: Slide[] = [
  { number: 1, name: "About Maggie", kind: "about" },
  { number: 2, name: "Career Experience", kind: "career" },
  { number: 2.1, name: "Typography Study", kind: "typography-study", imageSrc: "/anthropicxmaggie/slides/typographic-anatomy.webp" },
  { number: 2.2, name: "2014 BlueDot Product Designer", kind: "bluedot" },
  { number: 9, name: "User Research", kind: "gallery", previewSrc: "/intropres/previews/slide-14.png" },
  { number: 7, name: "Uber Experience", kind: "gallery" },
  { number: 6, name: "Nuffsaid Experience", kind: "gallery" },
  { number: 3, name: "ClickUp Overview", kind: "overview" },
  { number: 3.1, name: "Leadership Scope @ ClickUp", kind: "leadership-heading" },
  { number: 3.2, name: "Building design team foundations 0-1", kind: "leadership" },
  { number: 3.3, name: "Our Design and Research Team", kind: "leadership" },
  { number: 3.4, name: "Team Rituals", kind: "leadership" },
  { number: 3.5, name: "Team Photos", kind: "leadership" },
  { number: 3.6, name: "Product and Research Documents", kind: "leadership" },
  { number: 4.1, name: "ClickUp Overview", kind: "overview", previewNumber: 3, videoSrc: "/anthropicxmaggie/video/slide-05-clickup.mp4" },
  { number: 4.2, name: "Core Product", kind: "product-scope", credits: [{ collaborator: "Aleksei" }] },
  { number: 4.3, name: "Growth", kind: "product-scope", credits: [{ collaborator: "Igor", label: "Design Lead" }] },
  { number: 4.4, name: "Innovation", kind: "product-scope", credits: [{ collaborator: "Aleksei" }] },
  ...([
    [4.51, "Case Study 1 · ClickUp 4.0"],
    [4.52, "ClickUp 4.0"],
    [4.521, "Problem 1: Complexity, bloat, unscalable navigation."],
    [4.522, "Problem 2: Chats and tasks were separated.", [{ collaborator: "Akram", label: "Design Lead" }]],
    [4.53, "Goal: Personalizable global navigation", [{ collaborator: "Akram", label: "Design Lead" }]],
    [4.54, "Whiteboards Before"],
    [4.541, "Whiteboards After", [{ collaborator: "Fan", displayName: "Lin", label: "Design Lead" }]],
    [4.55, "Docs before"],
    [4.56, "Docs after", [{ collaborator: "Court", label: "Design Lead" }]],
    [4.57, "Docs design exploration", [{ collaborator: "Court", label: "Design Lead" }]],
    [4.58, "Board view before"],
    [4.59, "Board view after", [{ collaborator: "Igor", label: "Design Lead" }]],
    [4.60, "Unifying and simplifying headers"],
    [4.61, "Unifying and simplifying headers", [{ collaborator: "Akram", label: "Co-designer" }]],
    [4.62, "Getting customer feedback early: weekly research and design sprints", [{ collaborator: "Anthony", label: "Lead Research Partner" }]],
    [4.63, "Sample decisions made from qualitative tests"],
    [4.631, "Large workspace feedback: more customisability"],
    [4.64, "ClickUp 4.0 experiment results"],
    [4.65, "ClickUp 4.0 updated navigation"],
    [4.66, "ClickUp 4.0 launch results"],
  ] as const).flatMap<Slide>(([number, name, credits]) => {
    const slide: Slide = { number, name, kind: "clickup-case-study", credits };
    return number === 4.60
      ? [{ ...slide, number: 4.6001, name: "Updating many components and design system logic" }, slide]
      : [slide];
  }),
  { number: 4.66001, name: "Case Study 2 · Task Type Custom Fields", kind: "task-type-fields" },
  { number: 4.66002, name: "Fields and ClickUp’s Solutions vision", kind: "task-type-fields" },
  { number: 4.66003, name: "Current state", kind: "task-type-fields" },
  { number: 4.66004, name: "Custom Fields for Task types", kind: "task-type-fields" },
  { number: 4.66005, name: "Customer feedback", kind: "task-type-fields" },
  { number: 4.66006, name: "Auditing the experience", kind: "task-type-fields" },
  { number: 4.66007, name: "Unscalable, long, intimidating forms", kind: "task-type-fields" },
  { number: 4.66008, name: "Key iterations", kind: "task-type-fields", credits: [{ collaborator: "Akshay", label: "Design Lead" }] },
  { number: 4.66009, name: "Accommodating for Fields on Task types, Lists, People Objects", kind: "task-type-fields", credits: [{ collaborator: "Akshay", label: "Design Lead" }] },
  { number: 4.66010, name: "Testing Terminology", kind: "task-type-fields", credits: [{ collaborator: "Akshay", label: "Design Lead" }] },
  { number: 4.66011, name: "Leadership debate", kind: "task-type-fields" },
  { number: 4.660115, name: "Leadership debate", kind: "task-type-fields" },
  { number: 4.66012, name: "Demo", kind: "task-type-fields" },
  { number: 4.660125, name: "Specs before we switched to coded handoffs", kind: "task-type-fields", credits: [{ collaborator: "Akshay", label: "Designer" }] },
  { number: 4.66013, name: "Task Type Custom Fields design collage", kind: "task-type-fields" },
  { number: 4.66015, name: "Custom Task Type Layouts: CRM Opportunity", kind: "task-type-fields" },
  { number: 4.66016, name: "Custom Task Type Layouts: CRM Company", kind: "task-type-fields" },
  { number: 4.66014, name: "Custom Task Type Layouts: EPD", kind: "task-type-fields" },
  { number: 4.661, name: "Case Study 3 · Agent Suggestions", kind: "agent-suggestions" },
  { number: 4.662, name: "Agent setup research", kind: "agent-suggestions" },
  { number: 34.1, name: "Project 2 SuperAgents Demo", kind: "placeholder", previewNumber: 34 },
  { number: 4.663, name: "Growth experiment · Agent suggestions from onboarding intent", kind: "agent-suggestions" },
  ...([
    [4.664, "Research program · Surveys, interviews, and usage metrics", [{ collaborator: "Anthony", label: "Research lead", displayName: "Anthony Raad" }]],
    [4.665, "Insights · Top recurring themes"],
    [4.666, "Insight deep dive: setup complexity & learning curve"],
    [4.667, "A near one-click experience"],
    [4.668, "Prioritizing ideas"],
    [4.669, "Idea to test", [{ collaborator: "Igor", label: "Design Lead" }]],
    [4.670, "Challenged: Which agents to suggest?"],
    [4.672, "Builder vs auto-execute"],
    [4.673, "Sidebar section order"],
    [4.675, "Igor’s top 3 picks"],
    [4.676, "Iteration"],
  ] as const).flatMap<Slide>(([number, name, credits]) => {
    const slide: Slide = { number, name, kind: "agent-suggestions", credits };
    return number === 4.669 ? [{ ...slide, name: "Design Review · Onboarding survey" }, { ...slide, number: 4.6691, name: "Design Review · Agent suggestions concept" }] : [slide];
  }),
  { number: 4.67605, name: "Agent Suggestions · Interactive demo", kind: "agent-suggestions-demo" },
  { number: 4.6761, name: "Results & learnings", kind: "agent-suggestions" },
  { number: 4.677, name: "Case Study 4 · IC prototypes", kind: "agent-suggestions" },
  ...([
    [22.2, "When we build quickly and when we take more time"], [23.2, "Prototyping small delights"],
    [24, "Rapid prototyping variations"], [25, "Project 1 Coding Contributions"],
  ] as const).map<Slide>(([number, name]) => ({ number, name, kind: "placeholder" })),
  { number: 42.1, name: "Appendix", kind: "appendix" },
  { number: 27, name: "Project 2 Super agents as teammates Overview", kind: "project-overview", videoSrc: "/anthropicxmaggie/video/super-agents-demo.mp4" },
  ...([
    [28, "Project 2 Agent Direction"],
    [30, "Project 2 Agent Vision"], [31, "Project 2 Design Explorations"],
    [33, "Project 2 Avatar Exploration"], [34, "Project 2 Onsite Decisions"], [34.2, "Fine tuned agent permissions"], [36, "Use cases emerge"], [34.3, "Chat setup UX"],
    [37, "Continuous feedback from customers"],
    [39, "Project 2 Agent Growth"], [41, "Project 2 Sidebar Experiment"],
    [42, "Project 2 SuperAgents Results"],
  ] as const).map<Slide>(([number, name]) => ({ number, name, kind: "placeholder" })),
  { number: 23.1, name: "Project 1 UX Prototyping · Video 2", kind: "placeholder", previewNumber: 23 },
  { number: 23, name: "Project 1 UX Prototyping", kind: "placeholder" },
  { number: 22, name: "Project 1 Internal Launch", kind: "placeholder" },
  { number: 40, name: "Project 2 Onboarding Experiment", kind: "placeholder" },
  { number: 12, name: "Project 1: ClickUp Multi-Player Artifacts", kind: "overview", previewNumber: 3, imageSrc: "/anthropicxmaggie/slides/slide-12-project-artifacts.png" },
  ...([
    [13, "Project 1 Artifact Direction"], [14, "Project 1 V1 Scope"],
    [16, "Project 1 Annual Review"],
    [19, "Project 1 Agentic Testing"], [20, "Project 1 Publishing Test"],
    [4.674, "Igor’s sketches", "agent-suggestions"],
    [7.1, "Headspace & Bloomberg Experience"],
    [10, "User Research"],
    [4, "Section Divider"],
    [11, "Design Principles"],
    [38, "Project 2 Credit Clarifications"],
    [38.1, "Project 2 Agent ROI Calculator"],
    [32, "Project 2 Continued Explorations"],
    [15, "Project 1 Adapting an Existing UX and Making Improvements Along the Way"],
    [17, "Project 1 Design Workflow"],
    [18, "Project 1 EPD Collaboration"],
    [22.1, "Project 1 Use Cases"],
    [26, "Project 1 AI Design Lessons"],
    [5, "Leadership Responsibilities"],
    [21, "Project 1 Generated Content"], [29, "Project 2 V1 Learnings"], [35, "Project 2 Chat Setup"],
  ] as const).map<Slide>(([number, name, kind]) => ({
    number,
    name,
    kind: kind ?? (number === 4 ? "divider" : number === 7.1 ? "combined-study" : number === 22.1 ? "use-cases" : number === 38.1 ? "agent-roi" : number === 10 ? "gallery" : number === 5 ? "responsibilities" : "placeholder"),
  })),
  { number: 4.671, name: "Persisting user settings", kind: "agent-suggestions" },
];

// Preserve existing preview assets when slides are moved or hidden.
const previewSlides: Slide[] = sourceSlides.map((slide, index) => ({
  ...slide,
  previewSrc: slide.previewSrc ?? `/revelxmaggie/previews/slide-${String(index + 1).padStart(2, "0")}.png`,
}));

export const slides: Slide[] = [
  ...previewSlides
    .filter(slide => slide.number !== 2.1)
    .slice(0, 18)
    .filter(slide => slide.number !== 3.6 && slide.number !== 4.51)
    .flatMap<Slide>(slide => slide.number === 9 ? [slide, {
      number: 9.1,
      name: "Headspace Experience",
      kind: "gallery",
      previewSrc: "/revelxmaggie/previews/slide-05.png",
    }] : slide.number === 4.1 ? [slide, {
      number: 112,
      name: "Prototyping playground",
      kind: "overview",
      videoSrc: "/intropres/video/pt-gallery.mp4",
      previewSrc: "/revelxmaggie/previews/prototyping-playground.png?v=1",
    }, {
      number: 111,
      name: "Rulesets for coding agents",
      kind: "overview",
      videoSrc: "/intropres/video/rulesets.mp4",
      previewSrc: "/revelxmaggie/previews/rulesets.png?v=1",
    }] : [slide]),
  ...previewSlides.filter(slide => slide.number === 42.1),
  ...previewSlides.filter(slide => slide.number === 3.6),
];
