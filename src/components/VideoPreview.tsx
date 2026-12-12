import React, { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPreviewProps {
  src: string;
  webm?: string;
  poster?: string;
  alt: string;
  playLabel?: string;
  className?: string;
}

/**
 * Autoplays muted on desktop once near the viewport; on small screens or
 * reduced-motion setups shows the poster with a tap-to-play overlay.
 * Supports both WebM (preferred, high compression) and MP4 fallback.
 */
export const VideoPreview: React.FC<VideoPreviewProps> = ({
  src,
  webm,
  poster,
  alt,
  playLabel,
  className = "w-full aspect-video max-h-80 object-contain bg-[#101010]",
}) => {
  const [tapped, setTapped] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stillMode] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 640px)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  );

  const isVideo = Boolean(webm) || /\.(mp4|webm)(\?.*)?$/i.test(src);

  useEffect(() => {
    setTapped(false);
  }, [src]);

  useEffect(() => {
    if (!isVideo || stillMode || shouldLoad) return;
    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isVideo, stillMode, shouldLoad]);

  useEffect(() => {
    if (!isVideo) return;
    if ((shouldLoad || tapped) && videoRef.current) {
      videoRef.current.load();
    }
  }, [isVideo, shouldLoad, tapped, src]);

  useEffect(() => {
    if (isVideo && tapped && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isVideo, tapped]);

  useEffect(() => {
    if (!isVideo || stillMode || !shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    if (!("IntersectionObserver" in window)) {
      if (!document.hidden) {
        video.play().catch(() => {});
      }
      const handleVisibilityChange = () => {
        if (document.hidden) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange,
        );
      };
    }

    let isIntersecting = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        if (entry.isIntersecting && !document.hidden) {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (isIntersecting) {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isVideo, stillMode, shouldLoad, src]);

  if (!isVideo) {
    return (
      <div className="overflow-hidden rounded-[3px] border border-[#3d3a39]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={className}
        />
      </div>
    );
  }

  const webmSource =
    webm ||
    (src.endsWith(".mp4") ? src.replace(/\.mp4$/i, ".webm") : undefined);

  if (!tapped && stillMode) {
    return (
      <div className="overflow-hidden rounded-[3px] border border-[#3d3a39]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTapped(true);
          }}
          className="relative flex items-center justify-center w-full aspect-video bg-[#101010] overflow-hidden cursor-pointer"
          aria-label={playLabel ?? alt}
        >
          {poster ? (
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              className={`${className} h-full`}
            />
          ) : (
            <span className={`block ${className} h-full`} />
          )}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="p-3 rounded-[3px] bg-[#101010]/80 border border-[#3d3a39]">
              <Play className="w-6 h-6 text-[#eeeeee]" />
            </span>
          </span>
        </button>
      </div>
    );
  }

  const mountSources = shouldLoad || tapped;

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-[3px] border border-[#3d3a39]"
    >
      <video
        ref={videoRef}
        aria-label={alt}
        poster={poster}
        autoPlay={tapped}
        muted
        loop
        playsInline
        preload={mountSources ? "metadata" : "none"}
        controls={tapped}
        className={className}
      >
        {mountSources && webmSource && (
          <source src={webmSource} type="video/webm" />
        )}
        {mountSources && <source src={src} type="video/mp4" />}
      </video>
    </div>
  );
};
