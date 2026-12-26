"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

interface ProjectTabsProps {
  projects: ReactNode;
  sideProjects: ReactNode;
}

export function ProjectTabs({ projects, sideProjects }: ProjectTabsProps) {
  const id = useId();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = [
    { label: "Projects", content: projects },
    { label: "Side projects", content: sideProjects },
  ];

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (active + 1) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Project type" className="flex gap-5 border-b border-border mb-4">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className={`-mb-px pb-2 text-xl font-semibold border-b-2 transition-colors ${
              active === i
                ? "border-foreground text-foreground"
                : "border-transparent text-text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Both panels stay in the HTML so search engines see them. */}
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={active !== i}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
