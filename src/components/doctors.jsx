import Image from "next/image";
import Icon from "./icon";
import styles from "./doctors.module.css";

// Add confirmed team members here. A clinic photo stands in for a missing portrait.
const doctors = [
  {
    name: "دکتر کرد",
    role: "دندانپزشک",
    portrait: null,
    bio: "برای مشاوره با دکتر کرد، هنگام هماهنگی نوبت، دلیل مراجعه و پرسش‌هایتان را با پذیرش در میان بگذارید.",
  },
];

export default function Doctors() {
  return (
    <section className={styles.team} id="doctors" aria-labelledby="team-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="team-title">آشنایی با دندانپزشکان</h2>
          <span aria-hidden="true" />
          <small lang="en" dir="ltr">DR. KORD &nbsp; / &nbsp; DENTAL TEAM</small>
        </div>
        {doctors.map(({ name, role, portrait, bio }) => (
          <article className={styles.profile} key={name}>
            <div className={styles.photo}>
              <Image src={portrait || "/images/room.webp"} alt={portrait ? name : "اتاق درمان کلینیک دکتر کرد"}
                fill sizes="(max-width: 720px) 90vw, (max-width: 1200px) 45vw, 490px" />
            </div>
            <div className={styles.details}>
              <p className={styles.role}>{role}</p>
              <h3>{name}</h3>
              <p className={styles.bio}>{bio}</p>
              <a href="#contact">هماهنگی نوبت با {name}<span><Icon /></span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
