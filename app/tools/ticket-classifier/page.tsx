import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui";
import { approaches, perCategory, pct, TEST_SET } from "@/content/ticket-classifier";

export const metadata: Metadata = {
  title: "Support ticket classifier: a fine-tuned small model vs a frontier LLM",
  description:
    "I fine-tuned DistilBERT to route real IT helpdesk tickets to six teams and compared it with a frontier LLM API on the same held-out test set: accuracy, per-category F1, latency, and cost.",
};

const CODE = "https://github.com/ThomasGates3/forward-deployed-engineer/tree/main/ticket-classifier";
const DATASET = "https://huggingface.co/datasets/tasksource/it-support-tickets";

const FINDINGS: Array<[string, string]> = [
  [
    "The small model wins overall, mostly on one category.",
    "This helpdesk files many tickets that sound like account or mailbox work under its catch-all \"Support general\" queue. The LLM reasonably sends those to Active Directory or O365. The fine-tuned model learned the house convention from the labeled examples: it catches about 90% of Support general tickets, the LLM about 35%.",
  ],
  [
    "On macro F1 the race is close.",
    "Macro F1 weights all six categories equally, so the big Support general gap matters less there: 0.705 against 0.685 for the few-shot LLM, which is within noise for a 295-ticket test set.",
  ],
  [
    "The LLM is better on several categories and needs no training.",
    "It wins on Active Directory, Computer-Services, and Fileservice. Adding 18 labeled examples to the prompt lifted its accuracy by 4 points, but a handful of examples cannot teach every house rule.",
  ],
  [
    "Active Directory is the small model's weak spot.",
    "It is a small class (102 training tickets), and the model pushes uncertain tickets toward the large Support general class. It only finds 24% of them.",
  ],
  [
    "Cost is not what decides it at this volume.",
    "At $0.93 to $1.40 per 1,000 tickets, even 10,000 tickets a month costs about $9 to $14 through the API. The real differences are accuracy on the company's own categories, speed (16 ms against about a second), and keeping ticket text in-house.",
  ],
];

const LIMITATIONS = [
  "One training run with one random seed. With 295 test tickets, differences of 2 to 3 points are within noise. The 14-point gap to the zero-shot LLM is not.",
  "The minority classes have only 21 to 25 test tickets each, so their per-category numbers are rough.",
  "The labels are noisy. Tickets about leaving employees, for example, appear under both Active Directory and Support general, so some errors are really labeling disagreements.",
  "The base model was trained on English only. Some tickets are in German, Portuguese, or Spanish, which the LLM handles natively.",
  "No hyperparameter search, and the test set was never used for a training decision. Training loss was still falling at epoch 3, so there is likely more to gain.",
  "LLM latency depends on the network and API load at the time of the run. The small model's confidence score is not calibrated.",
];

