import { useState } from "react";
import { Plus, X } from "lucide-react";
import { audienceProfiles } from "@/data/edicaoVideoIA";

const GREEN = "#12CC1E";

const AudienceAccordionStrip = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-10 flex flex-col gap-3 lg:h-[340px] lg:flex-row">
      {audienceProfiles.map((profile, idx) => {
        const Icon = profile.icon;
        const isActive = idx === activeIndex;

        return (
          <button
            key={profile.number}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-expanded={isActive}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300 ${
              isActive
                ? "border-[#12CC1E]/60 bg-[#0E1C13] shadow-[0_20px_50px_rgba(18,204,30,0.14)] lg:flex-[3.4]"
                : "border-white/10 bg-[#09120D] hover:border-white/25 lg:flex-1"
            }`}
          >
            {isActive && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 80% at 100% 0%, rgba(18,204,30,0.16), transparent 65%)",
                }}
                aria-hidden="true"
              />
            )}

            {/* Topo do card */}
            <div className="relative z-10 flex w-full items-center justify-between gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: isActive
                    ? "rgba(18,204,30,0.18)"
                    : "rgba(255,255,255,0.04)",
                  borderColor: isActive
                    ? "rgba(18,204,30,0.45)"
                    : "rgba(255,255,255,0.1)",
                  color: isActive ? GREEN : "rgba(255,255,255,0.65)",
                }}
              >
                <Icon size={18} aria-hidden="true" />
              </span>

              {isActive ? (
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#12CC1E]/35 bg-[#12CC1E]/15 text-[#86efac]"
                  aria-hidden="true"
                >
                  <X size={13} />
                </span>
              ) : (
                <span className="flex items-center gap-2 lg:hidden">
                  <span className="text-sm font-semibold text-white/85">
                    {profile.shortTitle}
                  </span>
                  <Plus size={15} className="text-white/50" aria-hidden="true" />
                </span>
              )}
            </div>

            {/* Corpo expandido */}
            {isActive ? (
              <div className="relative z-10 mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#86efac]">
                  {profile.shortTitle}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {profile.headline}
                </h3>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-white/75 sm:text-[0.9375rem]">
                  {profile.description}
                </p>
              </div>
            ) : (
              <div className="relative z-10 mt-6 hidden lg:block">
                <p className="text-xs font-semibold text-white/60 transition-colors group-hover:text-white">
                  {profile.shortTitle}
                </p>
              </div>
            )}

            {/* Rodapé com número grande esmeralda */}
            <div className="relative z-10 mt-6 flex items-end justify-between">
              <span
                className="tabular text-3xl font-bold leading-none sm:text-4xl"
                style={{ color: isActive ? GREEN : "rgba(18,204,30,0.55)" }}
              >
                {profile.number}
              </span>
              {isActive && (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                  Perfil selecionado
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default AudienceAccordionStrip;
