// Catálogo curado de repositorios: proyectos open source y código usado en charlas y talleres.
// El orden en el sitio es por última actualización (pushed_at), leída de la API de GitHub en el build
// (src/lib/github.ts). Solo se incluyen repos públicos y con demo funcionando; uno que GitHub no devuelva no se muestra.
//
// category: "open-source" (proyectos para la comunidad, abiertos a contribuciones)
//           "tool"        (herramientas y apps)
//           "talk"        (código y demos usados en charlas y talleres)

export type ProjectCategory = "open-source" | "tool" | "talk";

export type Project = {
  repo: string; // nombre en github.com/vanessamarely
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  demo?: string;
  docs?: string; // slides
  codelab?: string;
  talk?: string; // charla o taller donde se usó
};

export const projects: Project[] = [
  // ---------- Charlas y talleres ----------
  {
    repo: "gen-ai-google-pair",
    title: "Del modelo a la confianza",
    description: "Presentación web sobre cómo diseñar IA generativa en la que la gente pueda confiar, a partir de la investigación de Google PAIR (People + AI Research). Funciona sin internet.",
    category: "talk",
    tags: ["IA generativa", "Google PAIR", "UX"],
    docs: "https://vanessamarely.github.io/gen-ai-google-pair/",
    talk: "Expl-AI-n 2026",
  },
  {
    repo: "web-gen-ui-boyaconf",
    title: "UI generativa sin fricción",
    description: "Mercado campesino: un asistente con UI generativa y Gemini Nano en el navegador, más el deck de la charla sobre renderizado, streaming y estado para interfaces rápidas y accesibles.",
    category: "talk",
    tags: ["IA", "Performance", "Gemini Nano"],
    demo: "https://genui-boyaconf-demo.web.app/ui/",
    docs: "https://genui-boyaconf-slides.web.app",
    talk: "BoyaConf 2026",
  },
  {
    repo: "web-devfest26-lima",
    title: "DevFest Lima 2026: UI generativa y DevTools para agentes",
    description: "Código, demos y guías de dos charlas: Nido, un buscador de departamentos con UI generativa, y Mesa, reservas de restaurantes con un panel para depurar agentes.",
    category: "talk",
    tags: ["Performance", "DevTools", "Agentes"],
    demo: "https://devfest-lima-nido.web.app",
    docs: "https://devfest-lima-slides.web.app",
    talk: "DevFest Lima 2026",
  },
  {
    repo: "web-mcp-devfest26-cusco",
    title: "WebMCP en acción",
    description: "Ruta Chasqui, un marketplace de experiencias en Cusco con 8 tools de WebMCP, más el deck interactivo y una guía para que tu agente de código vuelva agéntica tu web.",
    category: "talk",
    tags: ["WebMCP", "IA", "Agentes"],
    demo: "https://webmcp-cusco-demo.web.app",
    docs: "https://webmcp-cusco-slides.web.app",
    talk: "DevFest Cusco 2026",
  },
  {
    repo: "web-performance-gen-ui",
    title: "Web performance en la era de la UI generativa",
    description: "Deck interactivo con consola de presentadora y app para asistentes, más Mercadito: un asistente de compras con UI generativa en streaming y un laboratorio de performance.",
    category: "talk",
    tags: ["Performance", "IA", "Core Web Vitals"],
    demo: "https://web-performance-gen-ui-demo.web.app",
    docs: "https://web-performance-gen-ui-slides.web.app/",
    talk: "DevFest Guatemala City 2026",
  },
  {
    repo: "fluid-generative-ui",
    title: "Fast AI, Fluid UI",
    description: "Dos apps para la charla sobre UI generada por IA sin layout shifts ni latencia: performance, salidas estructuradas y WebMCP.",
    category: "talk",
    tags: ["IA", "Performance", "WebMCP"],
    demo: "https://fluid-generative-ui-demo.web.app",
    docs: "https://fluid-generative-ui-slides.web.app",
    talk: "DevFest Santo Domingo 2026",
  },
  {
    repo: "webmcp-action",
    title: "WebMCP in Action",
    description: "Demo de WebMCP, el estándar propuesto para que una página exponga sus funciones como herramientas a los agentes de IA.",
    category: "talk",
    tags: ["WebMCP", "IA"],
    demo: "https://web-two-xi-71.vercel.app",
    docs: "https://web-two-xi-71.vercel.app/slides/",
    talk: "DevFest Quito 2026",
  },
  {
    repo: "agentic-web-starter",
    title: "Agentic Web Starter · codelabs GoFest",
    description:
      "Monorepo con todos los codelabs de GoFest Bogotá: cliente offline-first con Gemini Nano, orquestador multi-agente con Gemini Flash y una app de presentación tipo codelab.",
    category: "talk",
    tags: ["Gemini", "Agentes", "Codelab"],
    demo: "https://agentic-web-starter-client.web.app",
    docs: "https://agentic-web-starter-codelab.web.app/slides.html",
    codelab: "https://agentic-web-starter-codelab.web.app",
    talk: "GoFest Bogotá 2026",
  },
  {
    repo: "multi-agent-workflow",
    title: "AI Travel Planner (Google ADK)",
    description: "Planificador de viajes full-stack con Google Agent Development Kit en TypeScript: agentes en paralelo y en secuencia.",
    category: "talk",
    tags: ["Gemini ADK", "React", "Node.js"],
    demo: "https://vanessamarely.github.io/multi-agent-workflow/",
    docs: "https://vanessamarely.github.io/multi-agent-workflow/slides/",
    talk: "Build with AI · GDG Quito 2026",
  },
  {
    repo: "travel-planner-multiagent",
    title: "Travel Planner multi-agente",
    description: "Versión con la API de Gemini y patrones de orquestación inspirados en ADK (ParallelAgent + SequentialAgent).",
    category: "talk",
    tags: ["Gemini", "Agentes"],
    demo: "https://travel-planner-multiagent.vercel.app",
    talk: "Build with AI · GDG Quito 2026",
  },
  {
    repo: "contextual-ai-panel",
    title: "Panel de ayuda contextual con Built-in AI",
    description: "Panel que resume la página y genera FAQs con las APIs Summarizer y Prompt del navegador, más View Transitions y Anchor Positioning.",
    category: "talk",
    tags: ["Built-in AI", "CSS"],
    demo: "https://contextual-ai-panel.vercel.app",
    talk: "Build with AI · GDG Santa Cruz 2026",
  },
  {
    repo: "build-with-ai-santa-cruz",
    title: "Build with AI Santa Cruz (slides)",
    description: "Presentación web del taller sobre Built-in AI y estándares modernos de CSS.",
    category: "talk",
    tags: ["Slides", "Built-in AI"],
    docs: "https://vanessamarely.github.io/build-with-ai-santa-cruz/",
    talk: "Build with AI · GDG Santa Cruz 2026",
  },
  {
    repo: "web-mcp-debugging",
    title: "Web MCP & Debugging (slides)",
    description: "Presentación web de 22 diapositivas sobre Web MCP y debugging moderno con IA, con un dashboard SaaS que se diagnostica solo como demo.",
    category: "talk",
    tags: ["Slides", "MCP"],
    demo: "https://self-diagnosing-saas.vercel.app",
    docs: "https://vanessamarely.github.io/web-mcp-debugging/",
    talk: "GDG Barranquilla 2026",
  },
  {
    repo: "hypercart-lab",
    title: "HyperCart Lab",
    description: "E-commerce en React con problemas de rendimiento activables para practicar debugging con Chrome DevTools.",
    category: "talk",
    tags: ["DevTools", "Performance", "React"],
    demo: "https://hypercart-lab.vercel.app",
    talk: "JSConf México 2025 · Web MCP & Debugging · GDG Barranquilla 2026",
  },
  {
    repo: "self-diagnosing-saas",
    title: "Self-Diagnosing SaaS Dashboard",
    description: "Dashboard en React que expone su contexto interno con WebMCP para que un agente de IA diagnostique bugs desde el navegador.",
    category: "talk",
    tags: ["WebMCP", "React", "Debugging"],
    demo: "https://self-diagnosing-saas.vercel.app",
    talk: "Web MCP & Debugging · GDG Barranquilla 2026",
  },
  {
    repo: "chrome-devtools-work",
    title: "DevTools + IA en Acción",
    description: "App creada con GitHub Spark para practicar Chrome DevTools y sus nuevas funciones con IA.",
    category: "talk",
    tags: ["DevTools", "GitHub Spark", "IA"],
    demo: "https://chrome-devtools-work.vercel.app",
    talk: "MedellinJS 2025",
  },
  {
    repo: "github-workshop-guid",
    title: "Guía práctica de GitHub y Copilot",
    description: "Repositorios, ramas, pull requests, issues, workflows y GitHub Copilot explicados con ejercicios.",
    category: "talk",
    tags: ["GitHub", "GitHub Copilot"],
    docs: "https://github-workshop-guid.vercel.app/",
    talk: "Hackathon Colsubsidio · GDG Bogotá 2026",
  },
  {
    repo: "taller-github-copilot",
    title: "Taller de GitHub Copilot",
    description: "Módulos paso a paso para potenciar tu productividad con IA generativa: del autocompletado a los agentes.",
    category: "talk",
    tags: ["GitHub Copilot"],
  },
  {
    repo: "angular-kanban-workshop",
    title: "Kanban Board en Angular",
    description: "Workshop para crear un tablero Kanban repasando componentes, directivas, módulos, servicios, routing y CDK.",
    category: "talk",
    tags: ["Angular", "CDK"],
    demo: "https://vanessamarely.github.io/angular-kanban-workshop/",
    talk: "ngConf Honduras 2021",
  },

  // ---------- Open source & comunidad ----------
  {
    repo: "recursos-frontend",
    title: "Recursos Frontend",
    description:
      "Guía colaborativa con recursos para aprender Frontend: cursos, documentación, herramientas, comunidades y más. Abierta a contribuciones.",
    category: "open-source",
    tags: ["Frontend", "Comunidad", "Astro"],
    demo: "https://vanessamarely.github.io/recursos-frontend/",
  },
  {
    repo: "profile-generator",
    title: "README Profile Generator",
    description: "Crea READMEs para tu perfil de GitHub con una interfaz drag & drop y vista previa en tiempo real, sin escribir Markdown.",
    category: "open-source",
    tags: ["GitHub", "TypeScript"],
    demo: "https://profile-generator-umber.vercel.app",
  },
  {
    repo: "ai-playbook-reposito",
    title: "AI Playbook",
    description: "Guía de referencia y paquete de ejemplo para estructurar agentes, skills, prompts, comandos y políticas en un repositorio.",
    category: "open-source",
    tags: ["IA", "Agentes"],
    demo: "https://ai-playbook-reposito.vercel.app",
  },
  {
    repo: "vscode-checksemantic",
    title: "Semantic HTML Checker",
    description: "Extensión de VS Code que detecta y ayuda a corregir problemas de semántica y accesibilidad en HTML según WCAG 2.2.",
    category: "open-source",
    tags: ["VS Code", "Accesibilidad"],
  },
  {
    repo: "metamorfosis-angular",
    title: "Metamorfosis de Angular",
    description:
      "Guía de talleres por niveles (oruga, crisálida, mariposa) para quienes empiezan con Angular. Participó en Hacktoberfest.",
    category: "open-source",
    tags: ["Angular", "Talleres", "Hacktoberfest"],
    talk: "She Codes Angular · 2020",
  },
  {
    repo: "angular-challenges",
    title: "Angular Challenges",
    description: "Gitbook con conceptos de Angular y retos prácticos en mini apps para aprender haciendo.",
    category: "open-source",
    tags: ["Angular", "Gitbook"],
  },

  // ---------- Herramientas ----------
  {
    repo: "job-tracker",
    title: "Job Tracker",
    description:
      "App para gestionar postulaciones (Next.js + Drizzle) que sirve como referencia de una configuración avanzada de GitHub Copilot: agentes, prompts, skills y specs.",
    category: "tool",
    tags: ["GitHub Copilot", "Next.js"],
  },
  {
    repo: "token-calculator-pro",
    title: "Token Calculator",
    description: "Estimador de tokens para prompts y respuestas de modelos de IA.",
    category: "tool",
    tags: ["IA", "LLM"],
    demo: "https://token-calculator-pro.vercel.app",
  },
  {
    repo: "buddy-writer",
    title: "Buddy Writer",
    description: "App para escribir y mantener al día documentación técnica.",
    category: "tool",
    tags: ["React", "Documentación"],
    demo: "https://buddy-writer.vercel.app",
  },
];

