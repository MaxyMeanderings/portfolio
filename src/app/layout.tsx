import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tyler Sztuka — AI infrastructure that serves people, not platforms",
  description:
    "Founder at SZD Labs · Claude Community Ambassador · Atlanta, GA. Building AI systems that serve people, not platforms.",
  metadataBase: new URL("https://szdlabs.io"),
  openGraph: {
    title: "Tyler Sztuka",
    description:
      "Founder at SZD Labs · Claude Community Ambassador · Atlanta, GA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-ink text-cream antialiased">
        <div className="aurora-bg" aria-hidden />
        <div className="grain" aria-hidden />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
