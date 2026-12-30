"use client";
import { useEffect, useState } from "react";
import { LangSwitch } from "./LangSwitch";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const dict = useDictionary();
  const home = dict.homePath;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <button
        className="burger"
        aria-expanded={open}
        aria-controls="mnav"
        aria-label={open ? dict.mobileNav.close : dict.mobileNav.open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <nav id="mnav" className="mnav" aria-label={dict.mobileNav.navAria} data-open={open} hidden={!open}>
        <ul>
          {items.map((n, i) => (
            <li key={n.href} style={{ ["--i" as string]: i }}>
              <a href={n.href.startsWith("#") ? `${home}${n.href}` : n.href} onClick={() => setOpen(false)}>
                <span className="mnav-n">0{i + 1}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary" href={`${home}#ocenka`} onClick={() => setOpen(false)}>
          {dict.mobileNav.cta}
        </a>
        <LangSwitch />
      </nav>
    </>
  );
}