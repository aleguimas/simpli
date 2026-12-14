import { useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  FolderGit2,
  Mic,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  courseModuleChapters,
  type CourseModuleChapter,
} from "@/data/edicaoVideoIA";

const GREEN = "#12CC1E";

const ModuleMockupWindow = ({ chapter }: { chapter: CourseModuleChapter }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#0C140F]/15 bg-[#0A130E] text-white shadow-[0_24px_60px_rgba(12,20,15,0.18)]">
      {/* Barra macOS escura */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
          </div>
          <span className="ml-1.5 truncate font-mono text-xs text-white/75">
            {chapter.previewTitle}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#12CC1E]/30 bg-[#12CC1E]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#86efac]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#12CC1E]" />
          {chapter.previewStatus}
        </span>
      </div>

      {/* Corpo específico de cada módulo real */}
      <div className="p-5 sm:p-6">
        {chapter.previewType === "setup" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#86efac]">
                <Terminal size={13} />
                <span>claude-code · ~/meu-projeto-videos</span>
              </div>
              <p className="mt-2.5 text-white/85">
                &gt; “instale o Remotion neste projeto e conecte com o GitHub”
              </p>
              <p className="mt-2 text-white/55">
                ✓ Node.js verificado · Remotion instalado · Repo sincronizado
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Composição", sub: "9:16 & 16:9" },
                { label: "Studio", sub: "Prévia ao vivo" },
                { label: "Render", sub: "MP4 final" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-[#12CC1E]/25 bg-[#12CC1E]/[0.07] p-3 text-center"
                >
                  <p className="text-xs font-bold text-white">{card.label}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#86efac]">
                    {card.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <FolderGit2 size={13} style={{ color: GREEN }} />
                VS Code · Claude Code · GitHub
              </span>
              <span className="text-[#86efac]">Zero código manual ✓</span>
            </div>
          </div>
        )}

        {chapter.previewType === "reels" && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between font-mono text-xs text-white/60">
              <span>Cronômetro real do Claude (Aulas 10–14)</span>
              <span className="font-semibold text-[#86efac]">Ao vivo</span>
            </div>

            {[
              {
                name: "1º Reels (55s bruto + caixas + skill)",
                detail: "Aula 10",
                time: "05:34",
              },
              {
                name: "Chamada dirigida em voz alta",
                detail: "Aula 11",
                time: "07:15",
              },
              {
                name: "12 vídeos brutos → resumo InovaHub",
                detail: "Aula 13",
                time: "22:12",
              },
              {
                name: "8 cortes Motion + copy 4 redes + 8 capas",
                detail: "Aula 14",
                time: "17:41",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] text-white/50">
                    {item.detail}
                  </p>
                </div>
                <span className="tabular shrink-0 rounded-full border border-[#12CC1E]/35 bg-[#12CC1E]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#86efac]">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        )}

        {chapter.previewType === "longform" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                  Institucional 16:9
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  58 GB de bruto
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#86efac]">
                  Pronto em 28:57 ✓
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                  Produto em Motion
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  100% animado
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#86efac]">
                  Pronto em 25:09 ✓
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#12CC1E]/30 bg-[#12CC1E]/[0.07] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#86efac]">
                  <Mic size={13} />
                  Avatar HeyGen + Voz Clonada
                </span>
                <span className="tabular font-mono text-[11px] font-bold text-white">
                  US$ 0,82 / vídeo
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                Clonagem instantânea da sua voz em 3:03 (US$ 0,78) + avatar
                animado pronto para gravar sem câmera.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Sparkles size={13} style={{ color: GREEN }} />
                Palestra 48m → YouTube + 11 cortes
              </span>
              <span className="tabular font-mono text-[11px] font-semibold text-[#86efac]">
                Capas + Copy ✓
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ChapterShowcase = () => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    "01 / 03": true,
    "02 / 03": true,
    "03 / 03": true,
  });

  const toggleModule = (num: string) => {
    setExpandedModules((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <div className="mt-14 space-y-16 md:space-y-20">
      {courseModuleChapters.map((chapter, index) => {
        const Icon = chapter.icon;
        const isReversed = index % 2 === 1;
        const isExpanded = Boolean(expandedModules[chapter.number]);

        return (
          <div
            key={chapter.number}
            className="border-t border-[#0C140F]/10 pt-12 first:border-t-0 first:pt-0"
          >
            {/* Cabeçalho centralizado do módulo (01 / 03) */}
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2.5">
                <span className="tabular font-mono text-xs font-bold tracking-[0.14em] text-[#0C140F]/55">
                  {chapter.number}
                </span>
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-[#06170A] shadow-[0_6px_18px_rgba(18,204,30,0.3)]"
                  style={{ backgroundColor: GREEN }}
                >
                  <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#12CC1E]/30 bg-[#12CC1E]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B8F14]">
                  {chapter.badge}
                </span>
              </div>
              <h3 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-[#0C140F] sm:text-3xl">
                {chapter.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#0C140F]/65 sm:text-base">
                {chapter.subtitle}
              </p>
            </div>

            {/* Grid alternado 2 colunas: cards brancos <-> janela escura macOS */}
            <div className="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div
                className={`space-y-3 lg:col-span-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                {chapter.highlights.map((card) => (
                  <div
                    key={card.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#0C140F]/8 bg-white p-5 shadow-[0_8px_24px_rgba(12,20,15,0.05)]"
                  >
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: "rgba(18,204,30,0.18)" }}
                      aria-hidden="true"
                    >
                      <Check size={14} strokeWidth={3} className="text-[#0B8F14]" />
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#0C140F]">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#0C140F]/65">
                        {card.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ModuleMockupWindow chapter={chapter} />
              </div>
            </div>

            {/* Grade completa das aulas reais do módulo */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#0C140F]/10 bg-white shadow-[0_8px_24px_rgba(12,20,15,0.04)]">
              <button
                type="button"
                onClick={() => toggleModule(chapter.number)}
                aria-expanded={isExpanded}
                className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-[#0C140F]/[0.02]"
              >
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0C140F]">
                  <Play size={12} fill="currentColor" className="text-[#0B9E15]" aria-hidden="true" />
                  Grade completa ({chapter.lessons.length} aulas gravadas · {chapter.durationSummary.split("·")[1]?.trim()})
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[#0C140F]/55 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isExpanded && (
                <div className="grid grid-cols-1 divide-y divide-[#0C140F]/8 border-t border-[#0C140F]/8 md:grid-cols-2 md:divide-y-0">
                  {chapter.lessons.map((lesson) => (
                    <div
                      key={lesson.number}
                      className="flex items-center justify-between gap-3 border-b border-[#0C140F]/8 px-5 py-3 last:border-b-0 md:odd:border-r"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <span className="tabular mt-0.5 font-mono text-[11px] font-bold text-[#0B9E15]">
                          {lesson.number}
                        </span>
                        <span className="text-xs font-semibold leading-snug text-[#0C140F] sm:text-sm">
                          {lesson.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {lesson.highlight && (
                          <span className="hidden rounded-full bg-[#12CC1E]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B8F14] sm:inline-block">
                            {lesson.highlight}
                          </span>
                        )}
                        <span className="tabular inline-flex items-center gap-1 font-mono text-[11px] text-[#0C140F]/50">
                          <Clock size={11} aria-hidden="true" />
                          {lesson.duration}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChapterShowcase;
