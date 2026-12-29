"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./hero.module.css";

// Present decoded pixels on a separate surface in Opera. Keep the native
// player underneath for playback, controls and immediate fallback.
function operaSurface(canvas) {
  const isOpera = /\bOPR\//.test(navigator.userAgent) ||
    navigator.userAgentData?.brands?.some(({ brand }) => /^Opera\b/i.test(brand));
  if (!isOpera || !canvas) return null;
  try {
    return canvas.getContext("2d", { alpha: false });
  } catch {
    return null;
  }
}

async function leaveFullscreen(hero) {
  if (!hero) return;
  try {
    if (document.fullscreenElement === hero) await document.exitFullscreen();
    else if (document.webkitFullscreenElement === hero) await document.webkitExitFullscreen();
  } catch {
    // The browser may already be closing fullscreen on rotation or Escape.
  }
}

export default function HeroVideo({ src, poster, phone, hasMatchingStill, children }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const finishing = useRef(false);
  const [playback, setPlayback] = useState("loading");
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [stillReady, setStillReady] = useState(false);
  const revealed = !src || playback === "ended" || playback === "unavailable";

  const needsTap = playback === "blocked";

  const finishIntro = useCallback(async (outcome) => {
    if (finishing.current) return;
    finishing.current = true;
    videoRef.current?.pause();
    await leaveFullscreen(stageRef.current?.parentElement);
    setPlayback(outcome);
  }, []);

  const handlePlayError = useCallback((error) => {
    if (finishing.current) return;
    if (error.name === "NotAllowedError" || error.name === "AbortError") {
      setPlayback("blocked");
    } else {
      finishIntro("unavailable");
    }
  }, [finishIntro]);

  useEffect(() => {
    const phoneScreen = window.matchMedia(phone.media);
    const changeFormat = () => finishIntro("unavailable");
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
    const canvas = canvasRef.current;
    let surface = video.requestVideoFrameCallback && operaSurface(canvas);

    function restoreNativeVideo() {
      surface = null;
      canvas.hidden = true;
    }

    function drawFrame() {
      if (!surface || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      try {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        surface.drawImage(video, 0, 0);
        canvas.hidden = false;
      } catch {
        restoreNativeVideo();
      }
    }

    function updateFrame(_, metadata) {
      if (!active || finishing.current) return;
      drawFrame();
      // Follow the turn into the room on the wide clip, even if playback stalls.
      const time = metadata?.mediaTime ?? video.currentTime;
      if (!phoneScreen.matches && time >= 2.8) {
        const progress = Math.min(1, (time - 2.8) / 1.8);
        const eased = progress * progress * (3 - 2 * progress);
        video.parentElement.style.setProperty("--room-progress", eased);
      }
      if (!surface && (phoneScreen.matches || time >= 4.6)) return;
      frameId = video.requestVideoFrameCallback
        ? video.requestVideoFrameCallback(updateFrame)
        : window.requestAnimationFrame(updateFrame);
    }

    video.muted = true;
    // The browser may already have started (or finished) before React hydrates.
    const startupFrame = window.requestAnimationFrame(() => {
      if (finishing.current) return;
      if (video.ended) {
        finishIntro("ended");
        return;
      }
      setCanFullscreen(Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled));
      updateFrame();
      video.play().then(() => {
        if (active && !finishing.current && !video.paused) setPlayback("playing");
      }).catch((error) => {
        if (active) handlePlayError(error);
      });
    });

    if (surface) canvas.addEventListener("contextlost", restoreNativeVideo);
    phoneScreen.addEventListener("change", changeFormat);
    preference.addEventListener("change", skipMotion);
    return () => {
      active = false;
      canvas.removeEventListener("contextlost", restoreNativeVideo);
      window.cancelAnimationFrame(startupFrame);
      if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frameId);
      else window.cancelAnimationFrame(frameId);
      phoneScreen.removeEventListener("change", changeFormat);
      preference.removeEventListener("change", skipMotion);
    };
  }, [src, phone.media, finishIntro, handlePlayError]);

  useEffect(() => {
    if (!src || (playback !== "loading" && playback !== "buffering")) return;
    const timeout = window.setTimeout(() => {
      if (finishing.current) return;
      if (videoRef.current?.paused) setPlayback("blocked");
      else finishIntro("unavailable");
    }, 15000);
    return () => window.clearTimeout(timeout);
  }, [src, playback, finishIntro]);

  useEffect(() => {
    if (!hasMatchingStill) return;
    const photo = stageRef.current?.parentElement?.querySelector("[data-final-photo]");
    if (!photo) return;

    let active = true;
    photo.decode().then(() => {
      if (active) setStillReady(true);
    }).catch(() => {
      // The decoded video frame remains visible if the photo cannot load.
    });
    return () => { active = false; };
  }, [hasMatchingStill]);

  function togglePlayback() {
    const video = videoRef.current;
    if (video.ended || finishing.current) return;
    if (video.paused || needsTap) {
      video.muted = true;
      if (needsTap) {
        setPlayback("loading");
        enterFullscreen();
      }
      video.play().catch(handlePlayError);
    } else {
      video.pause();
    }
  }

  async function enterFullscreen() {
    const stage = stageRef.current?.parentElement;
    if (!stage || finishing.current || document.fullscreenElement || document.webkitFullscreenElement) return;
    try {
      if (stage.requestFullscreen) await stage.requestFullscreen({ navigationUI: "hide" });
      else await stage.webkitRequestFullscreen?.();
      if (finishing.current) await leaveFullscreen(stage);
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
          data-still-ready={playback === "ended" && stillReady}
          hidden={playback === "unavailable"}
        >
          <video
            ref={videoRef}
            className={styles.video}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onPlaying={() => {
              if (!finishing.current) setPlayback("playing");
            }}
            onWaiting={() => setPlayback((state) => state === "playing" ? "buffering" : state)}
            onPause={(event) => {
              if (!finishing.current && !event.currentTarget.ended) {
                setPlayback(event.currentTarget.currentTime > 0 ? "paused" : "blocked");
              }
            }}
            onEnded={() => finishIntro("ended")}
            onError={(event) => {
              // A skipped portrait source can emit an error while the wide clip loads.
              if (event.target === event.currentTarget) finishIntro("unavailable");
            }}
          >
            <source media={phone.media} src={phone.src} type="video/mp4" />
            <source src={src} type="video/mp4" onError={() => finishIntro("unavailable")} />
          </video>
          <canvas ref={canvasRef} className={styles.video} hidden aria-hidden="true" />
          {(playback === "loading" || needsTap) && (
            <picture>
              <source media={phone.media} srcSet={phone.poster} type="image/webp" />
              <Image className={styles.still} src={poster} alt="" fill unoptimized loading="eager" fetchPriority="high" />
            </picture>
          )}
          {canFullscreen && !revealed && !needsTap && (
            <button type="button" className={styles.tapFullscreen} aria-hidden="true" tabIndex={-1} onClick={enterFullscreen} />
          )}
          {needsTap && (
            <button type="button" className={styles.startIntro} onClick={togglePlayback}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M5 3v14l12-7z" />
              </svg>
              {canFullscreen ? "پخش تمام‌صفحه" : "پخش ویدیو"}
            </button>
          )}
          {!revealed && (
            <div className={styles.introControls} data-visible={needsTap || playback === "paused"}>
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
              {canFullscreen && !needsTap && (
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
      <div className={styles.interface} data-revealed={revealed}>
        {children}
      </div>
    </>
  );
}
