"use client";

import {
  BarChart3,
  CreditCard,
  Grid2X2,
  Printer,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workflow } from "@/content/products";

const icons = [ShoppingBag, ReceiptText, Printer, CreditCard, BarChart3];

export function PosStory() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const step = workflow[active];

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
    );
    const steps = list.current?.querySelectorAll<HTMLLIElement>("[data-step]");
    if (!steps?.length) return;
    let observer: IntersectionObserver;
    function watchCenter() {
      observer?.disconnect();
      const viewport = window.innerHeight;
      const margin = Math.floor(viewport * 0.46);
      observer = new IntersectionObserver(
        (entries) => {
          if (!desktop.matches) return;
          const visibleSteps = entries.filter((entry) => entry.isIntersecting);
          const distance = ({
            boundingClientRect: rect,
          }: IntersectionObserverEntry) =>
            Math.abs(rect.top + rect.height / 2 - viewport / 2);
          const current = visibleSteps.sort(
            (a, b) => distance(a) - distance(b),
          )[0];
          if (current)
            setActive(Number((current.target as HTMLElement).dataset.step));
        },
        { rootMargin: `-${margin}px 0px -${margin}px 0px` },
      );
      steps?.forEach((element) => observer.observe(element));
    }

    watchCenter();
    window.addEventListener("resize", watchCenter);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", watchCenter);
    };
  }, []);

  useEffect(() => {
    const element = view.current;
    if (
      !element ||
      active === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let activeEffect = true;
    let transition: { stop: () => void } | undefined;
    void import("motion/mini").then(({ animate }) => {
      if (!activeEffect) return;
      transition = animate(
        element,
        { transform: ["translateY(5px)", "translateY(0px)"] },
        { duration: 0.22 },
      );
    });
    return () => {
      activeEffect = false;
      transition?.stop();
    };
  }, [active]);

  return (
    <section
      className="section pos-story"
      id="akis"
      aria-labelledby="pos-workflow-title"
    >
      <div className="wrap">
        <header className="narrative-heading">
          <h2 id="pos-workflow-title">Siparişten vardiya kapanışına</h2>
          <p>
            Bir masanın siparişten kasa kapanışına kadar hangi adımlardan
            geçtiğini görün.
          </p>
        </header>
        <div className="story-grid">
          <ol className="story-steps" ref={list}>
            {workflow.map((item, index) => {
              const Icon = icons[index];
              return (
                <li key={item.title} data-step={index}>
                  <button
                    type="button"
                    className="step-choice"
                    aria-pressed={active === index}
                    aria-controls="pos-story-screen"
                    onClick={() => setActive(index)}
                  >
                    <span className="step-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon size={20} aria-hidden="true" />
                    <strong>{item.title}</strong>
                  </button>
                  <p>{item.text}</p>
                  <dl className="mobile-step-example">
                    {item.rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ol>
          <figure className="story-figure" id="pos-story-screen">
            <div className="pos-screen">
              <div className="screen-top">
                <span>
                  <span className="screen-dot" /> Dixora POS
                </span>
                <span>Salon · Merkez</span>
              </div>
              <div className="screen-body">
                <div className="screen-rail" aria-hidden="true">
                  <Grid2X2 size={19} />
                  {icons.map((Icon, index) => (
                    <span key={index} data-current={active === index}>
                      <Icon size={17} />
                    </span>
                  ))}
                </div>
                <div className="screen-content" ref={view} aria-live="polite">
                  <p className="screen-context">{step.title}</p>
                  <h3>{step.view}</h3>
                  <dl>
                    {step.rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="screen-note">
                    <span className="screen-dot" />
                    {step.footer}
                  </span>
                </div>
              </div>
            </div>
            <figcaption>
              Temsili iş akışı · {active + 1} / {workflow.length}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
