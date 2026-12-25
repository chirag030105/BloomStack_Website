'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function HomeHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (motion.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // The poster remains visible if autoplay is unavailable.
        });
      }
    };

    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => {
      motion.removeEventListener('change', syncMotion);
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <>
      <div className="home-hero-media" aria-hidden="true">
        <video
          ref={videoRef}
          className="home-hero-video"
          src="/hero-banner-video.mp4?v=1d5ecd48ab06"
          poster="/hero-banner-poster.webp?v=1d5ecd48ab06"
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <div className="home-hero-shade" aria-hidden="true" />
      <button
        type="button"
        className="home-hero-video-toggle"
        onClick={togglePlayback}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        title={playing ? 'Pause background video' : 'Play background video'}
      >
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
    </>
  );
}
