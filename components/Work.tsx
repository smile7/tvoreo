"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { HScroll } from "./HScroll";
import { useDictionary } from "@/components/i18n/LocaleProvider";

function useDeferUntilVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [load, setLoad] = useState(false);
  const [priority, setPriority] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
    };

    if (inView()) {
      setLoad(true);
      setPriority(true);
      return;
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px 20%" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref: ref as RefObject<T>, load, priority };
}

function Ph({ children }: { children: React.ReactNode }) {
  return <span className="ph-inline">{children}</span>;
}

const SHOTS: Record<string, { src: string; width: number; height: number; device: "desk" | "phone" }> = {
  museum: { src: "/work/museum-tablet.avif", width: 1024, height: 767, device: "desk" },
  food: { src: "/work/restaurant-desktop.avif", width: 1024, height: 576, device: "desk" },
  qr: { src: "/work/restaurant-mobile.avif", width: 560, height: 1024, device: "phone" },
  dentist: { src: "/work/rumi-dent-desktop.avif", width: 1600, height: 809, device: "desk" },
  manufacturing: { src: "/work/stem-mobile.avif", width: 560, height: 1024, device: "phone" },
  "online-store": { src: "/work/shahmatnoto-kralstvo-mobile.avif", width: 600, height: 1098, device: "phone" },
};

function ProjectShot({
  shot,
}: {
  shot: { src: string; alt: string; width: number; height: number; device: "desk" | "phone" };
}) {
  const { ref, load, priority } = useDeferUntilVisible<HTMLDivElement>();
  const sizes =
    shot.device === "phone" ? "(min-width: 1024px) 160px, 42vw" : "(min-width: 1024px) 340px, 75vw";
  const className = shot.device === "phone" ? "shot-phone" : "shot-desk";

  return (
    <div ref={ref} className={className}>
      {load ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
        />
      ) : null}
    </div>
  );
}

export function Work() {
  const w = useDictionary().work;

  const head = (
    <div className="wrap work-head">
      <p className="kicker">{w.kicker}</p>
      <h2 id="work-title" className="h2">
        {w.title} <span className="accent-u">{w.titleAccent}</span>
      </h2>
      <p className="sec-lede">{w.lede}</p>
    </div>
  );

  return (
    <section className="work" id="proekti" aria-labelledby="work-title">
      <HScroll head={head}>
        <article className="case case-a" data-cursor={w.cursorView}>
          <div className="case-media">
            <div className="frame-desk">
              <div className="fd-bar">
                <i />
                <i />
                <i />
                <span>all4ruse.com</span>
              </div>
              <Image
                src="/work/all4ruse-desktop.avif"
                alt={w.featuredDesktopAlt}
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 640px, 90vw"
                loading="eager"
              />
            </div>
            <div className="frame-phone">
              <Image
                src="/work/all4ruse-mobile.avif"
                alt={w.featuredMobileAlt}
                width={520}
                height={1125}
                sizes="180px"
                loading="eager"
              />
            </div>
          </div>
          <div className="case-body">
            <p className="case-meta">
              <span className="pill pill-a">{w.featuredPill}</span> {w.featuredMeta} <Ph>{w.phYear}</Ph>
            </p>
            <h3>{w.featuredTitle}</h3>
            <p>{w.featuredText}</p>
            <dl className="case-kpi">
              <div>
                <dt>{w.kpiRegistrations}</dt>
                <dd>
                  <Ph>300+</Ph>
                </dd>
              </div>
              <div>
                <dt>{w.kpiEvents}</dt>
                <dd>
                  <Ph>150+</Ph>
                </dd>
              </div>
              <div>
                <dt>{w.kpiVisits}</dt>
                <dd>
                  <Ph>7000+</Ph>
                </dd>
              </div>
            </dl>
            <div className="case-links">
              <a href="https://all4ruse.com" target="_blank" rel="noopener" className="link-arrow">
                all4ruse.com <span aria-hidden="true">↗</span>
              </a>
              <span className="muted-s">
                {w.caseStudySoon} <Ph>{w.phSoon}</Ph>
              </span>
            </div>
          </div>
        </article>

        {w.others.map((o) => {
          const meta = SHOTS[o.k];
          const shot = meta && o.shotAlt ? { ...meta, alt: o.shotAlt } : null;
          return (
            <article className="case case-s" key={o.k} data-cursor={w.cursorSoon}>
              <div className="case-media">
                {shot ? (
                  <ProjectShot shot={shot} />
                ) : (
                  <div className="il il-more">
                    <span>{w.screenPlaceholder}</span>
                  </div>
                )}
              </div>
              <div className="case-body">
                <p className="case-meta">
                  {o.sector} · <Ph>{o.who}</Ph>
                </p>
                <h3>{o.title}</h3>
                <p className="ph-text">{o.text}</p>
              </div>
            </article>
          );
        })}

        <a className="case case-end" href="#proekti" data-cursor={w.allCursor}>
          <span className="ce-n">{w.allProjects}</span>
          <span className="ce-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </HScroll>
    </section>
  );
}