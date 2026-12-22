import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

const GREEN = "#12CC1E";

// Prévias reais do app (5 s, sem som), em public/edicao-video/efeitos.
const effects = [
  { slug: "audio", name: "Áudio", text: "A mensagem de voz aparece na tela" },
  { slug: "interface-ao-vivo", name: "Interface ao vivo", text: "A conversa com a IA ganha vida" },
  { slug: "celular-flutuante", name: "Celular flutuante", text: "Uma notificação entra ao lado" },
  { slug: "relogio", name: "Relógio", text: "O tempo passa atrás de você" },
];

// Toca só quando aparece na tela, para não gastar a internet de quem está no celular.
const EffectVideo = ({ slug, name }: { slug: string; name: string }) => {
  const ref = useRef<HTMLVideoElement>(null);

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
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      preload="none"
      poster={`/edicao-video/efeitos/${slug}.jpg`}
      width={360}
      height={640}
      aria-label={`Prévia do efeito ${name}`}
      className="aspect-[9/16] h-auto w-full rounded-xl bg-black object-cover"
    >
      <source src={`/edicao-video/efeitos/${slug}.mp4`} type="video/mp4" />
    </video>
  );
};

const EffectsAppPreview = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#12CC1E]/30 bg-[#09120C] text-white shadow-[0_24px_70px_rgba(12,20,15,0.28)]">
      {/* Barra superior estilo janela do App */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
          </div>
          <span className="ml-1 font-mono text-xs font-semibold text-white/85">
            Simplí Apps · Biblioteca de Efeitos
          </span>
        </div>

        <span
          className="tabular inline-flex items-center gap-1.5 rounded-full border border-[#12CC1E]/40 px-3 py-1 font-mono text-[11px] font-bold"
          style={{
            backgroundColor: "rgba(18,204,30,0.14)",
            color: GREEN,
          }}
        >
          <Sparkles size={11} aria-hidden="true" />
          73 efeitos prontos · 10 categorias
        </span>
      </div>

      {/* Prévias reais de 4 efeitos */}
      <div className="grid grid-cols-2 gap-3 bg-[#060C08] p-3 sm:gap-4 sm:p-5 md:grid-cols-4">
        {effects.map((fx) => (
          <figure key={fx.slug}>
            <EffectVideo slug={fx.slug} name={fx.name} />
            <figcaption className="mt-2 px-0.5">
              <strong className="block text-sm font-semibold text-white">{fx.name}</strong>
              <span className="block text-xs leading-snug text-white/65">{fx.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Rodapé com destaque do Curador + oferta no checkout */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs text-white/65 sm:px-5">
        <span>
          Mais 69 efeitos no app. O{" "}
          <strong className="font-semibold text-white">Curador de Efeitos</strong>{" "}
          escolhe o certo para cada parte do vídeo.
        </span>
        <span style={{ color: GREEN }} className="font-mono font-bold">
          Adicione por +R$ 19,90 no checkout
        </span>
      </div>
    </div>
  );
};

export default EffectsAppPreview;
