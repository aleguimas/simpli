import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  HelpCircle,
  Lock,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import YouTubeHeroPlayer from "@/components/edicao-video/YouTubeHeroPlayer";
import WorkflowPipeline from "@/components/edicao-video/WorkflowPipeline";
import ChapterShowcase from "@/components/edicao-video/ChapterShowcase";
import AudienceAccordionStrip from "@/components/edicao-video/AudienceAccordionStrip";
import EffectsAppPreview from "@/components/edicao-video/EffectsAppPreview";
import MobileSalesPage from "@/components/edicao-video/MobileSalesPage";
import {
  getTrackedCheckoutUrl,
  trackCheckoutClick,
} from "@/components/edicao-video/checkout";
import {
  COURSE_WHATSAPP_SUPORTE,
  COURSE_YOUTUBE_URL_OR_ID,
  comparisonRows,
  courseFaqs,
  courseInstructor,
  courseOffer,
  courseRequirements,
  marqueeBottomItems,
  marqueeTopItems,
  offerBreakdownBars,
  onboardingSteps,
  stopwatchReceiptItems,
} from "@/data/edicaoVideoIA";
import "@/components/edicao-video/edicao-video.css";

const GREEN = "#12CC1E";
const PAGE_PATH = "/edicao-de-video-com-ia";
const PAGE_URL = `https://www.simpli.ia.br${PAGE_PATH}`;

/**
 * O arquivo /ai-academy-logo-branca.png é quadrado (1:1) com margem
 * transparente acima e abaixo do wordmark horizontal. Este wrapper recorta
 * apenas o espaço vazio para manter a logo legível e proporcional.
 */
const AcademyLogo = ({
  size = "hero",
  priority = false,
}: {
  size?: "hero" | "card" | "footer";
  priority?: boolean;
}) => {
  const frameClass =
    size === "hero"
      ? "h-12 w-52 sm:h-14 sm:w-60"
      : size === "card"
        ? "h-10 w-44"
        : "h-9 w-40 opacity-90";

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden ${frameClass}`}
    >
      <img
        src="/ai-academy-logo-branca.png"
        alt="Simplí AI Academy"
        className="w-[116%] max-w-none select-none object-contain"
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
};

// Abaixo de 768px a página usa uma versão própria, mais curta (MobileSalesPage).
const MOBILE_QUERY = "(max-width: 767px)";

const useIsMobileLayout = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return isMobile;
};

const CtaPill = ({
  href,
  label,
  location,
  external = false,
  fullWidth = false,
}: {
  href: string;
  label: string;
  location: string;
  external?: boolean;
  fullWidth?: boolean;
}) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noreferrer" : undefined}
    onClick={() => {
      if (external) trackCheckoutClick(location);
    }}
    className={`ev-cta-pill ${fullWidth ? "w-full" : "w-full sm:w-auto"}`}
  >
    <span className="ev-cta-arrow" aria-hidden="true">
      <ArrowRight size={18} strokeWidth={2.5} />
    </span>
    <span className="pr-1 text-center">{label}</span>
  </a>
);

const TrustMicroBadges = ({ dark = true }: { dark?: boolean }) => (
  <div
    className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium ${
      dark ? "text-white/60" : "text-[#0C140F]/60"
    }`}
  >
    <span className="inline-flex items-center gap-1.5">
      <Lock size={13} style={{ color: GREEN }} aria-hidden="true" />
      22 aulas (2h31) · Acesso imediato
    </span>
    <span className="inline-flex items-center gap-1.5">
      <ShieldCheck size={13} style={{ color: GREEN }} aria-hidden="true" />
      Garantia incondicional de 7 dias
    </span>
  </div>
);

