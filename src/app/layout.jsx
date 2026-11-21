import "./styles.js";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MotionProvider from "@/components/motion/MotionProvider";
import { SITE } from "@/content/site";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-stack",
  preload: false,
});

const motionFlag = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion-ok")`;

export const metadata = {
  title: {
    default: `${SITE.name} — Payroll operations. Your way.`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
};

export const viewport = {
  themeColor: "#f4f2ee",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="flex min-h-full flex-col font-sans text-ink">
        <MotionProvider />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
