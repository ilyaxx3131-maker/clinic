"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  { src: "reception", label: "اولین سلام، در فضایی آرام", category: "پذیرش کلینیک" },
  { src: "treatment", label: "جایی برای مراقبت از لبخند شما", category: "فضای درمان" },
  { src: "kids-room", label: "دنیایی کوچک، برای لبخندهای بزرگ", category: "بخش کودکان" },
  { src: "kids-entry", label: "شروع یک آشنایی دوستانه", category: "ورودی بخش کودکان" },
  { src: "detail", label: "توجه به جزئیات، در هر قدم", category: "تجهیزات کلینیک" },
  { src: "suite", label: "فضایی روشن برای یک شروع تازه", category: "اتاق درمان" },
  { src: "equipment", label: "از نزدیک با فضای کلینیک آشنا شوید", category: "نگاهی به تجهیزات" },
  { src: "room", label: "آرامش، از همان لحظه ورود", category: "فضای کلینیک" },
];

export default function ClinicGallery() {
  const [photo, setPhoto] = useState(0);
  const currentPhoto = photos[photo];

  function changePhoto(direction) {
    setPhoto((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <div className="gallery-main">
        <Image
          key={currentPhoto.src}
          src={`/images/${currentPhoto.src}.webp`}
          alt={currentPhoto.category}
          fill
          sizes="(max-width: 700px) 100vw, 90vw"
        />
        <div className="gallery-caption" aria-live="polite">
          <span>{currentPhoto.category}</span>
          <h3>{currentPhoto.label}</h3>
        </div>
        <div className="gallery-controls">
          <button type="button" onClick={() => changePhoto(-1)} aria-label="تصویر قبلی">→</button>
          <span dir="ltr">{String(photo + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => changePhoto(1)} aria-label="تصویر بعدی">←</button>
        </div>
      </div>
      <div className="gallery-thumbnails" aria-label="انتخاب تصویر کلینیک">
        {photos.map((item, index) => (
          <button
            type="button"
            className={index === photo ? "selected" : ""}
            key={item.src}
            onClick={() => setPhoto(index)}
            aria-label={item.category}
            aria-pressed={index === photo}
          >
            <Image src={`/images/${item.src}.webp`} width={150} height={100} alt="" />
            <span>{item.category}</span>
          </button>
        ))}
      </div>
    </>
  );
}
