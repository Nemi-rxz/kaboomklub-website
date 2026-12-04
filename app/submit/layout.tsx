import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit",
  alternates: { canonical: "/submit" },
  description:
    "Submit music, press releases, event news, interview requests and collaboration pitches to KaboomKlub for editorial consideration.",
};

export default function SubmitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
