import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import localFont from "next/font/local";
import HeroVideo from "./hero-video";
import Icon from "./icon";
import SiteHeader from "./site-header";
import styles from "./hero.module.css";

const estedad = localFont({
  src: "../../public/fonts/estedad.ttf",
  variable: "--font-hero",
  weight: "100 900",
  display: "swap",
});

const introVideo = "/videos/heroVideo.mp4";
const introPoster = "/videos/heroVideo-poster.webp";
const compactEndFrame = "/videos/heroVideo-end-clean.webp";
const losslessEndFrame = "/videos/heroVideo-end.webp";

function hasPublicFile(asset) {
  return existsSync(join(process.cwd(), "public", asset));
}

export default function Hero() {
  const hasVideo = hasPublicFile(introVideo);
  const original = hasPublicFile(losslessEndFrame) ? losslessEndFrame : null;
  const endFrame = hasPublicFile(compactEndFrame) ? compactEndFrame : original;

  return (
    <section className={`${styles.hero} ${estedad.variable}`} id="home" aria-labelledby="hero-title">
      <picture className={styles.scenery}>
        {/* Use the native video frame on desktop without an extra resize or encode. */}
        {original && endFrame !== original && (
          <source
            media="(min-width: 1001px) and (orientation: landscape)"
            srcSet={original}
            type="image/webp"
          />
        )}
        <Image
          data-final-photo
          className={styles.still}
          src={endFrame ?? "/images/treatment.webp"}
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority={hasVideo ? "low" : "high"}
        />
      </picture>
      <HeroVideo
        src={hasVideo ? introVideo : undefined}
        poster={hasPublicFile(introPoster) ? introPoster : "/images/reception.webp"}
        hasMatchingStill={Boolean(endFrame)}
      >
        <div className={styles.shade} aria-hidden="true" />
        <SiteHeader />
        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>کلینیک دندانپزشکی دکتر کرد</p>
            <h1 id="hero-title">لبخندی زیبا، <span>با <em>خیالی آسوده.</em></span></h1>
            <p className={styles.description}>
              مراقبت از لبخند شما، با توجه به نیازهای فردی و در محیطی آرام و حرفه‌ای.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#contact">
                هماهنگی نوبت <span className={styles.buttonIcon}><Icon /></span>
              </a>
              <a className={styles.galleryAction} href="#gallery">
                فضای کلینیک <Icon />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.heroFooter}>
          <a className={styles.explore} href="#about">
            با ما بیشتر آشنا شوید <span aria-hidden="true">↓</span>
          </a>
          <p>با احترام به شما، با توجه به لبخندتان.</p>
          <span dir="ltr">DR. KORD <b aria-hidden="true">/</b> DENTAL CLINIC</span>
        </div>
      </HeroVideo>
    </section>
  );
}
