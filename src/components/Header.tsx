"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { navItems, siteInfo } from "@/lib/nav";
import PatternDivider from "@/components/PatternDivider";
import { TelLink, SmsLink } from "@/components/ContactLinks";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-teal-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 pt-6 pb-4">
        <div className="flex items-center gap-4">
          <a
            href={siteInfo.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow xTend Yourself on Facebook (opens in a new tab)"
            className="-mx-2 -my-4 inline-flex items-center px-2 py-4 text-white/80 transition hover:text-orange"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
            </svg>
          </a>
          <a
            href={siteInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow xTend Yourself on Instagram (opens in a new tab)"
            className="-mx-2 -my-4 inline-flex items-center px-2 py-4 text-white/80 transition hover:text-orange"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.56.21 1.08.52 1.5.94.42.42.73.94.94 1.5.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43-.21.56-.52 1.08-.94 1.5-.42.42-.94.73-1.5.94-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.17 4.17 0 0 1-1.5-.94 4.17 4.17 0 0 1-.94-1.5c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.21-.56.52-1.08.94-1.5.42-.42.94-.73 1.5-.94.46-.16 1.26-.35 2.43-.4C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.01-4.73.07-.96.04-1.48.2-1.83.34-.46.18-.79.39-1.13.74-.35.34-.56.67-.74 1.13-.14.35-.3.87-.34 1.83-.06 1.23-.07 1.58-.07 4.73s.01 3.5.07 4.73c.04.96.2 1.48.34 1.83.18.46.39.79.74 1.13.34.35.67.56 1.13.74.35.14.87.3 1.83.34 1.23.06 1.58.07 4.73.07s3.5-.01 4.73-.07c.96-.04 1.48-.2 1.83-.34.46-.18.79-.39 1.13-.74.35-.34.56-.67.74-1.13.14-.35.3-.87.34-1.83.06-1.23.07-1.58.07-4.73s-.01-3.5-.07-4.73c-.04-.96-.2-1.48-.34-1.83a3 3 0 0 0-.74-1.13 3 3 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.5 4.01 15.15 4 12 4Zm0 3.08A4.92 4.92 0 1 1 12 16.9 4.92 4.92 0 0 1 12 7.08Zm0 1.8a3.12 3.12 0 1 0 0 6.24 3.12 3.12 0 0 0 0-6.24Zm5.12-1.98a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
            </svg>
          </a>
        </div>

        <Link href="/" className="flex items-center">
          <Image
            src="/images/xtend-yourself-logo-glow-teal.png"
            alt="xTend Yourself Hair Salon"
            width={287}
            height={105}
            className="h-16 w-auto"
            priority
          />
        </Link>

        <div className="text-right text-sm leading-tight [font-variant:small-caps]">
          <p>
            <TelLink className="hover:text-orange">Call: {siteInfo.phone}</TelLink> |{" "}
            <SmsLink className="hover:text-orange">Text: {siteInfo.text}</SmsLink>
          </p>
          <p className="text-white/80">{siteInfo.note}</p>
        </div>
      </div>

      <nav aria-label="Primary">
        <ul className="mx-auto hidden max-w-6xl items-center justify-center gap-8 px-6 pb-5 text-[15px] font-bold text-white/90 md:flex">
          {navItems.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                className="flex min-h-[48px] items-center gap-1 py-2 transition hover:text-orange"
              >
                {item.label}
                {item.children && (
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3" aria-hidden="true">
                    <path d="M5.5 7.5 10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                )}
              </Link>
              {item.children && (
                <ul className="invisible absolute top-full left-0 z-20 w-64 bg-black/85 py-3 text-left opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="block px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-between px-6 pb-4 md:hidden">
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="min-h-[48px] min-w-[48px] rounded border border-white/40 px-4 py-2 text-sm font-bold"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          Menu
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile">
          <ul id="mobile-nav-menu" className="flex flex-col gap-1 border-t border-white/10 px-6 pb-6 md:hidden">
            {navItems.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  className="block min-h-[48px] py-3 text-sm font-bold"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 flex flex-col border-l border-white/20 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block min-h-[48px] py-3 text-xs text-white/85"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      <PatternDivider topColor="#006b69" bottomColor="#ffffff" height={110} />
    </header>
  );
}
