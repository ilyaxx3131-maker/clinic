import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import SiteHeader from "./site-header";
import HeroVideo from "./hero-video";
import styles from "./hero.module.css";

function introSource() {
  const directory = join(process.cwd(), "public", "videos");
  if (!existsSync(directory)) return null;

  const videos = readdirSync(directory, { withFileTypes: true })
    .filter(file => file.isFile() && /\.(mp4|webm|m4v)$/i.test(file.name))
    .map(({ name }) => {
      const { size, mtimeMs } = statSync(join(directory, name));
      return { name, size, mtimeMs };
    })
    .filter(file => file.size > 0)
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  const selected = videos.find(file => file.name === process.env.CLINIC_INTRO_FILE)
    ?? videos.find(file => file.name !== "clinic-intro.mp4")
    ?? videos[0];
  if (!selected) return null;
  return `/videos/${encodeURIComponent(selected.name)}?v=${Math.round(selected.mtimeMs)}-${selected.size}`;
}

export default function Hero() {
  const src = introSource();
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <div className={styles.scenery}>
        <Image src="/images/treatment.webp" alt="" fill sizes="100vw" preload={!src} />
      </div>
      <HeroVideo key={src} src={src}>
        <SiteHeader />
        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>کلینیک دندانپزشکی دکتر کرد</p>
            <h1 id="hero-title">لبخندی زیبا، <span>با خیالی آسوده.</span></h1>
            <p className={styles.description}>
              مراقبت از لبخند شما، با توجه به نیازهای فردی و در محیطی آرام و حرفه‌ای.
            </p>
          </div>
        </div>
        <div className={styles.heroFooter}>
          <p>با احترام به شما، با توجه به لبخندتان.</p>
          <span dir="ltr">DR. KORD <b aria-hidden="true">/</b> DENTAL CLINIC</span>
        </div>
      </HeroVideo>
    </section>
  );
}
