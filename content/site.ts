// Copy that used to live in the city-scroll stages, as on production.
export const PROJECTS_HREF = "#gallery";

export const navItems = [
  { label: "Projects", href: PROJECTS_HREF },
  { label: "How I work", href: "#how" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "#contact" },
];

export const proof = [
  {
    title: "Production LLM apps.",
    body: "Keys server-side, rate limits, graceful fallbacks. Every demo on this page is live.",
  },
  { title: "RAG search", body: "Chunked retrieval, answers cited to the source.", href: "#doc-qa" },
  { title: "Agentic copilot", body: "Real tool calls. A human approves the risky ones.", href: "#ops-copilot" },
  {
    title: "Output, graded before it ships.",
    body: "Evals for an IAM policy prompt: 12 cases, 4 adversarial, each output graded by unit-tested rules.",
    href: "#evals",
  },
];
