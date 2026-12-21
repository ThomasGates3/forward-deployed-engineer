"use client";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cardImage, demos } from "@/content/gallery";
import { SectionHeading } from "@/components/ui";
import { Stagger, StaggerItem } from "@/components/motion";

export function Gallery() {
  return (
    <section className="lobby" data-testid="lobby">
      <div className="container-x relative pb-20 md:pb-28">
        <div id="gallery" className="scroll-mt-4 pt-16 md:pt-20">
          <SectionHeading
            title="Working AI tools you can use right now."
            sub="Live projects, not screenshots. Two are standalone production apps. The four hosted here are free to try and rate-limited, and if you hit a limit you get a saved example instead of an error. The last one is a model I trained and measured, with the full results."
          />
          <MotionConfig reducedMotion="user">
            <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {demos.map((d) => (
                <StaggerItem key={d.id} id={d.id} className="h-full scroll-mt-6">
                  <article className="lobby-card group" data-testid={`card-${d.id}`}>
                    <picture className="lobby-thumb">
                      <source type="image/avif" srcSet={cardImage(d.id, "avif")} />
                      <source type="image/webp" srcSet={cardImage(d.id, "webp")} />
                      <img src={cardImage(d.id, "jpg")} alt="" width={800} height={450} loading="lazy" decoding="async" />
                    </picture>
                    <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-cream">{d.tag}</span>
                      <span className="text-[color:var(--cs-steel)]">{d.external ? "External app ↗" : d.writeup ? "Results" : "Live"}</span>
                    </div>
                    <h3 className="font-display text-xl leading-tight text-[color:var(--cs-text)]">{d.name}</h3>
                    <p className="text-[15px] leading-[1.55] text-[color:var(--cs-silver)]">{d.value}</p>
                    <div className="mt-auto pt-2">
                      <Link
                        href={d.href ?? `/tools/${d.id}`}
                        className="lobby-try"
                        data-testid={`try-${d.id}`}
                        {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {d.writeup ? "See results" : "Try it"} {d.external ? <ExternalLink className="h-3.5 w-3.5" aria-hidden /> : <span aria-hidden>→</span>}
                        {d.external && <span className="sr-only">(opens in a new tab)</span>}
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </MotionConfig>
          <p className="mt-10">
            <a href="#contact" className="cs-link" data-testid="lobby-talk">
              Let&apos;s talk <span aria-hidden>↓</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
