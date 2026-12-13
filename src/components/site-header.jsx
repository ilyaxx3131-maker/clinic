import Image from "next/image";
import MobileMenu from "./mobile-menu";
import Icon from "./icon";
import styles from "./hero.module.css";

const links = [
  { href: "#home", label: "خانه" },
  { href: "#doctors", label: "دندانپزشکان" },
  { href: "#about", label: "درباره ما" },
  { href: "#care", label: "خدمات" },
  { href: "#gallery", label: "گالری کلینیک" },
  { href: "#contact", label: "ارتباط با ما" },
];

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#home" aria-label="کلینیک دکتر کرد، صفحه اصلی">
        <Image src="/images/logo.png" alt="Dr. Kord dental clinic" width={170} height={51} preload />
      </a>
      <nav className={styles.navigation} aria-label="منوی اصلی">
        {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className={styles.headerActions}>
        <a className={styles.headerAppointment} href="#contact">
          <span>هماهنگی نوبت</span>
          <span className={styles.buttonIcon}><Icon /></span>
        </a>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
