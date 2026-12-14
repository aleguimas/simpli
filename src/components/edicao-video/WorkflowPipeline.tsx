import { useEffect, useState } from "react";
import { Check, Play, RotateCcw } from "lucide-react";
import { workflowSteps } from "@/data/edicaoVideoIA";

const GREEN = "#12CC1E";

const WorkflowPipeline = () => {
  const [activeIndex, setActiveIndex] = useState<number>(workflowSteps.length - 1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (activeIndex >= workflowSteps.length - 1) {
      setRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => prev + 1);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [running, activeIndex]);

  const handleRun = () => {
    setActiveIndex(0);
    setRunning(true);
  };

  const progress = Math.round(((activeIndex + 1) / workflowSteps.length) * 100);
  const currentStep = workflowSteps[activeIndex];

  return (
    <div className="mt-10 space-y-6">
      {/* Caixa 2 colunas: Prompt real de Vibe Coding (esquerda) + Console Claude/Remotion (direita) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Card gradiente esmeralda (VOCÊ) */}
        <div
          className="flex flex-col justify-between rounded-3xl p-6 text-[#051408] shadow-[0_20px_60px_rgba(18,204,30,0.20)] sm:p-8 lg:col-span-7"
          style={{
            background:
              "linear-gradient(135deg, #43F550 0%, #12CC1E 58%, #0DA618 100%)",
          }}
        >
          <div>
            <span className="inline-flex items-center rounded-full bg-[#06170A] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#43F550]">
              VOCÊ COMO DIRETOR (VIBE CODING)
            </span>
            <p className="mt-5 text-xl font-bold leading-snug sm:text-2xl md:text-[1.6rem]">
              “Leia os vídeos brutos da pasta, faça a transcrição, aplique a
              skill de identidade da marca e monte cortes em Motion no Remotion
              — já com as capas e a copy para 4 redes.”
            </p>
          </div>
          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#051408]/80">
            Você descreve → Claude edita → Studio mostra → Você ajusta
          </p>
        </div>

        {/* Painel de execução em tempo real (direita) */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#09120D] p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/60">
                <span
                  className={`h-2 w-2 rounded-full ${running ? "animate-pulse" : ""}`}
                  style={{ backgroundColor: GREEN }}
                />
                Claude Code + Remotion Studio
              </span>
              <span
                className="tabular font-mono text-xs font-bold"
                style={{ color: GREEN }}
              >
                {progress}%
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                Passo {currentStep.number} · {currentStep.duration}
              </p>
              <p className="mt-1 text-base font-bold text-white">
                {currentStep.title} — {currentStep.status}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                {currentStep.output}
              </p>
            </div>

            {/* Barra de progresso */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #12CC1E 0%, #5EF968 100%)",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#12CC1E]/40 bg-[#12CC1E]/10 px-4 text-xs font-bold uppercase tracking-[0.12em] text-[#86efac] transition-colors hover:bg-[#12CC1E]/20 hover:text-white disabled:opacity-60"
          >
            {running ? (
              <>
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Rodando passo {activeIndex + 1} de {workflowSteps.length}…
              </>
            ) : (
              <>
                <RotateCcw size={14} aria-hidden="true" />
                Simular fluxo Claude + Remotion
              </>
            )}
          </button>
        </div>
      </div>

      {/* Linha horizontal conectada de 5 etapas */}
      <div className="relative">
        <div
          className="pointer-events-none absolute left-10 right-10 top-[34px] hidden h-px bg-white/10 lg:block"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            const done = index <= activeIndex;
            const isCurrent = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => {
                  setRunning(false);
                  setActiveIndex(index);
                }}
                className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  isCurrent
                    ? "border-[#12CC1E]/60 bg-[#12CC1E]/[0.09] shadow-[0_10px_30px_rgba(18,204,30,0.12)]"
                    : done
                      ? "border-white/15 bg-[#0A130E]"
                      : "border-white/10 bg-[#08100B]/70 opacity-60 hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: done
                          ? "rgba(18,204,30,0.16)"
                          : "rgba(255,255,255,0.04)",
                        borderColor: done
                          ? "rgba(18,204,30,0.45)"
                          : "rgba(255,255,255,0.1)",
                        color: done ? GREEN : "rgba(255,255,255,0.55)",
                      }}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="tabular font-mono text-[11px] font-semibold text-white/45">
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-3.5 text-sm font-bold text-white">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">
                    {step.output}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 font-mono text-[11px]">
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: done
                        ? "rgba(18,204,30,0.22)"
                        : "rgba(255,255,255,0.08)",
                      color: done ? GREEN : "rgba(255,255,255,0.4)",
                    }}
                  >
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className={done ? "text-[#86efac]" : "text-white/45"}>
                    {step.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkflowPipeline;
