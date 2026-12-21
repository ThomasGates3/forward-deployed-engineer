import { proof } from "@/content/site";

export function Proof() {
  return (
    <section className="container-x py-20 md:py-28" aria-label="What I build" data-testid="proof">
      <ul className="divide-y divide-edge border-y border-edge">
        {proof.map((p) => (
          <li key={p.title} className="grid gap-3 py-8 md:grid-cols-[1fr_1.1fr] md:gap-12 md:py-10">
            <h2 className="font-display text-section text-cream">{p.title}</h2>
            <div>
              <p className="max-w-[62ch] text-muted">{p.body}</p>
              {p.href && (
                <a href={p.href} className="cs-link mt-2" data-testid={`proof-link-${p.href.slice(1)}`}>
                  See it live <span aria-hidden>→</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
