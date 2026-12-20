import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getStorefrontTheme } from "@/lib/storefrontTheme";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raketech 3D — Studio 3D Print",
  description:
    "Accesorios y soportes impresos en 3D de alta calidad. Materiales premium, diseños exclusivos y acabados excepcionales.",
  icons: {
    icon: "/favicon.png",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = await getStorefrontTheme("physical");

  return (
    <html
      lang="es"
      data-theme={theme}
      className={inter.variable}
      suppressHydrationWarning
      style={{ colorScheme: theme }}
    >
      <body
        className="bg-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[var(--text-primary)] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
