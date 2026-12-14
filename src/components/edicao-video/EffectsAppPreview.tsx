import { Sparkles } from "lucide-react";

const GREEN = "#12CC1E";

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

      {/* Print real — Desktop */}
      <div className="hidden bg-[#060C08] md:block">
        <img
          src="/edicao-video/biblioteca-efeitos-desktop.jpg"
          alt="Print real do App Biblioteca de Efeitos da Simplí mostrando a Skill Curador de Efeitos e o catálogo completo com 73 de 73 efeitos prontos divididos em 10 categorias"
          className="h-auto w-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Print real — Mobile */}
      <div className="bg-[#060C08] p-3 md:hidden">
        <div className="mx-auto max-w-[360px] overflow-hidden rounded-2xl border border-white/10 shadow-xl">
          <img
            src="/edicao-video/biblioteca-efeitos-mobile.jpg"
            alt="Print real no celular do App Biblioteca de Efeitos da Simplí com a Skill Curador de Efeitos e os 73 efeitos prontos"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Rodapé com destaque da Skill Curador + oferta no checkout */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs text-white/65 sm:px-5">
        <span>
          Inclui a{" "}
          <strong className="font-semibold text-white">
            Skill Curador de Efeitos
          </strong>{" "}
          (Claude · Codex · Gemini) + copiar prompt em 1 clique
        </span>
        <span style={{ color: GREEN }} className="font-mono font-bold">
          Adicione por +R$ 19,90 no checkout
        </span>
      </div>
    </div>
  );
};

export default EffectsAppPreview;
