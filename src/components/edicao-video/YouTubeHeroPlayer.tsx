import { Play, Volume2 } from "lucide-react";
import { extractYouTubeId, heroOrbitalChips } from "@/data/edicaoVideoIA";

const GREEN = "#12CC1E";

type YouTubeHeroPlayerProps = {
  videoUrlOrId: string;
  title?: string;
};

const YouTubeHeroPlayer = ({
  videoUrlOrId,
  title = "Edição de Vídeos com IA — Simplí AI Academy",
}: YouTubeHeroPlayerProps) => {
  const videoId = extractYouTubeId(videoUrlOrId);

  return (
    <div className="relative mx-auto w-full max-w-6xl">
      {/* Caixa showcase escura com dot-grid e brilho esmeralda */}
      <div className="ev-dot-grid relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#08100B]/90 px-3 py-4 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:px-6 sm:py-7 xl:px-8 xl:py-8">
        {/* Glow radial central atrás do vídeo */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(52% 62% at 50% 50%, rgba(18,204,30,0.18), transparent 72%)",
          }}
          aria-hidden="true"
        />

        {/* Anéis tracejados decorativos sutis (desktop) */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[420px] w-[940px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#12CC1E]/15 xl:block"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-5 xl:grid-cols-12 xl:gap-4">
          {/* 3 Chips orbitais à esquerda (desktop xl) */}
          <div className="hidden flex-col gap-4 xl:col-span-2 xl:flex">
            {heroOrbitalChips.left.map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <div
                  key={chip.label}
                  className={`flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0D1711]/95 px-3 py-2.5 text-left shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md ${
                    idx === 1 ? "-translate-x-2" : "translate-x-1"
                  }`}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "rgba(18,204,30,0.16)",
                      color: GREEN,
                    }}
                  >
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {chip.label}
                    </p>
                    <p className="tabular font-mono text-[10px] text-[#86efac]/85">
                      {chip.meta}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Player horizontal 16:9 do YouTube no centro */}
          <div className="mx-auto w-full max-w-[780px] xl:col-span-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#12CC1E]/30 bg-[#060B08] shadow-[0_24px_70px_rgba(0,0,0,0.75)] sm:rounded-3xl">
              {videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <a
                    href="#oferta"
                    aria-label="Ir para a oferta do curso"
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#12CC1E] text-[#06170A] shadow-[0_0_40px_rgba(18,204,30,0.45)]"
                  >
                    <Play size={26} fill="currentColor" className="ml-1" />
                  </a>
                  <p className="mt-4 text-sm font-medium text-white/80">
                    Assista ao vídeo de apresentação
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 3 Chips orbitais à direita (desktop xl) */}
          <div className="hidden flex-col gap-4 xl:col-span-2 xl:flex">
            {heroOrbitalChips.right.map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <div
                  key={chip.label}
                  className={`flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0D1711]/95 px-3 py-2.5 text-left shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md ${
                    idx === 1 ? "translate-x-2" : "-translate-x-1"
                  }`}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "rgba(18,204,30,0.16)",
                      color: GREEN,
                    }}
                  >
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {chip.label}
                    </p>
                    <p className="tabular font-mono text-[10px] text-[#86efac]/85">
                      {chip.meta}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chips compactos em telas menores que xl */}
        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-2 xl:hidden">
          {[...heroOrbitalChips.left, ...heroOrbitalChips.right].map((chip) => {
            const Icon = chip.icon;
            return (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1711]/90 px-3 py-1.5 text-[11px] font-medium text-white/85"
              >
                <Icon size={12} style={{ color: GREEN }} aria-hidden="true" />
                {chip.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Aviso de som abaixo da caixa do vídeo */}
      <div className="mt-4 flex flex-col items-center justify-center gap-1">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
          <Volume2 size={13} style={{ color: GREEN }} aria-hidden="true" />
          Ative o som para assistir
        </span>
      </div>
    </div>
  );
};

export default YouTubeHeroPlayer;
