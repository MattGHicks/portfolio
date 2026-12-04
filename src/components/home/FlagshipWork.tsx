import Image from "next/image";
import Link from "next/link";
import { flagships } from "@/data/work";
import Reveal from "./Reveal";
import Plate from "./Plate";

// Government work leads: Revize at scale full width, then the Rankin and
// Haw River pair. Franklin and PoolPilot full width, the two concepts last.
const layout: Array<"full" | "half"> = [
  "full", "half", "half", "full", "full", "half", "half",
];

export default function FlagshipWork() {
  return (
    <section className="section" id="work">
      <div className="container">
        <header className="sec-head">
          <h2 className="serif">Selected work</h2>
          <p className="sec-meta label">
            Government work first · then products and concepts
          </p>
        </header>

        <div className="plates">
          {flagships.map((w, i) => {
            const size = layout[i] ?? "full";
            return (
              <Reveal key={w.slug} className={`plate plate--${size}`}>
                <Link
                  href={w.href}
                  className="plate-link"
                  style={{ "--plate-accent": w.accent } as React.CSSProperties}
                >
                  <Plate className="plate-media">
                    <Image
                      src={w.poster}
                      alt={`${w.title} — case study preview`}
                      fill
                      sizes={
                        size === "full"
                          ? "(max-width: 1400px) 100vw, 1360px"
                          : "(max-width: 899px) 100vw, 680px"
                      }
                      priority={i === 0}
                      style={
                        w.posterPosition
                          ? { objectPosition: w.posterPosition }
                          : undefined
                      }
                    />
                  </Plate>
                  <div className="plate-caption">
                    <span className="num plate-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="plate-text">
                      <h3 className="plate-title serif">{w.title}</h3>
                      <p className="plate-hook">{w.hook}</p>
                    </div>
                    <div className="plate-side">
                      <p className="label">{w.meta}</p>
                      <p className="label plate-tags">{w.tags.join(", ")}</p>
                      <span className="plate-cta">
                        Read the study <span aria-hidden>→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
