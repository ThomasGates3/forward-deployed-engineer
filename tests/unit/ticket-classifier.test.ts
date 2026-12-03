// Guards the classifier write-up against drifting from the recorded run.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { approaches, perCategory, pct, TEST_SET } from "@/content/ticket-classifier";
import { demos } from "@/content/gallery";

const reports = join(process.cwd(), "ticket-classifier", "reports");
const load = (f: string) => JSON.parse(readFileSync(join(reports, f), "utf8"));

describe("ticket classifier copy matches the recorded metrics", () => {
  for (const [i, a] of approaches.entries()) {
    const m = load(a.file);
    it(`${a.key}: headline numbers`, () => {
      expect(m.n).toBe(TEST_SET.tickets);
      expect(m.accuracy_novel.n).toBe(TEST_SET.novel);
      expect(a.accuracy).toBeCloseTo(m.accuracy, 3);
      expect(a.macroF1).toBeCloseTo(m.macro_f1, 3);
      expect(a.novelAccuracy).toBeCloseTo(m.accuracy_novel.accuracy, 3);
      expect(Math.abs(a.medianMs - m.latency_ms_median)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(a.p95Ms - m.latency_ms_p95)).toBeLessThanOrEqual(0.5);
      expect(a.costPer1k).toBeCloseTo(m.cost_usd_per_1k_tickets ?? 0, 2);
    });
    it(`${a.key}: per-category F1`, () => {
      for (const row of perCategory) expect(row.f1[i]).toBeCloseTo(m.per_class[row.category]["f1-score"], 2);
      expect(perCategory).toHaveLength(Object.keys(m.per_class).length);
    });
  }
  it("gallery card quotes the real numbers and names no vendor or model", () => {
    const card = demos.find((d) => d.id === "ticket-classifier")!;
    expect(card.value).toContain(pct(approaches[0].accuracy));
    expect(card.value).toContain(pct(approaches[2].accuracy));
    expect(card.value).toContain(`${TEST_SET.tickets}`);
    expect(`${card.tag} ${card.value} ${approaches.map((a) => a.name).join(" ")}`).not.toMatch(/claude|opus|haiku|sonnet|anthropic|gpt|openai|gemini/i);
  });
});
