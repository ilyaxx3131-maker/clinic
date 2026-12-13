import Image from "next/image";
import Icon from "./icon";
import styles from "./clinic-welcome.module.css";

const spaces = [
  { src: "/images/treatment.webp", label: "فضای درمان", alt: "فضای درمان کلینیک دندانپزشکی دکتر کرد" },
  { src: "/images/kids-room.webp", label: "دنیای کوچک کودکان", alt: "فضای رنگی بخش کودکان کلینیک دکتر کرد" },
];

export default function ClinicWelcome() {
  return (
    <div className={styles.welcome}>
      <div className={styles.inner}>
        <section className={styles.introduction} id="about" aria-labelledby="welcome-title">
          <div>
            <p className={styles.kicker}>کلینیک دندانپزشکی دکتر کرد</p>
            <h2 id="welcome-title">آرامش، از اولین لبخند.</h2>
          </div>
          <div className={styles.copy}>
            <p>قبل از اولین مراجعه، با فضای ما آشنا شوید.<br />برای پرسیدن سؤال‌ها و هماهنگی نوبت، کنارتان هستیم.</p>
            <div className={styles.actions}>
              <a className={styles.booking} href="#contact">هماهنگی نوبت <Icon /></a>
              <a className={styles.galleryLink} href="#gallery">دیدن کلینیک <span aria-hidden="true">↙</span></a>
            </div>
          </div>
        </section>

        <section className={styles.care} id="care" aria-labelledby="care-title">
          <h2 id="care-title">برای لبخند شما</h2>
          <ul>
            <li>معاینه و مشاوره</li>
            <li>مراقبت از لبخند</li>
            <li>دندانپزشکی کودکان</li>
          </ul>
        </section>

        <section className={styles.gallery} id="gallery" aria-labelledby="spaces-title">
          <div className={styles.sectionHeading}>
            <h2 id="spaces-title">کمی نزدیک‌تر به کلینیک</h2>
            <span>فضای واقعی ما</span>
          </div>
          <div className={styles.photos}>
            {spaces.map(({ src, label, alt }) => (
              <figure key={src}>
                <div className={styles.photo}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 45vw, 520px" />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.contact} id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">برای یک شروع آرام</h2>
            <p>برای هماهنگی زمان مراجعه، در اینستاگرام به ما پیام بدهید.</p>
          </div>
          <a href="https://www.instagram.com/Dr.kord_clinic/" target="_blank" rel="noopener noreferrer" dir="ltr">
            <Icon name="instagram" /> Dr.kord_clinic <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </div>
  );
}
