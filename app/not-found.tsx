import Link from "next/link";
import EditorialNavbar from "@/components/EditorialNavbar";
import EditorialFooter from "@/components/EditorialFooter";

const quickLinks = [
  { href: "/music", label: "Music" },
  { href: "/entertainment", label: "Entertainment" },
  { href: "/culture", label: "Culture" },
  { href: "/business", label: "Business" },
  { href: "/artists", label: "Artists" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <EditorialNavbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f7f3ea] px-6 py-20 text-center text-[#17120c]">
        <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#b3241b]">Error 404</p>
        <h1 className="mt-4 text-6xl font-black uppercase leading-none tracking-tight sm:text-8xl">
          Page Not Found
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c4933]">
          The page you&apos;re looking for may have been moved, renamed, or never existed.
          Explore the latest from KaboomKlub instead.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="bg-[#17120c] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#f7f3ea] transition-all hover:bg-[#b3241b]"
          >
            Back Home
          </Link>
          <Link
            href="/stories"
            className="border border-[#17120c] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-[#17120c] hover:text-[#f7f3ea]"
          >
            All Stories
          </Link>
          <Link
            href="/search"
            className="border border-[#17120c] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-[#17120c] hover:text-[#f7f3ea]"
          >
            Search
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-[#17120c]/50 transition-colors hover:text-[#b3241b]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </main>
      <EditorialFooter />
    </>
  );
}
