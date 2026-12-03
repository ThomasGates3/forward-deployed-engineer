// Results of the support-ticket classifier experiment in /ticket-classifier.
// Copied from ticket-classifier/reports/*_metrics.json; tests/unit/ticket-classifier.test.ts
// fails if these drift from the recorded run. No vendor or model names on the public site.

export type Approach = {
  key: "finetuned" | "zero_shot" | "few_shot";
  file: string; // metrics file in ticket-classifier/reports
  name: string;
  accuracy: number; // 0-1
  macroF1: number;
  novelAccuracy: number;
  medianMs: number;
  p95Ms: number;
  costPer1k: number; // USD per 1,000 tickets; 0 = no per-request fee
};

export const TEST_SET = { tickets: 295, novel: 270, train: 1180, classes: 6 };

export const approaches: Approach[] = [
  { key: "finetuned", file: "finetuned_metrics.json", name: "Fine-tuned small model (DistilBERT, on a CPU)", accuracy: 0.769, macroF1: 0.705, novelAccuracy: 0.763, medianMs: 16, p95Ms: 33, costPer1k: 0 },
  { key: "zero_shot", file: "claude_zero_shot_metrics.json", name: "Frontier LLM API, zero-shot", accuracy: 0.624, macroF1: 0.637, novelAccuracy: 0.644, medianMs: 1339, p95Ms: 3186, costPer1k: 0.93 },
  { key: "few_shot", file: "claude_few_shot_metrics.json", name: "Frontier LLM API, few-shot (18 examples)", accuracy: 0.664, macroF1: 0.685, novelAccuracy: 0.681, medianMs: 812, p95Ms: 2083, costPer1k: 1.4 },
];

// F1 per category, in the same order as `approaches`.
export const perCategory: Array<{ category: string; f1: [number, number, number] }> = [
  { category: "Active Directory", f1: [0.35, 0.40, 0.47] },
  { category: "Computer-Services", f1: [0.82, 0.86, 0.91] },
  { category: "Fileservice", f1: [0.87, 0.94, 0.94] },
  { category: "O365", f1: [0.76, 0.65, 0.67] },
  { category: "Software", f1: [0.60, 0.51, 0.64] },
  { category: "Support general", f1: [0.83, 0.46, 0.48] },
];

export const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
