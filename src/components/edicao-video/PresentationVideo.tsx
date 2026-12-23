import { useEffect, useRef, useState } from "react";
import { VolumeX } from "lucide-react";

/**
 * Apresentação do curso (16:9) no topo da página. Toca muda, com legenda
 * queimada, assim que aparece; o toque volta ao começo com som e mostra os
 * controles do navegador para pausar e avançar.
 */
const PresentationVideo = ({
  src = "/edicao-video/apresentacao.mp4",
  poster = "/edicao-video/apresentacao.jpg",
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

  const turnOnSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => undefined);
    setSound(true);
  };

  return (
    <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-black">
      <video
        ref={ref}
        playsInline
        preload="metadata"
        poster={poster}
        controls={sound}
        width={960}
        height={540}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      {!sound && (
        <button
          type="button"
          onClick={turnOnSound}
          aria-label="Assistir com som desde o começo"
          className="absolute inset-0 flex items-start justify-center pt-3"
        >
          <span className="flex min-h-[40px] items-center gap-2 rounded-full bg-[#12CC1E] px-4 text-sm font-bold text-[#051408] shadow-lg md:text-base">
            <VolumeX size={18} aria-hidden="true" />
            Toque para ouvir
          </span>
        </button>
      )}
    </div>
  );
};

export default PresentationVideo;