export const categoryLabel: Record<"es" | "en", Record<ProjectCategory, string>> = {
  es: { "open-source": "Open source", tool: "Herramientas", talk: "Charlas y talleres" },
  en: { "open-source": "Open source", tool: "Tools", talk: "Talks & workshops" },
};

// English text for each project (title only when it changes). Event names stay as they are.
const projectEn: Record<string, { title?: string; description: string; talk?: string }> = {
  "gen-ai-google-pair": { title: "From the model to trust", description: "A web presentation on designing generative AI people can trust, based on Google PAIR (People + AI Research). Works offline." },
  "web-gen-ui-boyaconf": { title: "Frictionless generative UI", description: "Farmers' market: an assistant with generative UI and Gemini Nano in the browser, plus the talk deck on rendering, streaming and state for fast, accessible interfaces." },
  "web-devfest26-lima": { title: "DevFest Lima 2026: generative UI and DevTools for agents", description: "Code, demos and guides from two talks: Nido, an apartment finder with generative UI, and Mesa, restaurant bookings with a panel for debugging agents." },
  "web-mcp-devfest26-cusco": { title: "WebMCP in action", description: "Ruta Chasqui, a marketplace of experiences in Cusco with 8 WebMCP tools, plus the interactive deck and a guide so your coding agent can make your site agentic." },
  "web-performance-gen-ui": { title: "Web performance in the era of generative UI", description: "An interactive deck with a presenter console and an attendee app, plus Mercadito: a shopping assistant with streaming generative UI and a performance lab." },
  "fluid-generative-ui": { description: "Two apps for the talk on AI-generated UI without layout shifts or latency: performance, structured outputs and WebMCP." },
  "webmcp-action": { description: "A WebMCP demo, the proposed standard that lets a page expose its features as tools for AI agents." },
  "agentic-web-starter": { title: "Agentic Web Starter · GoFest codelabs", description: "Monorepo with every GoFest Bogotá codelab: an offline-first client with Gemini Nano, a multi-agent orchestrator with Gemini Flash and a codelab-style presentation app." },
  "multi-agent-workflow": { description: "Full-stack travel planner built with Google's Agent Development Kit in TypeScript: parallel and sequential agents." },
  "travel-planner-multiagent": { title: "Multi-agent Travel Planner", description: "A version using the Gemini API and ADK-inspired orchestration patterns (ParallelAgent + SequentialAgent)." },
  "contextual-ai-panel": { title: "Contextual help panel with Built-in AI", description: "A panel that summarizes the page and generates FAQs with the browser's Summarizer and Prompt APIs, plus View Transitions and Anchor Positioning." },
  "build-with-ai-santa-cruz": { description: "Web slides for the workshop on Built-in AI and modern CSS standards." },
  "self-diagnosing-saas": { description: "A React dashboard that exposes its internal context through WebMCP so an AI agent can diagnose bugs from the browser." },
  "web-mcp-debugging": { description: "A 22-slide web presentation on Web MCP and modern AI-assisted debugging, with a self-diagnosing SaaS dashboard as the demo." },
  "hypercart-lab": { description: "A React e-commerce app with performance problems you can switch on to practice debugging with Chrome DevTools." },
  "chrome-devtools-work": { title: "DevTools + AI in Action", description: "An app built with GitHub Spark to practice Chrome DevTools and its new AI features." },
  "github-workshop-guid": { title: "Hands-on guide to GitHub and Copilot", description: "Repositories, branches, pull requests, issues, workflows and GitHub Copilot, explained with exercises." },
  "taller-github-copilot": { title: "GitHub Copilot workshop", description: "Step-by-step modules to boost your productivity with generative AI: from autocomplete to agents." },
  "angular-kanban-workshop": { title: "Angular Kanban Board", description: "A workshop to build a Kanban board while reviewing components, directives, modules, services, routing and the CDK." },
  "recursos-frontend": { title: "Frontend Resources", description: "A collaborative guide with resources to learn frontend: courses, docs, tools, communities and more. Open to contributions." },
  "profile-generator": { description: "Create READMEs for your GitHub profile with a drag & drop interface and live preview, no Markdown needed." },
  "ai-playbook-reposito": { description: "A reference guide and sample package for structuring agents, skills, prompts, commands and policies in a repository." },
  "vscode-checksemantic": { description: "A VS Code extension that finds and helps fix HTML semantics and accessibility issues based on WCAG 2.2." },
  "metamorfosis-angular": { title: "Angular Metamorphosis", description: "Leveled workshops (caterpillar, chrysalis, butterfly) for people getting started with Angular. Part of Hacktoberfest." },
  "angular-challenges": { description: "A Gitbook with Angular concepts and hands-on challenges in mini apps to learn by doing." },
  "job-tracker": { description: "A job application tracker (Next.js + Drizzle) that doubles as a reference for an advanced GitHub Copilot setup: agents, prompts, skills and specs." },
  "token-calculator-pro": { description: "A token estimator for AI model prompts and responses." },
  "buddy-writer": { description: "An app to write and keep technical documentation up to date." },
};
const tagEn: Record<string, string> = { IA: "AI", Agentes: "Agents", "Documentación": "Docs", Comunidad: "Community", Talleres: "Workshops", Accesibilidad: "Accessibility" };

/** A project with its text in the given language. */
export function localizeProject(p: Project, lang: "es" | "en"): Project {
  if (lang === "es") return p;
  const en = projectEn[p.repo];
  return { ...p, ...en, title: en?.title ?? p.title, talk: en?.talk ?? p.talk, tags: p.tags.map((t) => tagEn[t] ?? t) };
}

/** Projects to show, most recently updated first. Repos GitHub does not return are hidden. */
export function visibleProjects(stats: Map<string, { pushedAt: string }>): Project[] {
  return projects
    .filter((p) => stats.size === 0 || stats.has(p.repo))
    .sort((a, b) => (stats.get(b.repo)?.pushedAt ?? "").localeCompare(stats.get(a.repo)?.pushedAt ?? ""));
}