const NEXT = [
  "Class-weighted loss or oversampling to lift Active Directory recall.",
  "A validation split carved from the training data to pick epochs and learning rate honestly.",
  "A multilingual base model, since some tickets are not in English.",
  "Route by confidence: send low-confidence predictions to a person or to the LLM.",
  "Several seeds or cross-validation, to put error bars on every number here.",
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14" aria-labelledby={id}>
      <h2 id={id} className="font-display text-2xl text-cream">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const ms = (n: number) => `${n.toLocaleString("en-US")} ms`;
const cost = (n: number) => (n === 0 ? "No per-request fee" : `$${n.toFixed(2)} per 1,000`);
const best = (vals: number[], i: number) => vals[i] === Math.max(...vals);

export default function Page() {
  const [ft, , few] = approaches;
  return (
    <main className="min-h-screen w-full bg-ink text-cream">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-5 md:px-10 md:py-16">
        <Link
          href="/#ticket-classifier"
          data-testid="back-link"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition hover:text-accent"
        >
          ← Back to portfolio
        </Link>

        <header className="mt-8 max-w-2xl">
          <p className="eyebrow mb-3 font-mono text-[11px] uppercase tracking-wider text-accent">Fine-tuning experiment</p>
          <h1 className="font-display text-section text-cream">Train a small model, or call a big one?</h1>
          <p className="mt-4 text-muted">
            A helpdesk gets free-text tickets and someone has to decide which team handles each one. I fine-tuned a small
            transformer (DistilBERT, 66M parameters) with PyTorch on {TEST_SET.train.toLocaleString("en-US")} real,
            labeled IT tickets, served it behind a FastAPI endpoint, and compared it with a frontier LLM called through its
            API, zero-shot and with examples. All three were scored on the same {TEST_SET.tickets} held-out tickets.
          </p>
          <p className="mt-4 text-sm text-muted">
            <a href={CODE} className="text-accent underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
              Code, data, and raw results on GitHub ↗
            </a>
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-3" data-testid="headline">
          <Card className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Accuracy</p>
            <p className="mt-2 font-display text-3xl text-cream">{pct(ft.accuracy)}</p>
            <p className="mt-1 text-sm text-muted">against {pct(few.accuracy)} for the LLM with examples</p>
          </Card>
          <Card className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Median latency</p>
            <p className="mt-2 font-display text-3xl text-cream">{ms(ft.medianMs)}</p>
            <p className="mt-1 text-sm text-muted">on a 4-core CPU, against {ms(few.medianMs)} for the API</p>
          </Card>
          <Card className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Training time</p>
            <p className="mt-2 font-display text-3xl text-cream">6 min</p>
            <p className="mt-1 text-sm text-muted">on a CPU, no GPU needed</p>
          </Card>
        </div>

        <Section id="results" title="Results">
          <p className="max-w-2xl text-muted">
            Test set: {TEST_SET.tickets} tickets the models never saw in training. {TEST_SET.novel} of them have no
            near-duplicate in the training data, which is what the novel column measures.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-edge">
            <table className="w-full min-w-[640px] text-left text-sm" data-testid="results-table">
              <thead className="bg-surface/70 font-mono text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Approach</th>
                  <th className="px-4 py-3">Accuracy</th>
                  <th className="px-4 py-3">Macro F1</th>
                  <th className="px-4 py-3">Novel tickets</th>
                  <th className="px-4 py-3">Median / p95</th>
                  <th className="px-4 py-3">Cost</th>
                </tr>
              </thead>
              <tbody>
                {approaches.map((a, i) => (
                  <tr key={a.key} className="border-t border-edge">
                    <td className={`px-4 py-3 ${i === 0 ? "text-cream" : "text-muted"}`}>{a.name}</td>
                    <td className="px-4 py-3 font-mono text-cream">{pct(a.accuracy)}</td>
                    <td className="px-4 py-3 font-mono text-cream">{a.macroF1.toFixed(3)}</td>
                    <td className="px-4 py-3 font-mono text-cream">{pct(a.novelAccuracy)}</td>
                    <td className="px-4 py-3 font-mono text-muted">
                      {ms(a.medianMs)} / {ms(a.p95Ms)}
                    </td>
                    <td className="px-4 py-3 text-muted">{cost(a.costPer1k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            Latency is one ticket per request, end to end. The API time includes the network round trip. API cost is
            computed from the token counts returned for every request, at list prices. The small model has no
            per-request fee, but hosting it is not free.
          </p>
        </Section>

        <Section id="per-category" title="Per category">
          <p className="max-w-2xl text-muted">F1 score for each team&apos;s queue. Higher is better; the best in each row is highlighted.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-edge">
            <table className="w-full min-w-[560px] text-left text-sm" data-testid="category-table">
              <thead className="bg-surface/70 font-mono text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Fine-tuned</th>
                  <th className="px-4 py-3">LLM zero-shot</th>
                  <th className="px-4 py-3">LLM few-shot</th>
                </tr>
              </thead>
              <tbody>
                {perCategory.map((row) => (
                  <tr key={row.category} className="border-t border-edge">
                    <td className="px-4 py-3 text-cream">{row.category}</td>
                    {row.f1.map((v, i) => (
                      <td key={i} className={`px-4 py-3 font-mono ${best(row.f1, i) ? "text-accent" : "text-muted"}`}>
                        {v.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-edge bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/ticket-classifier/confusion-finetuned.png"
                alt="Confusion matrix for the fine-tuned model. Rows are the true category, columns the predicted one. Most tickets sit on the diagonal; the largest error is Active Directory tickets predicted as Support general."
                width={1125}
                height={975}
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-full max-w-2xl"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">
              Fine-tuned model. Rows are the true category, columns what it predicted; the diagonal is correct.
            </figcaption>
          </figure>
        </Section>

        <Section id="findings" title="What the numbers say">
          <div className="space-y-3">
            {FINDINGS.map(([head, body]) => (
              <Card key={head} className="p-5">
                <p className="text-cream">{head}</p>
                <p className="mt-2 text-sm text-muted">{body}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="data" title="Data and method">
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted">
            <li>
              Real tickets from an IT support company, labeled by three support professionals, with personal data masked
              by the authors (
              <a href={DATASET} className="text-accent underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
                tasksource/it-support-tickets
              </a>
              , CC BY 4.0, originally by Leonardo Santiago Benitez Pereira).
            </li>
            <li>
              Exact duplicates removed first (2,229 rows down to 1,477), so the same automated message can&apos;t sit on
              both sides of the split. One category with only 2 unique tickets was dropped.
            </li>
            <li>A fresh stratified 80/20 split: {TEST_SET.train.toLocaleString("en-US")} training and {TEST_SET.tickets} test tickets.</li>
            <li>DistilBERT with a new 6-way head: 3 epochs, batch size 16, learning rate 5e-5, 128 tokens max.</li>
            <li>
              The LLM got the six categories with a one-line description each and had to answer with one of the six labels
              as structured JSON, so there were no parsing failures. The few-shot version adds 3 training tickets per
              category. No errors and no refusals.
            </li>
          </ul>
        </Section>

        <Section id="limits" title="Limitations">
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted">
            {LIMITATIONS.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Section>

        <Section id="next" title="What I'd do next">
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted">
            {NEXT.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  );
}
