"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";

/**
 * Admin chrome.
 *
 * Below `lg` the sidebar is an off-canvas drawer opened from a fixed top bar,
 * so the workspace gets the full viewport width in portrait. From `lg` up the
 * sidebar is a normal static column.
 */
export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeNav = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="flex min-h-screen bg-[#080b10]">
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-3 border-b border-[#2a2a2a] bg-[#111111] px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin navigation"
          aria-expanded={open}
          aria-controls="admin-sidebar"
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-white/80 transition-colors hover:bg-white/5"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 3.5h13M1.5 8h13M1.5 12.5h13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <Link
          href="/admin"
          className="truncate text-sm font-black uppercase tracking-tight text-white"
        >
          Kaboom<span className="text-[#b3241b]">Klub</span>
        </Link>
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
          Admin
        </span>
      </header>

      {/* Tap-to-dismiss backdrop (mobile only) */}
      {open && (
        <div
          role="presentation"
          onClick={closeNav}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar: drawer on mobile, static column on desktop */}
      <div
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 h-full shrink-0 shadow-2xl transition-transform duration-300 ease-out lg:static lg:z-auto lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Suspense
          fallback={
            <aside className="h-full w-56 shrink-0 border-r border-[#2a2a2a] bg-[#111111]" />
          }
        >
          <AdminSidebar onNavigate={closeNav} />
        </Suspense>
      </div>

      {/* Workspace */}
      <main className="min-w-0 flex-1 overflow-y-auto pt-14 lg:pt-0">
        <Suspense
          fallback={
            <div className="p-8 text-sm text-white/40">
              Loading admin workspace...
            </div>
          }
        >
          {children}
        </Suspense>
      </main>
    </div>
  );
}
