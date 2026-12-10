"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const nav = [
  { href: "#menu", label: "Меню" },
  { href: "#about", label: "Биз ҳақимизда" },
  { href: "#menu", label: "Бар" },
  { href: "#location", label: "Манзил" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[68px] md:px-10">
        <a href="#top" aria-label="TEMA — Georgian Restaurant">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/tema-wordmark.svg" alt="TEMA Georgian Restaurant" className="h-9 w-auto md:h-11" />
        </a>

        <nav aria-label="Асосий" className="hidden items-center gap-10 font-serif text-lg lg:flex">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="transition-colors hover:text-white/70">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-2 font-serif text-base md:flex" aria-label="Тил">
            <span aria-current="true">ЎЗ</span>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <span className="text-muted">РУ</span>
          </div>
          <a
            href="#booking"
            className="hidden rounded-[6px] bg-red px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[#a80d26] md:inline-block"
          >
            Стол буюртма
          </a>
          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Менюни очиш"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" size={26} />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          className="fixed inset-0 z-50 flex flex-col bg-bg px-5"
        >
          <div className="flex h-16 items-center justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/tema-wordmark.svg" alt="TEMA" className="h-9 w-auto" />
            <button type="button" className="-mr-2 p-2" aria-label="Ёпиш" onClick={() => setOpen(false)} autoFocus>
              <Icon name="close" size={26} />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-6 font-serif text-3xl">
            {nav.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex items-center gap-2 font-serif text-lg">
            <span>ЎЗ</span>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <span className="text-muted">РУ</span>
          </div>
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-auto mb-8 rounded-[6px] bg-red py-3.5 text-center font-semibold"
          >
            Стол буюртма
          </a>
        </div>
      )}
    </header>
  );
}
