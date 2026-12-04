import EditorialNavbar from "@/components/EditorialNavbar";
import EditorialFooter from "@/components/EditorialFooter";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <EditorialNavbar />
      <main className="bg-[#f7f3ea] text-[#17120c]">
        <section className="border-b border-[#17120c] bg-[#17120c] px-6 py-14 text-[#f7f3ea] sm:px-10 sm:py-16 lg:px-16">
          <div className="mx-auto max-w-[900px]">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#f2c14e]">Legal</p>
            <h1 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl">
              {title}
            </h1>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f7f3ea]/45">
              Last updated: {updated}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-6 py-14 sm:px-10 lg:px-16">
          <div className="space-y-8 text-[15px] leading-relaxed text-[#2d241a]">{children}</div>
        </section>
      </main>
      <EditorialFooter />
    </>
  );
}
