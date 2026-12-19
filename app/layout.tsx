import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import ConsentBanner from "./components/ConsentBanner";
import { ObservabilityBootstrap } from "./components/ObservabilityBootstrap";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const bangla = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prep404 • Crack your admission test",
  description:
    "Live model tests, a Mistake Vault that remembers for you, 1v1 battles and Bhaiya — an AI tutor who explains in Bangla. Built for DU, BUET, medical and private university hopefuls.",
  icons: { icon: "/favicon.ico" },
};

// Applies saved theme / text size / language before paint to avoid a flash.
const prefsScript = `try{var p=JSON.parse(localStorage.getItem('p404-prefs')||'{}');var d=document.documentElement;var t=p.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=t;d.dataset.size=p.size||'md';d.dataset.calm=p.calm?'on':'off';d.lang=p.lang==='bn'?'bn':'en';}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${dm.variable} ${bangla.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body className="min-h-screen bg-bg font-body text-ink antialiased"><ObservabilityBootstrap />{children}
        <ConsentBanner ga />
      </body>
    </html>
  );
}
