import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-ibm-plex-sans-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "کلینیک دندانپزشکی دکتر کرد | لبخند، به سبک شما",
  description: "با فضای کلینیک دندانپزشکی دکتر کرد آشنا شوید؛ از بخش کودکان تا اتاق‌های درمان. برای هماهنگی مراجعه با ما در ارتباط باشید.",
};

export default function RootLayout({ children }) {
  return <html lang="fa" dir="rtl" className={ibmPlexSansArabic.variable}><body>{children}</body></html>;
}
