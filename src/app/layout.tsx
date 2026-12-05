import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zhenissova Aruzhan — Information Systems",
  description: "Portfolio of Zhenissova Aruzhan, Information Systems student at KBTU.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = (await headers()).get("x-site-locale") ?? "en";
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