const EdicaoVideoIA = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isMobile = useIsMobileLayout();
  const [checkoutUrl] = useState(getTrackedCheckoutUrl);

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${PAGE_URL}#course`,
    name: "Edição de Vídeos com IA (Claude Code + Remotion)",
    description:
      "22 aulas práticas (~2h31) da Simplí AI Academy para editar Reels 9:16, vídeos longos 16:9, Motion, Skills de marca e Avatar com voz clonada usando Claude Code e Remotion por R$ 47,00 — com adicional opcional de +R$ 19,90 no checkout para biblioteca com +70 efeitos e app.",
    inLanguage: "pt-BR",
    provider: {
      "@type": "EducationalOrganization",
      name: "Simplí AI Academy",
      url: "https://www.simpli.ia.br/ai-academy",
      logo: "https://www.simpli.ia.br/ai-academy-logo-branca.png",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT2H31M",
    },
    offers: {
      "@type": "Offer",
      name: "Edição de Vídeos com IA — 22 aulas",
      price: "47.00",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: PAGE_URL,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: courseFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="academy ev-page min-h-screen">
      <SEO
        title="Edição de Vídeos com IA (Claude + Remotion) — Simplí AI Academy"
        description="Dirija o vídeo em português. O Claude edita, anima e entrega em minutos. 22 aulas práticas (~2h31) por R$ 47,00 — Reels em 5m34, 8 cortes com capas em 17m41, vídeos 16:9 em Motion e Avatar com voz clonada."
        keywords="curso edição de vídeos com IA, edição de vídeo com Claude, Claude Code Remotion, vibe coding vídeo, criar reels com IA, avatar HeyGen voz clonada, Simplí AI Academy"
        canonical={PAGE_PATH}
        ogTitle="Edição de Vídeos com IA — 22 Aulas Práticas | Simplí AI Academy"
        ogDescription="Dirija o vídeo em português e deixe o Claude editar no Remotion: 22 aulas práticas por R$ 47,00 + biblioteca de +70 efeitos opcional por +R$ 19,90 no checkout."
        ogImage="https://www.simpli.ia.br/ai-academy-logo-branca.png"
        structuredData={[courseSchema, faqSchema]}
      />

      {isMobile ? (
        <MobileSalesPage checkoutUrl={checkoutUrl} />
      ) : (
      <>

      {/* ================================================================ */}
      {/* 1. HERO (#topo) — Dark Grid, Sem Navbar, Headline + YouTube 16:9 */}
      {/* ================================================================ */}
      <section
        id="topo"
        className="ev-dark-grid relative px-4 pb-16 pt-8 sm:px-6 md:px-10 md:pb-24 md:pt-11"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
          style={{
            background:
              "radial-gradient(58% 65% at 50% 0%, rgba(18,204,30,0.20), transparent 72%)",
          }}
          aria-hidden="true"
        />

        <span className="ev-diamond pointer-events-none absolute left-6 top-6 hidden md:block" aria-hidden="true" />
        <span className="ev-diamond pointer-events-none absolute right-6 top-6 hidden md:block" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
          {/* Logo Simplí AI Academy (sem navbar) */}
          <div className="academy-rise academy-rise-1 flex flex-col items-center">
            <AcademyLogo size="hero" priority />

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
              <span
                className="h-2 w-2 animate-pulse rounded-full"
                style={{
                  backgroundColor: GREEN,
                  boxShadow: "0 0 10px rgba(18,204,30,0.9)",
                }}
              />
              22 Aulas Práticas · Claude Code + Remotion · Vibe Coding
            </div>
          </div>

          {/* Headline curta com contraste real, novidade e velocidade */}
          <h1 className="academy-rise academy-rise-2 mt-5 max-w-4xl text-balance text-[1.9rem] font-bold leading-[1.08] tracking-tight text-white sm:text-4xl md:text-[3.125rem]">
            Dirija o vídeo em português.
            <br className="hidden sm:block" /> O Claude edita, anima e entrega{" "}
            <span className="ev-green-underline">
              <span className="ev-green-gradient-text">em minutos.</span>
            </span>
          </h1>

          {/* Subheadline com provas reais cronometradas e quebra de objeção */}
          <p className="academy-rise academy-rise-2 mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base md:text-lg">
            <strong className="font-semibold text-white">
              Aperte o play abaixo
            </strong>{" "}
            e veja como criar Reels em 5m34, 8 cortes em Motion com capas e copy
            em 17m41 e vídeos 16:9 com avatar —{" "}
            <span className="text-white/90">sem programar uma linha.</span>
          </p>

          {/* Caixa VSL com Vídeo Horizontal YouTube 16:9 + 6 Chips com Tempos Reais */}
          <div className="academy-rise academy-rise-3 mt-7 w-full">
            <YouTubeHeroPlayer
              videoUrlOrId={COURSE_YOUTUBE_URL_OR_ID}
              title="Edição de Vídeos com IA — Apresentação do Curso"
            />
          </div>

          {/* CTA Pill principal + micro-provas (direto para o checkout) */}
          <div className="academy-rise academy-rise-3 mt-7 flex w-full flex-col items-center gap-4">
            <CtaPill
              href={checkoutUrl}
              label="Quero as 22 aulas por R$ 47,00"
              location="hero_cta"
              external
            />
            <TrustMicroBadges dark />
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. FAIXAS DIAGONAIS CRUZADAS (Marquee Divider)                   */}
      {/* ================================================================ */}
      <div
        className="relative -my-2 overflow-hidden py-8 sm:py-10"
        aria-hidden="true"
      >
        <div className="relative z-10 -mx-6 rotate-[1.4deg] border-y border-white/10 bg-[#08100B] py-3.5 shadow-xl">
          <div className="ev-marquee-track-right items-center gap-8">
            {[...marqueeBottomItems, ...marqueeBottomItems, ...marqueeBottomItems].map(
              (item, idx) => (
                <div
                  key={`${item.text}-${idx}`}
                  className="flex shrink-0 items-center gap-4"
                >
                  <span className="text-lg font-bold" style={{ color: GREEN }}>
                    +
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] text-white/85 sm:text-sm">
                    {item.text}
                  </span>
                  <span className="rounded-full border border-[#12CC1E]/35 bg-[#12CC1E]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#86efac]">
                    {item.tag}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        <div
          className="relative z-20 -mx-6 -mt-10 -rotate-[1.6deg] py-3.5 shadow-[0_14px_40px_rgba(18,204,30,0.28)]"
          style={{
            background: "linear-gradient(90deg, #12CC1E 0%, #3AF048 50%, #12CC1E 100%)",
          }}
        >
          <div className="ev-marquee-track-left items-center gap-8 text-[#051408]">
            {[...marqueeTopItems, ...marqueeTopItems, ...marqueeTopItems].map(
              (label, idx) => (
                <div
                  key={`${label}-${idx}`}
                  className="flex shrink-0 items-center gap-4"
                >
                  <Sparkles size={14} strokeWidth={2.5} />
                  <span className="text-xs font-extrabold tracking-[0.14em] sm:text-sm">
                    {label}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* 3. FLUXO VIBE CODING INTERATIVO (#fluxo) — Dark Grid             */}
      {/* ================================================================ */}
      <section
        id="fluxo"
        className="ev-dark-grid px-4 py-16 sm:px-6 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86efac]">
              <Sparkles size={12} style={{ color: GREEN }} aria-hidden="true" />
              Vibe Coding aplicado a vídeo
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              Você dirige a cena.{" "}
              <span className="ev-green-gradient-text">
                O Claude Code monta no Remotion.
              </span>
            </h2>
            <p className="mt-3 text-base text-white/65 sm:text-lg">
              Em vez de arrastar mil cliques na timeline, você conversa com a IA
              em português, aprova a prévia no Studio e já sai com vídeo, capa e
              copy.
            </p>
          </div>

          <WorkflowPipeline />
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. PAINEL CLARO — Os 3 Módulos Reais e Todas as 22 Aulas         */}
      {/* ================================================================ */}
      <section id="conteudo" className="px-3 py-4 sm:px-6 md:px-10">
        <div className="ev-light-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-14 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:px-8 md:px-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12CC1E]/25 bg-[#12CC1E]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B8F14]">
              <Sparkles size={12} aria-hidden="true" />
              Grade real · 22 aulas aprovadas (~2h31)
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-[#0C140F] sm:text-4xl md:text-[2.75rem]">
              Três módulos práticos, zero enrolação.
              <br />
              <span className="text-[#0B9E15]">
                Todas as 22 aulas gravadas ao vivo.
              </span>
            </h2>
            <p className="mt-3 text-base text-[#0C140F]/65 sm:text-lg">
              Do ambiente configurado em 29 minutos até projetos reais de
              clientes em 9:16 e 16:9 — sempre mostrando o vídeo cru, o
              cronômetro real do Claude e o vídeo pronto no final.
            </p>
          </div>

          <ChapterShowcase />

          <div className="mt-14 flex flex-col items-center gap-3 text-center">
            <CtaPill
              href={checkoutUrl}
              label="Quero acesso às 22 aulas por R$ 47,00"
              location="conteudo_cta"
              external
            />
            <TrustMicroBadges dark={false} />
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. RECIBO DO CRONÔMETRO REAL + INSTRUTOR (#recibo) — Dark Grid   */}
      {/* ================================================================ */}
      <section
        id="recibo"
        className="ev-dark-grid px-4 py-16 sm:px-6 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86efac]">
              <Clock size={12} style={{ color: GREEN }} aria-hidden="true" />
              O recibo · cronômetro aberto na tela
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              Sem promessa vaga.{" "}
              <span className="ev-green-gradient-text">
                Os tempos exatos gravados nas aulas.
              </span>
            </h2>
            <p className="mt-3 text-base text-white/65 sm:text-lg">
              Em cada projeto do Módulo 2 e do Módulo 3 o cronômetro soma apenas
              o tempo real do Claude trabalhando até entregar o vídeo pronto.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Esquerda: Card estilo Recibo de Papel com os 8 tempos reais */}
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#F6F9F6] p-6 text-[#0C140F] shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-dashed border-[#0C140F]/20 pb-4">
                <div>
                  <p className="font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-[#0C140F]">
                    RECIBO DE TEMPO REAL
                  </p>
                  <p className="mt-0.5 text-xs text-[#0C140F]/55">
                    Simplí AI Academy · Edições ao vivo com Claude Code
                  </p>
                </div>
                <span className="rotate-[-6deg] rounded-full border-2 border-[#0B9E15] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0B9E15]">
                  AO VIVO ✓
                </span>
              </div>

              <div className="mt-4 divide-y divide-dashed divide-[#0C140F]/15">
                <div className="grid grid-cols-12 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0C140F]/45">
                  <span className="col-span-7">Entrega real da aula</span>
                  <span className="col-span-2 text-center">Aula</span>
                  <span className="col-span-3 text-right">Claude</span>
                </div>
                {stopwatchReceiptItems.map((row) => (
                  <div
                    key={row.piece}
                    className="grid grid-cols-12 items-center py-3 text-xs sm:text-sm"
                  >
                    <span className="col-span-7 pr-2 font-semibold text-[#0C140F]">
                      {row.piece}
                    </span>
                    <span className="col-span-2 text-center font-mono text-[11px] text-[#0C140F]/55">
                      {row.lesson}
                    </span>
                    <span className="tabular col-span-3 text-right font-mono font-extrabold text-[#0B9E15]">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#0C140F]/15 pt-4">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#0C140F]/70">
                  Custo do curso completo (22 aulas)
                </span>
                <span className="tabular font-mono text-xl font-extrabold text-[#0B9E15]">
                  R$ 47,00
                </span>
              </div>
              <p className="mt-2 font-mono text-[10px] text-[#0C140F]/50">
                * Menos de R$ 2,15 por aula gravada · Avatar HeyGen (~US$ 0,82) e voz clonada (~US$ 0,78) opcionais.
              </p>
            </div>

            {/* Direita: Card do Instrutor (Guimas) + Destaque de Economia */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-[#09120D] p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <img
                    src={courseInstructor.image}
                    alt={courseInstructor.name}
                    className="h-20 w-20 shrink-0 rounded-2xl border border-[#12CC1E]/35 object-cover"
                    loading="lazy"
                  />
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#86efac]">
                      Quem ensina na prática
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {courseInstructor.name}
                    </h3>
                    <p className="text-xs text-white/55">
                      {courseInstructor.role}
                    </p>
                  </div>
                </div>
                <blockquote className="mt-5 rounded-2xl border border-[#12CC1E]/25 bg-[#12CC1E]/[0.06] p-4 text-sm font-semibold italic text-white/90">
                  {courseInstructor.quote}
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {courseInstructor.bio}
                </p>
              </div>

              <div className="rounded-3xl border border-[#12CC1E]/30 bg-[#12CC1E]/[0.07] p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#86efac]">
                  Consumo real de tokens (Aula 7)
                </p>
                <p className="mt-2 text-lg font-bold text-white">
                  Edição de vídeo gasta pouco token.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  O trabalho pesado é processamento local no seu computador via
                  Remotion — na Aula 7 você aprende exatamente qual modelo usar
                  e como gerenciar sua sessão de 5 horas sem estourar o plano.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. PAINEL CLARO — Comparativo 3 Caminhos (#comparativo)          */}
      {/* ================================================================ */}
      <section id="comparativo" className="px-3 py-4 sm:px-6 md:px-10">
        <div className="ev-light-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-14 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:px-8 md:px-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold leading-tight text-[#0C140F] sm:text-4xl md:text-[2.75rem]">
              Por que editar com Claude + Remotion vence
              <br />
              <span className="text-[#0B9E15]">os dois caminhos antigos.</span>
            </h2>
            <p className="mt-3 text-base text-[#0C140F]/65 sm:text-lg">
              Compare tempo, investimento e autonomia antes de continuar
              editando do mesmo jeito.
            </p>
          </div>

          {/* Mobile: cards empilhados */}
          <div className="mt-10 space-y-3 md:hidden">
            {comparisonRows.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-[#0C140F]/10 bg-white p-4 shadow-[0_8px_20px_rgba(12,20,15,0.04)]"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0C140F]/55">
                  {row.label}
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-start gap-2 text-[#0C140F]/60">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-600">
                      <X size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0C140F]/75">Manual:</strong>{" "}
                      {row.manual}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#0C140F]/60">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-600">
                      <X size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0C140F]/75">Editor avulso:</strong>{" "}
                      {row.freelancer}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl border border-[#12CC1E]/40 bg-[#12CC1E]/[0.08] px-3 py-2 font-bold text-[#0C140F]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#12CC1E] text-[#051408]">
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="text-[#0B8F14]">Claude + Remotion:</strong>{" "}
                      {row.simpli}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: matriz 4 colunas */}
          <div className="mt-12 hidden md:block">
            <div className="grid grid-cols-12 items-stretch gap-3">
              <div className="col-span-3 flex flex-col pt-[108px]">
                {comparisonRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex h-16 items-center border-t border-[#0C140F]/10 pr-3 text-xs font-bold uppercase tracking-[0.08em] text-[#0C140F]/65"
                  >
                    {row.label}
                  </div>
                ))}
              </div>

              <div className="col-span-3 flex flex-col pt-5">
                <div className="flex h-[88px] flex-col items-center justify-center px-3 text-center">
                  <p className="text-sm font-bold text-[#0C140F]/70">
                    Editar tudo no braço
                  </p>
                  <p className="text-xs text-[#0C140F]/45">Timeline manual</p>
                </div>
                {comparisonRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex h-16 items-center gap-2 border-t border-[#0C140F]/10 px-3 text-xs text-[#0C140F]/60"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-600">
                      <X size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{row.manual}</span>
                  </div>
                ))}
              </div>

              <div className="col-span-3 flex flex-col pt-5">
                <div className="flex h-[88px] flex-col items-center justify-center px-3 text-center">
                  <p className="text-sm font-bold text-[#0C140F]/70">
                    Contratar editor avulso
                  </p>
                  <p className="text-xs text-[#0C140F]/45">Por demanda</p>
                </div>
                {comparisonRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex h-16 items-center gap-2 border-t border-[#0C140F]/10 px-3 text-xs text-[#0C140F]/60"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-600">
                      <X size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{row.freelancer}</span>
                  </div>
                ))}
              </div>

              <div className="col-span-3 flex flex-col rounded-3xl border-2 border-[#12CC1E] bg-white px-4 pb-4 pt-5 shadow-[0_20px_50px_rgba(18,204,30,0.16)]">
                <div className="flex h-[88px] flex-col items-center justify-center text-center">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0C140F] text-[#12CC1E]">
                    <Sparkles size={15} aria-hidden="true" />
                  </span>
                  <p className="mt-1.5 text-sm font-extrabold text-[#0C140F]">
                    Claude + Remotion
                  </p>
                  <p className="font-mono text-[11px] font-bold text-[#0B9E15]">
                    Simplí AI Academy
                  </p>
                </div>
                {comparisonRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex h-16 items-center gap-2 border-t border-[#0C140F]/10 text-xs font-bold text-[#0C140F]"
                  >
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#06170A]"
                      style={{ backgroundColor: "rgba(18,204,30,0.22)" }}
                    >
                      <Check
                        size={11}
                        strokeWidth={3}
                        className="text-[#0B8F14]"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{row.simpli}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 7. 3 PASSOS DE EVOLUÇÃO + PARA QUEM É (#passos / #para-quem)     */}
      {/* ================================================================ */}
      <section
        id="passos"
        className="ev-dark-grid px-4 py-16 sm:px-6 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              Em 29 minutos você configura.{" "}
              <span className="ev-green-gradient-text">
                Hoje mesmo já publica.
              </span>
            </h2>
            <p className="mt-3 text-base text-white/65 sm:text-lg">
              A jornada exata dos 3 módulos — da instalação até projetos
              completos de clientes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {onboardingSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#09120D]"
                >
                  <div className="ev-dot-grid relative flex h-32 items-center justify-center border-b border-white/10 bg-[#070E0A]">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#12CC1E]/35 bg-[#12CC1E]/10"
                      style={{ color: GREEN }}
                    >
                      <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                      {step.tag}
                    </span>
                  </div>

                  <div className="relative px-6 pb-7 pt-8">
                    <span
                      className="tabular absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-extrabold text-[#051408] shadow-[0_0_24px_rgba(18,204,30,0.55)]"
                      style={{ backgroundColor: GREEN }}
                    >
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 6 Perfis expansíveis (#para-quem) */}
          <div id="para-quem" className="mt-20 scroll-mt-10">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.5rem]">
                Para quem o curso foi{" "}
                <span className="ev-green-gradient-text">
                  construído na prática.
                </span>
              </h2>
              <p className="mt-3 text-sm text-white/60 sm:text-base">
                Clique em um perfil abaixo para ver como o método se encaixa no
                seu dia a dia.
              </p>
            </div>

            <AudienceAccordionStrip />
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 8. PAINEL CLARO — Biblioteca +70 Efeitos (+R$ 19,90) & Requisitos*/}
      {/* ================================================================ */}
      <section id="biblioteca" className="px-3 py-4 sm:px-6 md:px-10">
        <div className="ev-light-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-14 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:px-8 md:px-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12CC1E]/30 bg-[#12CC1E]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B8F14]">
              <Plus size={12} strokeWidth={3} aria-hidden="true" />
              Adicional opcional no checkout · +R$ 19,90
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-[#0C140F] sm:text-4xl md:text-[2.75rem]">
              Quer turbinar suas edições?
              <br />
              <span className="text-[#0B9E15]">
                +70 efeitos prontos em um App exclusivo.
              </span>
            </h2>
            <p className="mt-3 text-base text-[#0C140F]/70 sm:text-lg">
              Adicionando apenas{" "}
              <strong className="font-bold text-[#0C140F]">
                +R$ 19,90 na tela de checkout
              </strong>
              , você desbloqueia o acesso real ao App com{" "}
              <strong className="font-bold text-[#0C140F]">
                73 efeitos prontos em 10 categorias
              </strong>{" "}
              + a{" "}
              <strong className="font-bold text-[#0C140F]">
                Skill Curador de Efeitos
              </strong>{" "}
              para Claude, Codex e Gemini.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            {/* Print real do App (Desktop e Mobile) */}
            <EffectsAppPreview />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-[#0C140F]/10 bg-white p-6 shadow-[0_12px_30px_rgba(12,20,15,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0B9E15]">
                    Skill Curador de Efeitos
                  </span>
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-[#06170A]"
                    style={{ backgroundColor: GREEN }}
                  >
                    <Smartphone size={17} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#0C140F]">
                  A IA escolhe os efeitos certos para você
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0C140F]/65">
                  Não precisa escolher entre os 73 efeitos na mão: instale a
                  Skill Curador no seu agente (Claude, Codex ou Gemini) para ele
                  analisar seu vídeo ou roteiro e recomendar exatamente quais
                  efeitos aplicar e em qual momento — com prompt copiável em 1
                  clique.
                </p>
              </div>

              <div className="rounded-3xl border border-[#12CC1E]/35 bg-[#0C140F] p-6 text-white shadow-[0_16px_40px_rgba(12,20,15,0.16)]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12CC1E] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#051408]">
                  +R$ 19,90 NO CHECKOUT
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">
                  73 efeitos em 10 categorias por um clique
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Camada sobre o vídeo (11), Atrás da pessoa (10), Motor HDR
                  (10), Telas estilizadas (6), Dados e números (7), Produto e
                  interface (7), Papel e desenho (6), Mapas e fluxos (6),
                  Tipografia (4) e Movimentos de câmera (6). Basta marcar no
                  checkout dos R$ 47,00.
                </p>
              </div>
            </div>
          </div>

          {/* Barra transparente de requisitos reais (Aula 2 & Aula 8) */}
          <div className="mt-5 rounded-2xl border border-[#0C140F]/10 bg-white px-5 py-4 shadow-[0_8px_24px_rgba(12,20,15,0.04)] sm:px-6">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0C140F]/55">
              Transparência antes de comprar · O que você precisa (Aula 2)
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {courseRequirements.map((req) => {
                const Icon = req.icon;
                return (
                  <div key={req.label} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0C140F] text-[#12CC1E]">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#0C140F]">
                      {req.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 9. OFERTA PRINCIPAL — Painel Resumo + Card de Preço (#oferta)    */}
      {/* ================================================================ */}
      <section
        id="oferta"
        className="ev-dark-grid scroll-mt-8 px-4 py-16 sm:px-6 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12CC1E]/30 bg-[#12CC1E]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86efac]">
              <Sparkles size={12} style={{ color: GREEN }} aria-hidden="true" />
              Inscrição aberta · Acesso imediato
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              22 aulas práticas.{" "}
              <span className="ev-green-gradient-text">
                Menos de R$ 2,15 por aula.
              </span>
            </h2>
          </div>

          {/* Metade superior: Painel Resumo estilo Dashboard */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#09120D] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <span className="font-mono text-xs font-semibold text-white/80">
                Simplí AI Academy · painel de acesso
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#86efac]">
                <span className="h-2 w-2 rounded-full bg-[#12CC1E]" />
                22 aulas editadas e aprovadas
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
                  Conteúdo direto
                </p>
                <p className="tabular mt-1.5 text-2xl font-bold text-white">
                  22 Aulas · 2h31
                </p>
              </div>
              <div className="rounded-2xl border border-[#12CC1E]/55 bg-[#12CC1E]/10 p-4 text-center shadow-[0_0_24px_rgba(18,204,30,0.14)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#86efac]">
                  Pagamento único
                </p>
                <p
                  className="tabular mt-1.5 text-2xl font-extrabold"
                  style={{ color: GREEN }}
                >
                  R$ 47,00
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
                  Risco zero
                </p>
                <p className="tabular mt-1.5 text-2xl font-bold text-white">
                  7 Dias
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              {offerBreakdownBars.map((bar) => (
                <div
                  key={bar.item}
                  className={`relative overflow-hidden rounded-xl border px-4 py-3 ${
                    bar.isBump
                      ? "border-[#12CC1E]/35 bg-[#12CC1E]/[0.06]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 opacity-15"
                    style={{
                      width: `${bar.fill}%`,
                      backgroundColor: GREEN,
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {bar.item}
                      </p>
                      <p className="text-xs text-white/55">{bar.meta}</p>
                    </div>
                    <span
                      className={`tabular rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                        bar.isBump
                          ? "bg-[#12CC1E] text-[#051408]"
                          : "border border-[#12CC1E]/30 bg-[#12CC1E]/10 text-[#86efac]"
                      }`}
                    >
                      {bar.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metade inferior: Card de Preço Centralizado */}
          <div className="relative mt-6 overflow-hidden rounded-[2rem] border border-[#12CC1E]/40 bg-[#09130D] p-7 text-center shadow-[0_28px_90px_rgba(18,204,30,0.14)] sm:p-10 md:p-12">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-56"
              style={{
                background:
                  "radial-gradient(65% 85% at 50% 0%, rgba(18,204,30,0.22), transparent 72%)",
              }}
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center">
              <AcademyLogo size="card" />

              <p className="mt-4 max-w-md text-sm font-medium text-white/75">
                {courseOffer.subtitle}
              </p>

              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="text-2xl font-bold text-white/75">R$</span>
                <span className="ev-green-gradient-text tabular text-6xl font-extrabold tracking-tight sm:text-7xl">
                  {courseOffer.priceInteger}
                </span>
                <span className="ev-green-gradient-text tabular text-3xl font-extrabold">
                  {courseOffer.priceCents}
                </span>
              </div>

              <span
                className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#051408]"
                style={{ backgroundColor: "#D9F99D" }}
              >
                {courseOffer.badge}
              </span>

              <div className="mt-6 w-full max-w-xl rounded-2xl border border-[#12CC1E]/30 bg-white/[0.03] p-4 text-left sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#86efac]">
                    <Plus size={12} strokeWidth={3} />
                    {courseOffer.orderBump.badge}
                  </span>
                  <span
                    className="tabular rounded-full px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#051408]"
                    style={{ backgroundColor: GREEN }}
                  >
                    {courseOffer.orderBump.price}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-white sm:text-base">
                  {courseOffer.orderBump.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/65 sm:text-sm">
                  {courseOffer.orderBump.description}
                </p>
              </div>

              <div className="mt-7 w-full max-w-md">
                <CtaPill
                  href={checkoutUrl}
                  label={courseOffer.ctaLabel}
                  location="offer_card"
                  external
                  fullWidth
                />
              </div>

              <div className="mt-5">
                <TrustMicroBadges dark />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 10. PAINEL CLARO — Garantia de 7 Dias (#garantia)                */}
      {/* ================================================================ */}
      <section id="garantia" className="px-3 py-4 sm:px-6 md:px-10">
        <div className="ev-light-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-12 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:px-8 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="flex justify-center md:col-span-4">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#12CC1E]/25 bg-white shadow-[0_16px_44px_rgba(18,204,30,0.16)]">
                <div
                  className="absolute inset-2 rounded-full border-2 border-dashed border-[#12CC1E]/60"
                  aria-hidden="true"
                />
                <div className="text-center">
                  <span className="tabular block text-5xl font-extrabold leading-none text-[#0C140F]">
                    7
                  </span>
                  <span className="mt-1 block font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B9E15]">
                    DIAS
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center md:col-span-8 md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12CC1E]/25 bg-[#12CC1E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B8F14]">
                <ShieldCheck size={13} aria-hidden="true" />
                Garantia blindada
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0C140F] sm:text-4xl">
                O risco é todo nosso.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#0C140F]/70 sm:text-base">
                Entre no curso, configure seu ambiente nos 29 minutos do Módulo
                1 e edite seu primeiro Reels com o Claude. Se dentro de 7 dias
                você sentir que não valeu cada centavo, devolvemos 100% dos R$
                47,00 sem perguntas.
              </p>

              <div className="mx-auto mt-6 grid max-w-sm grid-cols-7 gap-1.5 sm:mx-0 sm:flex sm:max-w-none sm:gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => {
                  const highlighted = day <= 2;
                  return (
                    <div
                      key={day}
                      className={`tabular flex h-10 w-full items-center justify-center rounded-xl border font-mono text-sm font-extrabold sm:h-11 sm:w-11 ${
                        highlighted
                          ? "border-[#12CC1E] text-[#051408] shadow-[0_8px_18px_rgba(18,204,30,0.28)]"
                          : "border-[#0C140F]/12 bg-white text-[#0C140F]/65"
                      }`}
                      style={
                        highlighted
                          ? {
                              background:
                                "linear-gradient(135deg, #3AF048 0%, #12CC1E 100%)",
                            }
                          : undefined
                      }
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 11. PAINEL CLARO — Perguntas Frequentes (#perguntas)             */}
      {/* ================================================================ */}
      <section id="perguntas" className="px-3 py-4 sm:px-6 md:px-10">
        <div className="ev-light-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-14 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[2.5rem] sm:px-8 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12CC1E]/25 bg-[#12CC1E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B8F14]">
                <HelpCircle size={13} aria-hidden="true" />
                Perguntas
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0C140F] sm:text-4xl">
                Tire suas dúvidas{" "}
                <span className="text-[#0B9E15]">antes de entrar.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0C140F]/65">
                Respostas diretas sobre computador, plano do Claude, programação,
                as 22 aulas e o adicional de +R$ 19,90 no checkout.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {courseFaqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border bg-white transition-all ${
                      isOpen
                        ? "border-[#12CC1E] shadow-[0_14px_34px_rgba(18,204,30,0.12)]"
                        : "border-[#0C140F]/10 shadow-[0_6px_18px_rgba(12,20,15,0.04)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-sm font-bold text-[#0C140F] sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#12CC1E] text-[#051408]"
                            : "bg-[#12CC1E]/12 text-[#0B8F14]"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <X size={15} strokeWidth={2.5} />
                        ) : (
                          <Plus size={15} strokeWidth={2.5} />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-[#0C140F]/70 sm:px-6 sm:pb-6">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 12. FECHAMENTO — Dois Caminhos + CTA Final (#fechamento)         */}
      {/* ================================================================ */}
      <section
        id="fechamento"
        className="ev-dark-grid px-4 py-16 sm:px-6 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              Dois caminhos a partir de agora.{" "}
              <span className="ev-green-gradient-text">
                Qual você vai escolher?
              </span>
            </h2>
            <p className="mt-3 text-base text-white/65">
              22 aulas práticas gravadas ao vivo com projetos reais — por menos
              do que custa um único vídeo terceirizado.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Esquerda: Status quo */}
            <div className="flex flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#08100B] p-7 text-center sm:p-9">
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "3h num único reel",
                  "refazendo tudo do zero",
                  "palestra parada no HD",
                ].map((pill, i) => (
                  <span
                    key={pill}
                    className={`rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/45 ${
                      i === 1 ? "-rotate-2" : "rotate-1"
                    }`}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="my-7 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/40">
                <X size={20} strokeWidth={2.5} aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white/75">
                  Continuar editando no braço
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/45">
                  Perdendo horas limpando pausas na timeline, pagando caro por
                  cada corte avulso e deixando dezenas de vídeos bons guardados
                  sem publicar.
                </p>
              </div>
            </div>

            {/* Direita: Simplí AI Academy */}
            <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#12CC1E]/55 bg-[#0B1910] p-7 text-center shadow-[0_24px_70px_rgba(18,204,30,0.16)] sm:p-9">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 75% at 50% 0%, rgba(18,204,30,0.20), transparent 65%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-wrap justify-center gap-2">
                {[
                  "Reels em 5:34 ✓",
                  "Skill de marca ✓",
                  "16:9 + Avatar ✓",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#12CC1E]/35 bg-[#12CC1E]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#86efac]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div
                className="relative z-10 my-6 flex h-12 w-12 items-center justify-center rounded-full text-[#051408] shadow-[0_0_30px_rgba(18,204,30,0.65)]"
                style={{ backgroundColor: GREEN }}
              >
                <Check size={22} strokeWidth={3} aria-hidden="true" />
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white">
                  Dirigir vídeos com Claude + Remotion
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  22 aulas práticas para montar seu ambiente em 29 min e sair
                  editando Reels, vídeos 16:9 em Motion, avatares e cortes com
                  capas e copy.
                </p>

                <div
                  className="mx-auto mt-5 flex h-7 max-w-[200px] items-end justify-center gap-1"
                  aria-hidden="true"
                >
                  {[40, 85, 55, 100, 65, 90, 45, 80, 60, 95, 50, 75].map(
                    (h, i) => (
                      <span
                        key={i}
                        className="ev-wave-bar w-1.5 rounded-full bg-[#12CC1E]"
                        style={{
                          height: `${h}%`,
                          animationDelay: `${i * 90}ms`,
                        }}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center text-center">
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-2xl font-bold text-white/75">R$</span>
              <span className="ev-green-gradient-text tabular text-6xl font-extrabold tracking-tight sm:text-7xl">
                47
              </span>
              <span className="ev-green-gradient-text tabular text-3xl font-extrabold">
                ,00
              </span>
            </div>

            <span
              className="mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#051408]"
              style={{ backgroundColor: "#D9F99D" }}
            >
              +R$ 19,90 NO CHECKOUT PARA +70 EFEITOS PRONTOS E APP
            </span>

            <div className="mt-7 w-full max-w-md">
              <CtaPill
                href={checkoutUrl}
                label="Quero as 22 aulas por R$ 47,00"
                location="closing_cta"
                external
                fullWidth
              />
            </div>

            <div className="mt-5">
              <TrustMicroBadges dark />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 13. FOOTER — Watermark gigante + Rodapé Minimalista              */}
      {/* ================================================================ */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#070D09] px-4 pb-12 pt-14 text-center sm:px-6 md:px-10">
        <div
          className="pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <p className="text-[14vw] font-black uppercase leading-[0.86] tracking-tighter text-[#12CC1E]/[0.06] sm:text-[11vw] lg:text-[8.5rem]">
            SIMPLÍ
            <br />
            AI ACADEMY
          </p>
        </div>

        <div className="relative z-10 mx-auto -mt-4 flex max-w-4xl flex-col items-center gap-3 sm:-mt-8">
          <AcademyLogo size="footer" />
          <a
            href={COURSE_WHATSAPP_SUPORTE}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-white/65 transition-colors hover:text-white"
          >
            Ficou com alguma dúvida? Falar com o suporte no WhatsApp
          </a>
          <p className="text-[11px] text-white/40">
            © {new Date().getFullYear()} Simplí AI Academy. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
      </>
      )}
    </div>
  );
};

export default EdicaoVideoIA;
