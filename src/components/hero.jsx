import Image from "next/image";
import SiteHeader from "./site-header";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-label="فضای پذیرش کلینیک دندانپزشکی دکتر کرد">
      <input
        className={styles.motionToggle}
        id="hero-motion-paused"
        type="checkbox"
        aria-label="توقف حرکت تصویر پس‌زمینه"
      />
      <div className={styles.scenery}>
        <div className={`${styles.photoFrame} ${styles.photographReset}`}>
          <Image
            src="/images/reception.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 600px) max(130vw, clamp(540px, 81svh, 780px)), 100vw"
          />
        </div>
        <div className={`${styles.photoFrame} ${styles.photograph}`}>
          <Image
            src="/images/reception.webp"
            alt="فضای پذیرش کلینیک دندانپزشکی دکتر کرد"
            fill
            sizes="(max-width: 600px) max(130vw, clamp(540px, 81svh, 780px)), 100vw"
            preload
          />
        </div>
      </div>
      <div className={styles.shade} />
      <SiteHeader />
      <label className={styles.motionControl} htmlFor="hero-motion-paused" title="توقف یا ادامه حرکت تصویر">
        <svg className={styles.pauseIcon} viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" /></svg>
        <svg className={styles.playIcon} viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" /></svg>
      </label>
    </section>
  );
}
