"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import LogoutButton from "./LogoutButton";

const nav = [
  { href: "/admin", label: "Dashboard", icon: "⊡" },
  { href: "/admin/content", label: "Content", icon: "✎" },
  { href: "/admin/artists", label: "Artists", icon: "♪" },
  { href: "/admin/playlists", label: "Playlists", icon: "▶" },
  { href: "/admin/events", label: "Events", icon: "◈" },
  { href: "/admin/videos", label: "Videos", icon: "◉" },
  { href: "/admin/services", label: "Services", icon: "◆" },
  { href: "/admin/media", label: "Media", icon: "⬡" },
  { href: "/admin/submissions", label: "Submissions", icon: "↓" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "✉" },
  { href: "/admin/newsletter", label: "Newsletter", icon: "◎" },
  { href: "/admin/settings", label: "Settings", icon: "⚙" },
];

export default function AdminSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    onNavigate?.();
  }, [pathname, onNavigate]);

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-[#2a2a2a] bg-[#111111]">
      {/* Logo */}
      <div className="flex items-start justify-between border-b border-[#2a2a2a] px-5 py-4">
        <Link href="/admin" onClick={onNavigate} className="block">
          <span className="text-base font-black uppercase tracking-tight text-white">
            Kaboom<span className="text-[#b3241b]">Klub</span>
          </span>
          <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close admin navigation"
          className="-mr-2 flex h-8 w-8 shrink-0 items-center justify-center text-white/40 transition-colors hover:text-white lg:hidden"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 2l10 10M12 2L2 12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {nav.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 rounded px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "bg-[#b3241b] text-white"
                      : "text-white/50 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="w-4 text-center text-sm leading-none">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-[#2a2a2a] px-5 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            target="_blank"
            className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/30 hover:text-white/60"
          >
            View Site ↗
          </Link>
          <LogoutButton />
        </div>
      </div>
    </aside>
  );
}
