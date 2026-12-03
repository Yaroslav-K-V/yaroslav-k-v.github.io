import React, { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPreviewProps {
  src: string;
  webm?: string;
  poster?: string;
  alt: string;
  className?: string;
}

/**
 * Autoplays muted on desktop; on small screens shows the poster
 * with a tap-to-play overlay to save mobile data.
 * Supports both WebM (preferred, high compression) and MP4 fallback.
 */
export const VideoPreview: React.FC<VideoPreviewProps> = ({
  src,
  webm,
  poster,
  alt,
  className = "w-full aspect-video max-h-80 object-contain bg-[#101010]",
}) => {
  const [tapped, setTapped] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stillMode] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 640px)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  );

  useEffect(() => {
    setTapped(false);
  }, [src]);

  useEffect(() => {
    if (tapped && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [tapped]);

  useEffect(() => {
    if (stillMode) return;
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
  }, [stillMode, src]);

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
          aria-label={`Play ${alt}`}
        >
          {poster ? (
            <img
              src={poster}
              alt={alt}
              loading="lazy"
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

  return (
    <div className="overflow-hidden rounded-[3px] border border-[#3d3a39]">
      <video
        ref={videoRef}
        poster={poster}
        autoPlay={tapped}
        muted
        loop
        playsInline
        preload="metadata"
        controls={tapped}
        className={className}
      >
        {webmSource && <source src={webmSource} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};
