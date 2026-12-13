"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero.module.css";

export default function HeroVideo({ src, children }) {
  const videoRef = useRef(null);
  const skipRef = useRef(null);
  const [phase, setPhase] = useState(src ? "loading" : "fallback");
  const [paused, setPaused] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    const hero = video.parentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let finished = false;
    let revealed = false;
    let seekingEnd = motion.matches || !!window.location.hash;
    let frame;
    let timeout;

    function finish(result) {
      if (!active || finished) return;
      finished = true;
      clearTimeout(timeout);
      video.pause();
      if (document.fullscreenElement === hero) document.exitFullscreen().catch(() => {});
      setPhase(result);
    }

    function waitForMedia() {
      clearTimeout(timeout);
      timeout = setTimeout(() => finish("fallback"), 10000);
    }

    function skip() {
      if (finished) return;
      seekingEnd = true;
      video.pause();
      waitForMedia();
      if (Number.isFinite(video.duration)) {
        video.currentTime = Math.max(0, video.duration - 0.001);
      }
    }

    function revealAt(time) {
      if (finished || revealed || seekingEnd || !Number.isFinite(video.duration)) return;
      if (video.duration - time <= Math.min(1.15, video.duration * 0.25)) {
        revealed = true;
        setPhase("reveal");
      }
    }

    function onFrame(_, metadata) {
      revealAt(metadata.mediaTime);
      if (active && !finished && !revealed && !seekingEnd) frame = video.requestVideoFrameCallback(onFrame);
    }

    function play() {
      video.play().catch(error => {
        if (active && !finished && error.name !== "AbortError") skip();
      });
    }

    const events = {
      loadedmetadata() {
        setFullscreen(Boolean(document.fullscreenEnabled && hero.requestFullscreen));
        if (seekingEnd) skip();
      },
      playing() {
        clearTimeout(timeout);
        setPaused(false);
        if (!finished && !revealed && !seekingEnd) setPhase("playing");
      },
      pause() {
        if (!seekingEnd && !finished) {
          clearTimeout(timeout);
          setPaused(true);
        }
      },
      waiting() { if (!finished) waitForMedia(); },
      timeupdate() { revealAt(video.currentTime); },
      seeked() { if (seekingEnd) finish("held"); },
      ended() { finish("held"); },
      error() { finish("fallback"); },
    };

    function onMotionChange() { if (motion.matches) skip(); }
    skipRef.current = skip;
    for (const [name, handler] of Object.entries(events)) video.addEventListener(name, handler);
    motion.addEventListener("change", onMotionChange);
    video.muted = true;
    video.src = src;
    waitForMedia();
    if (!seekingEnd) {
      if (video.requestVideoFrameCallback) frame = video.requestVideoFrameCallback(onFrame);
      play();
    }
    return () => {
      active = false;
      clearTimeout(timeout);
      if (frame !== undefined) video.cancelVideoFrameCallback(frame);
      motion.removeEventListener("change", onMotionChange);
      for (const [name, handler] of Object.entries(events)) video.removeEventListener(name, handler);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  function toggle() {
    const video = videoRef.current;
    if (video.ended) return;
    if (video.paused) video.play().catch(() => skipRef.current?.());
    else video.pause();
  }

  async function expand() {
    const hero = videoRef.current.parentElement;
    try {
      await hero.requestFullscreen();
      if (videoRef.current?.ended && document.fullscreenElement === hero) await document.exitFullscreen();
    } catch {
      // The inline player already fills the viewport.
    }
  }

  const intro = phase === "loading" || phase === "playing";
  return (
    <>
      {/* Keep the decoded frame in its original layer throughout the reveal. */}
      {src && <video ref={videoRef} className={styles.video} data-loading={phase === "loading"} hidden={phase === "fallback"}
        muted playsInline preload="auto" aria-hidden="true" />}
      {(intro || (phase === "reveal" && paused)) && (
        <div className={styles.introControls}>
          <button type="button" className={styles.skipIntro} onClick={() => skipRef.current?.()}>رد کردن ویدیو</button>
          {(phase === "playing" || paused) && (
            <button type="button" className={styles.motionControl} onClick={toggle}
              aria-label={paused ? "ادامه ویدیو" : "توقف ویدیو"}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d={paused ? "m7 5 8 5-8 5Z" : "M7 5v10M13 5v10"} /></svg>
            </button>
          )}
          {fullscreen && (
            <button type="button" className={`${styles.motionControl} ${styles.expand}`} onClick={expand} aria-label="نمایش تمام‌صفحه">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4H4v3m9-3h3v3M4 13v3h3m9-3v3h3v-3" /></svg>
            </button>
          )}
        </div>
      )}
      <div className={styles.interface} data-revealed={!intro}>{children}</div>
    </>
  );
}
