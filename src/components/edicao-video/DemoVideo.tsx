import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Vídeo vertical da página (por padrão, o mesmo do anúncio).
 * Toca mudo quando aparece na tela; o toque liga o som e volta ao começo.
 */
const DemoVideo = ({
  src = "/edicao-video/demonstracao.mp4",
  poster = "/edicao-video/demonstracao.jpg",
}: {
  src?: string;
  poster?: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    const next = !sound;
    video.muted = !next;
    if (next) video.currentTime = 0;
    video.play().catch(() => undefined);
    setSound(next);
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={sound ? "Desligar o som do vídeo" : "Ligar o som do vídeo"}
      className="relative mx-auto block aspect-[9/16] w-[212px] overflow-hidden rounded-2xl border border-white/15 bg-black md:w-[320px]"
    >
      <video
        ref={ref}
        loop
        playsInline
        preload="none"
        poster={poster}
        width={480}
        height={854}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <span className="absolute inset-x-3 bottom-3 flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-black/75 px-3 text-sm font-semibold text-white">
        {sound ? (
          <Volume2 size={18} aria-hidden="true" />
        ) : (
          <VolumeX size={18} aria-hidden="true" />
        )}
        {sound ? "Som ligado" : "Toque para ouvir"}
      </span>
    </button>
  );
};

export default DemoVideo;
