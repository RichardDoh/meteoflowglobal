"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { THEME_KEY, isThemeChoice, resolveTheme, type ThemeChoice } from "@/lib/utilities/theme";

const OPTIONS: { id: ThemeChoice; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Light theme", Icon: Sun },
  { id: "dark", label: "Dark theme", Icon: Moon },
  { id: "system", label: "Match system theme", Icon: Monitor },
];

function apply(choice: ThemeChoice) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  document.documentElement.setAttribute("data-theme", resolveTheme(choice, mq.matches));
}

export function ThemeSelector({ className = "" }: { className?: string }) {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch { /* storage unavailable */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with storage after hydration
    if (isThemeChoice(stored)) setChoice(stored);
    setReady(true);
    // Keep every selector on the page (header bar, mobile menu) in step.
    const onSync = (e: Event) => { const v = (e as CustomEvent<unknown>).detail; if (isThemeChoice(v)) setChoice(v); };
    window.addEventListener("mf-theme-change", onSync);
    return () => window.removeEventListener("mf-theme-change", onSync);
  }, []);

  useEffect(() => {
    if (choice !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [choice]);

  function select(next: ThemeChoice) {
    setChoice(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
    apply(next);
    window.dispatchEvent(new CustomEvent("mf-theme-change", { detail: next }));
  }

  return (
    <div role="group" aria-label="Colour theme" data-ready={ready || undefined} className={`inline-flex items-center rounded-full border border-hairline bg-panel-2 p-0.5 ${className}`}>
      {OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={choice === id}
          aria-label={label}
          title={label}
          onClick={() => select(id)}
          className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${choice === id ? "bg-panel text-link shadow-[var(--shadow-sm)]" : "text-muted hover:text-text"}`}
        >
          <Icon aria-hidden="true" size={16} />
        </button>
      ))}
    </div>
  );
}
