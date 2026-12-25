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
const phone = {
  media: "(max-width: 600px) and (orientation: portrait)",
  src: "/videos/hero-mobile-1929.mp4",
  poster: "/videos/hero-mobile-1929-poster.webp",
  still: "/videos/hero-mobile-1929-end.webp",
};
function versioned(asset) {
  return `${asset}?v=f71bc48227`;
}
const losslessEndFrame = "/videos/heroVideo-end.webp";

function hasPublicFile(asset) {
  return existsSync(join(process.cwd(), "public", asset));
}

export default function Hero() {
  const hasVideo = hasPublicFile(introVideo);
  const endFrame = hasPublicFile(losslessEndFrame) ? versioned(losslessEndFrame) : null;

  return (
    <section className={`${styles.hero} ${estedad.variable}`} id="home" aria-labelledby="hero-title">
      <picture className={styles.scenery}>
        <source media={phone.media} srcSet={phone.still} type="image/webp" />
        <source
          srcSet="/videos/heroVideo-detail-1x.webp?v=f71bc48227 1920w, /videos/heroVideo-detail-2x.webp?v=f71bc48227 3840w"
          sizes="(min-aspect-ratio: 16/9) 100vw, 177.78vh"
          type="image/webp"
        />
        <Image
          data-final-photo
          className={styles.still}
          src={endFrame ?? "/images/treatment.webp"}
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority={hasVideo ? "auto" : "high"}
        />
      </picture>
      <HeroVideo
        phone={phone}
        src={hasVideo ? versioned(introVideo) : undefined}
        poster={hasPublicFile(introPoster) ? versioned(introPoster) : "/images/reception.webp"}
        hasMatchingStill={Boolean(endFrame)}
      >
        <div className={styles.shade} aria-hidden="true" />
        <SiteHeader />
        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>کلینیک دندانپزشکی دکتر کرد</p>
            <h1 id="hero-title">لبخندی زیبا، <span>با <em>خیالی آسوده.</em></span></h1>
            <p className={styles.description}>
              دندانپزشکی کودکان و بزرگسالان با امکان <strong>درمان تحت بیهوشی</strong> در اتاق عمل اختصاصی کلینیک
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#care">
                خدمات ما <span className={styles.buttonIcon}><Icon /></span>
              </a>
              <a className={styles.doctorsAction} href="#doctors">
                آشنایی با پزشکان <Icon />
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
