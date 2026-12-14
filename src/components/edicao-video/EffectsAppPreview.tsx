import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Volume2,
} from "lucide-react";
import {
  effectsLibraryCategories,
  type EffectPreviewItem,
} from "@/data/edicaoVideoIA";

const GREEN = "#12CC1E";

const EffectVisualStage = ({
  effect,
  replayKey,
}: {
  effect: EffectPreviewItem;
  replayKey: number;
}) => {
  return (
    <div
      key={`${effect.id}-${replayKey}`}
      className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#12CC1E]/30 bg-[#050B07] p-4 shadow-inner"
    >
      {/* Fundo específico por estilo visual */}
      {effect.visualStyle === "grid" || effect.visualStyle === "hud" ? (
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(18,204,30,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,204,30,0.45) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              effect.visualStyle === "burn" || effect.visualStyle === "leak"
                ? "radial-gradient(65% 80% at 85% 30%, rgba(18,204,30,0.45), transparent 68%)"
                : "radial-gradient(65% 75% at 50% 45%, rgba(18,204,30,0.22), transparent 72%)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Barra superior do palco */}
      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-white/80">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#12CC1E]" />
          PRÉVIA AO VIVO
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/70">
          {effect.format}
        </span>
      </div>

      {/* Centro visual demonstrativo do efeito */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-3 text-center">
        {effect.visualStyle === "wave" ? (
          <div className="flex w-full max-w-[240px] flex-col items-center gap-2">
            <div className="flex h-12 w-full items-end justify-center gap-1.5">
              {[30, 75, 100, 62, 92, 48, 86, 98, 55, 78, 42, 66, 36].map(
                (h, i) => (
                  <span
                    key={i}
                    className="ev-wave-bar w-2 rounded-full bg-[#12CC1E]"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 75}ms`,
                    }}
                  />
                ),
              )}
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#86efac]">
              <Volume2 size={11} />
              -20 LUFS · WAV pronto p/ timeline
            </span>
          </div>
        ) : effect.visualStyle === "callout" ? (
          <div className="academy-rise rounded-2xl border-2 border-[#12CC1E] bg-[#0C140F]/95 px-4 py-3 shadow-[0_0_28px_rgba(18,204,30,0.3)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#86efac]">
              Pergunta 01 / 04
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              “Qual resultado você quer no cliente?”
            </p>
          </div>
        ) : effect.visualStyle === "badge" ? (
          <div className="academy-rise inline-flex items-center gap-2 rounded-full border border-[#12CC1E] bg-[#12CC1E] px-4 py-2 text-xs font-extrabold text-[#051408] shadow-[0_0_30px_rgba(18,204,30,0.45)]">
            <Sparkles size={13} />
            TEMPO DE EDIÇÃO · 05:34
          </div>
        ) : effect.visualStyle === "lettering" ? (
          <div className="academy-rise flex items-center gap-2.5 rounded-xl border-l-4 border-[#12CC1E] bg-black/75 px-4 py-2.5 text-left backdrop-blur-md">
            <div>
              <p className="text-sm font-extrabold text-white">
                Alexandre Guimarães
              </p>
              <p className="font-mono text-[10px] text-[#86efac]">
                Simplí AI Academy · Kit de Marca
              </p>
            </div>
          </div>
        ) : effect.visualStyle === "step" ? (
          <div className="academy-rise w-44 rounded-2xl border border-[#12CC1E]/50 bg-[#0C140F]/95 p-3 text-left">
            <span className="rounded bg-[#12CC1E]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#86efac]">
              PASSO 2 DE 5
            </span>
            <p className="mt-1.5 text-xs font-bold text-white">
              Aplicar Skill no Studio
            </p>
          </div>
        ) : (
          <div className="academy-rise flex flex-col items-center">
            <div className="flex items-center gap-2 rounded-2xl border border-[#12CC1E]/45 bg-[#12CC1E]/15 px-4 py-2.5 backdrop-blur-md">
              <Play size={14} fill="currentColor" style={{ color: GREEN }} />
              <span className="text-sm font-extrabold text-white">
                {effect.name}
              </span>
            </div>
            <span className="mt-2 font-mono text-[10px] text-[#86efac]">
              {effect.tag} · duração {effect.duration}
            </span>
          </div>
        )}
      </div>

      {/* Barra inferior estilo scrubber de timeline */}
      <div className="relative z-10 flex items-center gap-2">
        <span className="tabular font-mono text-[10px] text-white/50">
          00:00
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-2/3 rounded-full"
            style={{
              background: "linear-gradient(90deg, #12CC1E 0%, #5EF968 100%)",
            }}
          />
        </div>
        <span className="tabular font-mono text-[10px] text-[#86efac]">
          {effect.duration}
        </span>
      </div>
    </div>
  );
};

const EffectsAppPreview = () => {
  const [activeCatId, setActiveCatId] = useState(effectsLibraryCategories[0].id);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(
    effectsLibraryCategories[0].items[0].id,
  );
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeCategory =
    effectsLibraryCategories.find((c) => c.id === activeCatId) ??
    effectsLibraryCategories[0];

  const allEffects = useMemo(
    () => effectsLibraryCategories.flatMap((cat) => cat.items),
    [],
  );

  const visibleItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return activeCategory.items;
    return allEffects.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.tag.toLowerCase().includes(trimmed) ||
        item.promptHint.toLowerCase().includes(trimmed),
    );
  }, [query, activeCategory, allEffects]);

  const selectedEffect =
    visibleItems.find((i) => i.id === selectedId) ??
    visibleItems[0] ??
    activeCategory.items[0];

  const totalEffects = effectsLibraryCategories.reduce(
    (sum, cat) => sum + cat.count,
    0,
  );

  const handleSelectCategory = (catId: string) => {
    setActiveCatId(catId);
    setQuery("");
    const cat = effectsLibraryCategories.find((c) => c.id === catId);
    if (cat?.items[0]) {
      setSelectedId(cat.items[0].id);
      setReplayKey((k) => k + 1);
    }
  };

  const handleCopyPrompt = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(selectedEffect.promptHint).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#12CC1E]/30 bg-[#09120C] text-white shadow-[0_24px_70px_rgba(12,20,15,0.28)]">
      {/* Topbar estilo App real */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
          </div>
          <span className="ml-1 font-mono text-xs font-semibold text-white/85">
            app.simpli.ia.br/efeitos
          </span>
        </div>
        <span
          className="tabular inline-flex items-center gap-1.5 rounded-full border border-[#12CC1E]/35 px-2.5 py-1 font-mono text-[11px] font-bold"
          style={{
            backgroundColor: "rgba(18,204,30,0.12)",
            color: GREEN,
          }}
        >
          <Sparkles size={11} aria-hidden="true" />+{totalEffects - 2} efeitos prontos
        </span>
      </div>

      {/* Busca funcional + abas de categoria */}
      <div className="border-b border-white/10 p-4 sm:p-5">
        <label className="relative flex items-center">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 text-white/40"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Testar busca no app: ex. zoom, glitch, grid, alerta…"
            aria-label="Buscar efeitos na prévia do app"
            className="h-10 w-full rounded-xl border border-white/12 bg-white/[0.05] pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#12CC1E] focus:outline-none"
          />
        </label>

        <div
          className="mt-3.5 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Categorias da biblioteca de efeitos"
        >
          {effectsLibraryCategories.map((category) => {
            const Icon = category.icon;
            const isActive = !query.trim() && category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-[#12CC1E]/55 bg-[#12CC1E]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon
                  size={13}
                  style={{ color: isActive ? GREEN : undefined }}
                  aria-hidden="true"
                />
                <span>{category.label}</span>
                <span className="tabular rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/75">
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Corpo do App: Lista clicável (esquerda) + Palco de Prévia + Prompt (direita) */}
      <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-12">
        {/* Lista de efeitos */}
        <div className="space-y-2 md:col-span-6">
          {visibleItems.length > 0 ? (
            visibleItems.slice(0, 4).map((effect) => {
              const isSelected = effect.id === selectedEffect.id;
              return (
                <button
                  key={effect.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(effect.id);
                    setReplayKey((k) => k + 1);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#12CC1E]/60 bg-[#12CC1E]/[0.11] shadow-[0_8px_24px_rgba(18,204,30,0.12)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: isSelected
                          ? GREEN
                          : "rgba(18,204,30,0.12)",
                        borderColor: isSelected
                          ? GREEN
                          : "rgba(18,204,30,0.28)",
                        color: isSelected ? "#051408" : GREEN,
                      }}
                    >
                      <Play
                        size={14}
                        fill="currentColor"
                        className="ml-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {effect.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-white/55">
                        {effect.tag} ·{" "}
                        <span className="tabular text-white/75">
                          {effect.duration}
                        </span>
                      </p>
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center text-xs text-white/55">
              Nenhum efeito encontrado para “{query}”. Limpe a busca para ver as
              categorias.
            </div>
          )}
        </div>

        {/* Palco visual ao vivo + comando pronto para o Claude */}
        <div className="flex flex-col justify-between gap-3 md:col-span-6">
          <EffectVisualStage effect={selectedEffect} replayKey={replayKey} />

          <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#86efac]">
                <Terminal size={11} />
                Comando pronto p/ Claude Code
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setReplayKey((k) => k + 1)}
                  title="Rever animação"
                  aria-label="Rever prévia do efeito"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  <RotateCcw size={11} />
                </button>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1 rounded-md border border-[#12CC1E]/35 bg-[#12CC1E]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#86efac] transition-colors hover:bg-[#12CC1E]/25"
                >
                  {copied ? (
                    <>
                      <Check size={10} />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={10} />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-white/80">
              “{selectedEffect.promptHint}”
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-5 py-3 text-xs text-white/55">
        <span>
          Prévia interativa · {activeCategory.count} efeitos em{" "}
          <strong className="text-white/80">{activeCategory.label}</strong>
        </span>
        <span style={{ color: GREEN }} className="font-mono font-bold">
          Adicione por +R$ 19,90 no checkout
        </span>
      </div>
    </div>
  );
};

export default EffectsAppPreview;
