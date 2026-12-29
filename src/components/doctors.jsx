"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "./icon";
import styles from "./doctors.module.css";

// Temporary profiles. Replace each portrait with its own path in public/images.
const samplePortrait = "/images/doctor-sample.webp";
const doctors = [
  {
    name: "دکتر نازنین راد",
    role: "متخصص دندانپزشکی ترمیمی و زیبایی",
    portrait: samplePortrait,
    bio: "پیش از ترمیم، از شما می‌پرسد چه چیزی را در لبخندتان دوست دارید. در انتخاب رنگ و فرم ترمیم، هماهنگی با دندان‌های کناری برایش مهم است.",
  },
  {
    name: "دکتر سارا مهران",
    role: "متخصص دندانپزشکی کودکان",
    portrait: samplePortrait,
    bio: "اولین دیدار را با آشنایی کودک با صندلی و آینه‌ی دندانپزشکی شروع می‌کند. با کمک بازی، هر مرحله را به زبان کودک توضیح می‌دهد.",
  },
  {
    name: "دکتر مهسا شریفی",
    role: "متخصص ارتودنسی",
    portrait: samplePortrait,
    bio: "در جلسه‌ی مشاوره، با کمک تصاویر دندان‌ها نشان می‌دهد که فک‌ها چطور روی هم قرار می‌گیرند و درباره‌ی مسیر ارتودنسی با شما صحبت می‌کند.",
  },
  {
    name: "دکتر ترانه یوسفی",
    role: "دندانپزشک عمومی",
    portrait: samplePortrait,
    bio: "در معاینه‌های دوره‌ای، زمانی را به عادت‌های روزانه‌ی شما اختصاص می‌دهد. با هم راهی برای مراقبت از دندان‌ها پیدا می‌کنید که با برنامه‌ی زندگی‌تان سازگار باشد.",
  },
  {
    name: "دکتر مریم نوری",
    role: "متخصص درمان ریشه",
    portrait: samplePortrait,
    bio: "گفت‌وگو را با زمان شروع درد و آنچه در طول روز حس می‌کنید آغاز می‌کند. سپس با کمک تصویر دندان، علت احتمالی درد و مراحل درمان را توضیح می‌دهد.",
  },
  {
    name: "دکتر نیلوفر پارسا",
    role: "متخصص بیماری‌های لثه",
    portrait: samplePortrait,
    bio: "تغییرات لثه را در هر ویزیت ثبت می‌کند و در دیدار بعدی با شما مرور می‌کند. بخشی از جلسه به تمرین روش تمیز کردن فاصله‌ی بین دندان‌ها اختصاص دارد.",
  },
  {
    name: "دکتر لیلا کیانی",
    role: "متخصص پروتزهای دندانی",
    portrait: samplePortrait,
    bio: "برای طراحی روکش، به نحوه‌ی جویدن و صحبت کردن شما توجه می‌کند. در جلسه‌ی امتحان روکش، رنگ و شکل آن را با هم در آینه بررسی می‌کنید.",
  },
  {
    name: "دکتر الهام صادقی",
    role: "دندانپزشک عمومی",
    portrait: samplePortrait,
    bio: "برای کسانی که پس از مدتی طولانی به دندانپزشکی برمی‌گردند، از دغدغه‌ی اصلی‌شان شروع می‌کند و کارهای لازم را به ترتیب اولویت با آن‌ها مرور می‌کند.",
  },
  {
    name: "دکتر آوا بهرامی",
    role: "متخصص جراحی دهان، فک و صورت",
    portrait: samplePortrait,
    bio: "هنگام بررسی دندان عقل، جای دندان را روی تصویر فک به شما نشان می‌دهد. اگر جراحی در پیش باشد، درباره‌ی روز عمل و دوران استراحت صحبت می‌کند.",
  },
  {
    name: "دکتر پریسا امینی",
    role: "دندانپزشک عمومی",
    portrait: samplePortrait,
    bio: "برای آشنایی با نیازهای هر خانواده وقت می‌گذارد. در پایان معاینه، نکته‌های مربوط به مراقبت در خانه و زمان مراجعه‌ی بعدی را با هم مرور می‌کنید.",
  },
];

const number = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });

export default function Doctors() {
  const [index, setIndex] = useState(0);
  const doctor = doctors[index];
  const count = doctors.length;

  function move(step) {
    setIndex((current) => (current + step + count) % count);
  }

  return (
    <section className={styles.team} id="doctors" aria-labelledby="team-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <h2 id="team-title">با پزشکان ما آشنا شوید</h2>
          <span aria-hidden="true" />
          <small lang="en" dir="ltr">DR. KORD &nbsp; / &nbsp; DENTAL TEAM</small>
        </header>

        <div className={styles.showcase}>
          <div className={styles.photo}>
            <Image
              src={doctor.portrait}
              alt={doctor.portrait === samplePortrait ? "تصویر نمونه‌ی دندانپزشک" : doctor.name}
              fill
              sizes="(max-width: 640px) 65vw, (max-width: 960px) 42vw, (max-width: 1240px) 32vw, 390px"
            />
          </div>

          <div className={styles.details}>
            <div aria-live="polite" aria-atomic="true">
              <article className={styles.profile} key={doctor.name}>
                <p className={styles.role}>{doctor.role}</p>
                <h3>{doctor.name}</h3>
                <p className={styles.bio}>{doctor.bio}</p>
              </article>
            </div>
            <a className={styles.booking} href="#contact">هماهنگی نوبت <Icon /></a>
          </div>

          <div className={styles.controls}>
            <button type="button" onClick={() => move(-1)} aria-label="پزشک قبلی"><Icon /></button>
            <span className={styles.position} aria-hidden="true">
              {number.format(index + 1)}
              <span className={styles.track}><span style={{ width: ((index + 1) / count) * 100 + "%" }} /></span>
              {number.format(count)}
            </span>
            <button type="button" onClick={() => move(1)} aria-label="پزشک بعدی"><Icon /></button>
          </div>

          <div className={styles.directory} role="group" aria-label="انتخاب پزشک">
            {doctors.map(({ name, role }, i) => (
              <button
                type="button"
                key={name}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                title={role}
              >
                <span aria-hidden="true">{number.format(i + 1)}</span>
                {name}
                <Icon />
              </button>
            ))}
          </div>

          <label className={styles.picker}>
            فهرست پزشکان
            <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
              {doctors.map(({ name, role }, i) => (
                <option key={name} value={i}>{name} — {role}</option>
              ))}
            </select>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg>
          </label>
        </div>

        <p className={styles.note}>نام‌ها، تصویر و معرفی پزشکان در این پیش‌نمایش نمونه‌اند.</p>
      </div>
    </section>
  );
}
