"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contact, nav } from "@/content/profile";
import { EASE } from "./motion/Reveal";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section sits in the middle of the viewport.
  useEffect(() => {
    if (!onHome) return setActive("");
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const clearAtTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, [onHome]);

  // Every in-page link on the site: smooth-scroll (even when the hash is already in the URL) and close the menu.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      setOpen(false);
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100]">
        <div
          className={`shell flex items-center justify-between transition-[padding] duration-500 ${scrolled ? "py-3" : "py-5 sm:py-6"}`}
        >
          <Link
            href={onHome ? "#top" : "/"}
            aria-label="Brhampal Singh — home"
            className={`rounded-full border transition-colors duration-500 ${
              scrolled ? "border-white/10 bg-midnight/75 py-1 pr-4 pl-1 backdrop-blur-xl" : "border-transparent"
            }`}
          >
            <Logo />
          </Link>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-midnight/75 p-1.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:block"
          >
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.id} className="relative">
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Link
                    href={href(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[0.8rem] font-medium transition-colors duration-300 ${
                      active === item.id ? "text-midnight" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={href("contact")}
              className="group hidden items-center gap-2 rounded-full border border-white/25 bg-electric px-5 py-3 shadow-[0_10px_30px_-10px_rgba(10,16,34,0.6)] text-[0.8rem] font-semibold text-white transition-colors hover:bg-white hover:text-midnight sm:inline-flex"
            >
              Let&rsquo;s Connect
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative grid size-12 place-items-center rounded-full border border-white/10 bg-midnight/80 backdrop-blur-xl lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[90] flex flex-col bg-midnight px-5 pt-28 pb-10 text-white sm:px-8 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul>
                {nav.map((item, i) => (
                  <li key={item.id} className="overflow-hidden border-b border-white/10">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                    >
                      <Link
                        href={href(item.id)}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-4 font-display text-4xl font-semibold tracking-[-0.03em]"
                      >
                        <span className="font-sans text-xs font-medium tracking-normal text-electric-soft">0{i + 1}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto space-y-1 text-sm text-silver"
            >
              <a href={`mailto:${contact.email}`} className="block text-white">
                {contact.email}
              </a>
              <a href={`tel:${contact.phoneHref}`} className="block">
                {contact.phoneDisplay}
              </a>
              <p>{contact.location}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
