"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./hero.module.css";

export default function HeroVideo({ src, poster, hasMatchingStill, children }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const finishing = useRef(false);
  const [playback, setPlayback] = useState("loading");
  const [nearEnd, setNearEnd] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [stillReady, setStillReady] = useState(false);
  const revealed = !src || playback === "ended" || playback === "unavailable";

  const finishIntro = useCallback(async (outcome) => {
    if (finishing.current) return;
    finishing.current = true;
    const stage = stageRef.current;
    videoRef.current?.pause();

    if (stage && document.fullscreenElement === stage.parentElement) {
      await document.exitFullscreen().catch(() => {});
    }

    setPlayback(outcome);
  }, []);

  useEffect(() => {
    if (!src) return;
    const video = videoRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) {
      const frame = window.requestAnimationFrame(() => finishIntro("unavailable"));
      return () => window.cancelAnimationFrame(frame);
    }

    function skipMotion(event) {
      if (event.matches) finishIntro("unavailable");
    }

    let active = true;
    let frameId;

    function updateFrame(_, metadata) {
      if (!active || finishing.current) return;
      // Reveal the interface over the moving shot and hold its decoded final frame.
      const remaining = video.duration - (metadata?.mediaTime ?? video.currentTime);
      if (remaining <= 1.15) {
        setNearEnd(true);
        return;
      }
      frameId = video.requestVideoFrameCallback
        ? video.requestVideoFrameCallback(updateFrame)
        : window.requestAnimationFrame(updateFrame);
    }

    video.muted = true;
    // The browser may already have started (or finished) before React hydrates.
    const startupFrame = window.requestAnimationFrame(() => {
      if (video.ended) {
        finishIntro("ended");
        return;
      }
      setCanFullscreen(Boolean(document.fullscreenEnabled));
      updateFrame();
      video.play().then(() => {
        if (active && !finishing.current && !video.paused) setPlayback("playing");
      }).catch((error) => {
        if (active && error.name !== "AbortError") finishIntro("unavailable");
      });
    });

    preference.addEventListener("change", skipMotion);
    return () => {
      active = false;
      window.cancelAnimationFrame(startupFrame);
      if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frameId);
      else window.cancelAnimationFrame(frameId);
      preference.removeEventListener("change", skipMotion);
    };
  }, [src, finishIntro]);

  useEffect(() => {
    if (!src || playback !== "loading") return;
    const timeout = window.setTimeout(() => finishIntro("unavailable"), 8000);
    return () => window.clearTimeout(timeout);
  }, [src, playback, finishIntro]);

  useEffect(() => {
    if (playback !== "ended" || !hasMatchingStill) return;
    const photo = stageRef.current?.parentElement?.querySelector("[data-final-photo]");
    if (!photo) return;

    let active = true;
    photo.decode().then(() => {
      if (active) setStillReady(true);
    }).catch(() => {
      // The decoded video frame remains visible if the photo cannot load.
    });
    return () => { active = false; };
  }, [playback, hasMatchingStill]);

  function togglePlayback() {
    const video = videoRef.current;
    if (video.ended || finishing.current) return;
    if (video.paused) {
      video.play().catch((error) => {
        if (error.name !== "AbortError") finishIntro("unavailable");
      });
    } else {
      video.pause();
    }
  }

  async function enterFullscreen() {
    const stage = stageRef.current?.parentElement;
    if (!stage?.requestFullscreen || finishing.current) return;
    try {
      await stage.requestFullscreen();
      if (finishing.current && document.fullscreenElement === stage) {
        await document.exitFullscreen();
      }
    } catch {
      // Continue in the viewport when browser or embedding policy denies fullscreen.
    }
  }

  return (
    <>
      {src && (
        <div
          ref={stageRef}
          className={styles.intro}
          data-active={!revealed}
          data-still-ready={stillReady}
          hidden={playback === "unavailable"}
        >
          <video
            ref={videoRef}
            className={styles.video}
            src={src}
            poster={poster}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onPlaying={() => {
              if (!finishing.current) setPlayback("playing");
            }}
            onPause={() => setPlayback((state) => state === "playing" ? "paused" : state)}
            onEnded={() => finishIntro("ended")}
            onError={() => finishIntro("unavailable")}
          />
          {!revealed && (
            <div className={styles.introControls}>
              <button type="button" className={styles.skipIntro} onClick={() => finishIntro("unavailable")}>
                رد کردن ویدیو
              </button>
              {(playback === "playing" || playback === "paused") && (
                <button
                  className={styles.motionControl}
                  type="button"
                  aria-label={playback === "playing" ? "توقف ویدیو" : "ادامهٔ ویدیو"}
                  onClick={togglePlayback}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d={playback === "playing" ? "M7 5v10M13 5v10" : "m7 5 8 5-8 5Z"} />
                  </svg>
                </button>
              )}
              {canFullscreen && (
                <button
                  type="button"
                  className={`${styles.motionControl} ${styles.fullscreenControl}`}
                  aria-label="نمایش تمام‌صفحه"
                  onClick={enterFullscreen}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M7 4H4v3m9-3h3v3M4 13v3h3m9-3v3h-3" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>
      )}
      <div className={styles.interface} data-revealed={nearEnd || revealed}>
        {children}
      </div>
    </>
  );
}
