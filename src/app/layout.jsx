import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: "../../public/fonts/vazirmatn.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

export const metadata = {
  title: "کلینیک دندانپزشکی دکتر کرد | لبخند، به سبک شما",
  description: "با فضای کلینیک دندانپزشکی دکتر کرد آشنا شوید؛ از بخش کودکان تا اتاق‌های درمان. برای هماهنگی مراجعه با ما در ارتباط باشید.",
};

export default function RootLayout({ children }) {
  return <html lang="fa" dir="rtl" className={vazirmatn.variable}><body>{children}</body></html>;
}
