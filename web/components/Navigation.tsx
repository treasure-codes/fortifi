"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/gps", label: "GPS", icon: "gps" },
  { href: "/ask", label: "Ask Fort", icon: "fort" },
  { href: "/builds", label: "Builds", icon: "builds" },
  { href: "/squad", label: "Squad", icon: "squad" },
];

function NavIcon({ icon, active }: { icon: string; active: boolean }) {
  const color = active ? "#2563EB" : "#7B9CC4";

  if (icon === "fort") {
    return (
      <div
        className="w-10 h-10 -mt-5 rounded-full flex items-center justify-center"
        style={{
          background: active ? "rgba(37,99,235,0.2)" : "#0C1829",
          border: `2px solid ${active ? "#2563EB" : "#1A2F50"}`,
        }}
      >
        <Image src="/fort-fox.png" alt="Fort" width={28} height={28} />
      </div>
    );
  }

  const paths: Record<string, JSX.Element> = {
    home: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    gps: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
    builds: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    squad: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  };

  return paths[icon] || null;
}

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-end pb-2 pt-3 px-2"
      style={{
        background: "rgba(6,13,26,0.97)",
        borderTop: "1px solid #1A2F50",
        backdropFilter: "blur(12px)",
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname?.startsWith(item.href) ?? false;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-0.5 min-w-[52px] py-1 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            style={{ opacity: active ? 1 : 0.6 }}
            aria-current={active ? "page" : undefined}
          >
            <NavIcon icon={item.icon} active={active} />
            <span
              className="text-[10px] font-semibold"
              style={{ color: active ? "#2563EB" : "#7B9CC4" }}
            >
              {item.label}
            </span>
            {active && (
              <span className="w-1 h-1 rounded-full" style={{ background: "#2563EB" }} />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
