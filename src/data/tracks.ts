export type TrackSlug =
  | "web-development"
  | "ai-data-science"
  | "ai-automation-agents"
  | "ui-ux-design"
  | "digital-marketing-seo";

export type TrackIcon = "code" | "data" | "automation" | "design" | "marketing";

export type LearningTrack = {
  slug: TrackSlug;
  title: string;
  icon: TrackIcon;
  introduction: string;
  overview: string;
  tools: string[];
  learn: string[];
  roadmap: Array<{ title: string; description: string }>;
  projectExamples: string[];
  suitableFor: string[];
  faqs: Array<{ question: string; answer: string }>;
};

export const learningTracks: LearningTrack[] = [
  {
    slug: "web-development",
    title: "Web Development",
    icon: "code",
    introduction: "Learn how the web works, then turn your ideas into interactive, useful experiences.",
    overview: "Build a foundation in the languages and tools used to create modern websites and applications. Progress from browser basics to front-end interfaces and full-stack concepts through guided practice.",
    tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "APIs", "Databases", "Git", "GitHub"],
    learn: [
      "Structure web pages with HTML and style responsive layouts with CSS.",
      "Use JavaScript and TypeScript to add behavior and safer application code.",
      "Build component-based interfaces with React and explore Next.js.",
      "Understand how applications communicate with APIs and store data in databases.",
      "Use Git and GitHub to track changes and present your work.",
    ],
    roadmap: [
      { title: "Web foundations", description: "Understand browsers, semantic HTML, accessible content, and the structure of a web page." },
      { title: "Styling and responsive layouts", description: "Practice CSS, layout systems, visual hierarchy, and adapting pages to different screens." },
      { title: "Programming for the browser", description: "Learn JavaScript fundamentals, browser interactions, and gradually introduce TypeScript." },
      { title: "Components and application routes", description: "Create reusable React interfaces and explore how Next.js organizes an application." },
      { title: "Data, APIs, and delivery", description: "Explore API requests and database concepts, then use Git and GitHub to manage a practical project." },
    ],
    projectExamples: ["A responsive information or portfolio website", "A small interactive tool that works with user input", "A content-driven application exploring API and database concepts"],
    suitableFor: ["People curious about how websites and applications are made", "Beginners ready to learn through code and regular practice", "Learners who want to create a portfolio of explained project work"],
    faqs: [
      { question: "Do I need to know how to code already?", answer: "No. A learning path can begin with HTML and CSS fundamentals. The application review helps match your current experience and support needs with a suitable program." },
      { question: "Will I learn both front end and back end?", answer: "The track introduces front-end development and full-stack concepts such as APIs and databases. The exact depth and assignments depend on your program and level." },
      { question: "What will I build?", answer: "You will work through practical project assignments. Examples on this page are illustrative; actual work may vary by program and level." },
    ],
  },
  {
    slug: "ai-data-science",
    title: "AI & Data Science",
    icon: "data",
    introduction: "Build confidence working with data and explore the ideas behind practical AI.",
    overview: "Start with Python and data handling, then learn how to explore, visualize, and reason about datasets. Develop a grounded introduction to statistics and machine learning concepts through practical exercises.",
    tools: ["Python", "NumPy", "Pandas", "Data visualization", "Statistics fundamentals", "Machine learning concepts"],
    learn: [
      "Write beginner-friendly Python and work with common data structures.",
      "Load, inspect, clean, and organize data with NumPy and Pandas.",
      "Create visual summaries that help explain patterns and comparisons.",
      "Build familiarity with descriptive statistics and uncertainty.",
      "Understand core machine learning concepts and evaluate simple practical examples.",
    ],
    roadmap: [
      { title: "Python foundations", description: "Practice variables, collections, conditions, loops, functions, and reading simple scripts." },
      { title: "Working with data", description: "Load and inspect tabular data, use NumPy arrays, and organize tables with Pandas." },
      { title: "Explore and visualize", description: "Ask clear questions of a dataset, summarize it, and choose visual forms that communicate patterns." },
      { title: "Statistics and interpretation", description: "Build intuition for distributions, averages, variation, and what a dataset can or cannot tell you." },
      { title: "Machine learning concepts", description: "Explore how models learn from examples and practice interpreting a small data project." },
    ],
    projectExamples: ["An exploratory analysis of an openly available dataset", "A set of visual summaries that answer a focused question", "A guided, small-scale model experiment with written interpretation"],
    suitableFor: ["Beginners interested in Python, data, and AI", "Learners who enjoy investigating questions with evidence", "People who want a practical introduction before pursuing deeper study"],
    faqs: [
      { question: "Do I need prior mathematics or Python experience?", answer: "No advanced background is assumed for an introductory path. Python and statistics fundamentals are introduced progressively; the application review helps set expectations." },
      { question: "Will this track make me an AI expert?", answer: "No. It provides a practical introduction to working with data and foundational machine learning concepts. More advanced study requires continued practice." },
      { question: "What kind of data will projects use?", answer: "Assignments may use sample or openly available data. The exact datasets and exercises vary by program and level." },
    ],
  },
  {
    slug: "ai-automation-agents",
    title: "AI Automation & Agents",
    icon: "automation",
    introduction: "Explore how APIs and language models can connect tools and support repeatable workflows.",
    overview: "Learn automation by starting with clear tasks and reliable workflows. Build an understanding of APIs, webhooks, language model integration, agent fundamentals, and tool calling through small, supervised experiments.",
    tools: ["Workflow automation", "APIs", "Webhooks", "LLM integration", "Agent fundamentals", "Tool calling"],
    learn: [
      "Map a repeatable task into clear steps, inputs, and outcomes.",
      "Understand how APIs exchange information and how webhooks signal events.",
      "Explore ways to connect an LLM to a workflow with careful instructions and boundaries.",
      "Learn agent fundamentals and how tool calling lets a model request an action.",
      "Test, observe, and refine a small automation rather than assuming every run is correct.",
    ],
    roadmap: [
      { title: "Workflow thinking", description: "Choose a bounded example task and identify its steps, inputs, decisions, and failure cases." },
      { title: "APIs and events", description: "Understand requests, responses, credentials at a conceptual level, and how webhooks represent events." },
      { title: "Connect a language model", description: "Explore prompts, structured outputs, and where LLMs can assist within a deterministic workflow." },
      { title: "Agent and tool fundamentals", description: "Study the model–tool interaction loop and learn to keep actions scoped and reviewable." },
      { title: "Build and evaluate", description: "Create a small automation example, test edge cases, and document when human review is needed." },
    ],
    projectExamples: ["A form-to-summary workflow with a human review step", "A webhook-triggered notification or content organizer", "A bounded assistant that can call a small set of defined tools"],
    suitableFor: ["Curious learners exploring applied AI beyond chat prompts", "People interested in connecting software tools and workflows", "Beginners who are comfortable learning concepts step by step"],
    faqs: [
      { question: "Do I need to be a developer?", answer: "Prior development experience can help with APIs, but introductory concepts can be explored progressively. A suitable starting point depends on your goals and the program offered." },
      { question: "Will an AI agent work without mistakes?", answer: "No. Models and automations can produce errors. Learning to define boundaries, test behavior, and include review is part of responsible practical work." },
      { question: "Do I need paid AI tools?", answer: "Tool choices can change and may have separate usage costs. Specific requirements, if any, will be shared for the relevant program before enrollment." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: "design",
    introduction: "Learn to understand user needs and shape clear, thoughtful digital experiences.",
    overview: "Practice the foundations of interface and experience design. Learn to frame a user problem, explore ideas with wireframes, prototype a flow in Figma, and use usability feedback to refine your work.",
    tools: ["Design principles", "User research fundamentals", "Wireframing", "Prototyping", "Figma", "Usability"],
    learn: [
      "Apply hierarchy, spacing, typography, and visual consistency in interface design.",
      "Frame user needs with beginner-level research and clear questions.",
      "Turn a problem into user flows and low-fidelity wireframes.",
      "Create interactive prototypes and reusable interface patterns in Figma.",
      "Gather usability feedback and explain design decisions in a portfolio project.",
    ],
    roadmap: [
      { title: "Design foundations", description: "Explore hierarchy, layout, type, color, consistency, and designing for different screen sizes." },
      { title: "Understand the user", description: "Practice research fundamentals, identify assumptions, and describe a focused user need." },
      { title: "Flows and wireframes", description: "Map a simple experience and sketch low-fidelity screens before refining their visual treatment." },
      { title: "Figma and prototyping", description: "Organize a design file, build interface components, and connect screens into a prototype." },
      { title: "Usability and portfolio", description: "Walk through a prototype, collect feedback, make revisions, and document the process and rationale." },
    ],
    projectExamples: ["A prototype for a simple service or learning flow", "A responsive landing-page concept with a documented design system", "A usability review and iteration of a sample interface"],
    suitableFor: ["People interested in how digital products feel and work", "Visual thinkers who want to practice solving user problems", "Beginners ready to learn design tools and explain their decisions"],
    faqs: [
      { question: "Do I need to be good at drawing?", answer: "No. UI/UX work focuses on understanding needs, organizing information, testing ideas, and communicating decisions. Drawing skill is not a prerequisite." },
      { question: "Do I need a Figma account?", answer: "Figma is included as a tool in this track. Any account or access requirements will be explained for your program before you begin." },
      { question: "Will I finish with a portfolio?", answer: "Portfolio development is part of the learning direction, but specific deliverables depend on program, participation, and completed work." },
    ],
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & SEO",
    icon: "marketing",
    introduction: "Learn how thoughtful content, search, and measurement can help people find useful work.",
    overview: "Build a practical introduction to digital marketing fundamentals. Explore how to understand an audience, research search terms, plan content, read basic analytics, and design focused social media exercises.",
    tools: ["Marketing fundamentals", "SEO", "Keyword research", "Content strategy", "Analytics", "Social media"],
    learn: [
      "Define a clear audience, objective, and message for a marketing exercise.",
      "Understand search intent and practice beginner-level keyword research.",
      "Plan useful content and connect it to a simple content strategy.",
      "Explore basic analytics concepts and interpret campaign signals carefully.",
      "Draft and review social media content for a focused campaign exercise.",
    ],
    roadmap: [
      { title: "Marketing fundamentals", description: "Explore audience, positioning, objectives, and how a digital channel supports a broader goal." },
      { title: "SEO and search intent", description: "Learn how search works at a high level, research keywords, and organize topics around user intent." },
      { title: "Content strategy", description: "Plan useful content, choose formats, and connect topics to audience questions and goals." },
      { title: "Social media exercises", description: "Draft platform-aware content and practice building a coherent, focused campaign concept." },
      { title: "Analytics and reflection", description: "Review basic measurement concepts and use observations to suggest careful next steps." },
    ],
    projectExamples: ["A keyword and content plan for a sample topic", "A small social media campaign exercise with a clear audience", "A basic analytics review using sample or publicly available data"],
    suitableFor: ["Beginners interested in marketing, search, or content", "People who enjoy clear writing and understanding audiences", "Learners who want to practice planning and evaluating campaigns"],
    faqs: [
      { question: "Do I need a business or product to work on?", answer: "No. Exercises can use a sample brief or an appropriate example. The exact assignment depends on your program and level." },
      { question: "Will this track guarantee campaign results?", answer: "No. Marketing outcomes depend on many factors. The track focuses on learning fundamentals, practicing analysis, and making reasoned choices." },
      { question: "Will I get access to paid analytics tools?", answer: "Tool availability and third-party costs can vary. Any specific tool requirements will be explained for the relevant program before enrollment." },
    ],
  },
];

export function getLearningTrack(slug: string) {
  return learningTracks.find((track) => track.slug === slug);
}
