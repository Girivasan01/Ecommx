import Image from "next/image";
import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

const groups = [
  { title: "Shop", links: ["Arc One", "Aura Pad", "Sonic Air", "Nova Watch"] },
  { title: "Company", links: ["Design", "Sustainability", "Journal", "Concierge"] },
  { title: "Support", links: ["Shipping", "Returns", "Warranty", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Accessibility", "Policies"] },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-12">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.8fr]">
          <div>
            <Link href="#" className="premium-focus inline-flex items-center gap-3 rounded-full">
              <span className="flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white">
                <Image src="/webaac-logo.jpg" alt="Webaac" width={32} height={32} className="object-contain" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.32em] text-white">Webaac</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-500">
              Luxury connected technology for people who care about performance, materials, and silence.
            </p>
            <div className="mt-7 flex gap-2">
              {[Instagram, Twitter, Linkedin, Github].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  aria-label="Social link"
                  className="premium-focus flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <Icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="premium-focus rounded text-sm text-zinc-500 transition-colors hover:text-white">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-600 sm:flex-row">
          <p>Copyright 2026 Webaac. All rights reserved.</p>
          <p>Static luxury commerce concept built with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
