import { useEffect, useRef, useState, type RefObject } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Cpu,
  Laptop,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  COURSE_YOUTUBE_URL_OR_ID,
  courseFaqs,
  courseInstructor,
  courseModuleChapters,
  coursePrice,
  extractYouTubeId,
} from "@/data/edicaoVideoIA";
import { trackCheckoutClick } from "./checkout";

const WHATSAPP_LINK_NO_COMPUTADOR =
  "https://api.whatsapp.com/send?phone=5581975062426&text=" +
  encodeURIComponent(
    "Oi! Quero receber o link do curso Edição de Vídeos com IA para abrir no computador.",
  );

const results = [
  { piece: "1 Reels editado", time: "5min34" },
  { piece: "8 cortes com capa e texto do post", time: "17min41" },
  { piece: "12 vídeos viram 1 resumo", time: "22min12" },
  { piece: "Palestra vira 11 cortes", time: "45min03" },
];

const steps = [
  {
    title: "Coloque seus vídeos na pasta",
    text: "Pode ser do jeito que saiu do celular.",
  },
  {
    title: "Peça em português",
    text: "“Corta os erros, destaca as frases fortes e coloca a minha marca.”",
  },
  {
    title: "Veja a prévia e aprove",
    text: "Quer mudar algo? É só pedir. O vídeo sai pronto para postar.",
  },
];

const moduleTitles = [
  "Deixe tudo pronto, do zero",
  "Edite Reels na prática",
  "Vídeos longos, avatar e cortes",
];

const included = [
  "22 aulas práticas (2h31), com projetos reais",
  "Passo a passo da instalação, sem programar",
  "Reels, vídeos longos, avatar e voz clonada",
  "Acesso imediato por 6 meses, sem mensalidade",
];

const BuyButton = ({
  href,
  location,
  label,
  innerRef,
}: {
  href: string;
  location: string;
  label: string;
  innerRef?: RefObject<HTMLAnchorElement>;
}) => (
  // Abre na mesma aba: navegadores internos (TikTok, Instagram) podem
  // bloquear a abertura de uma nova.
  <a
    ref={innerRef}
    href={href}
    onClick={() => trackCheckoutClick(location)}
    className="ev-cta-pill w-full"
  >
    <span className="ev-cta-arrow" aria-hidden="true">
      <ArrowRight size={18} strokeWidth={2.5} />
    </span>
    <span className="whitespace-nowrap">{label}</span>
  </a>
);

const MobileSalesPage = ({ checkoutUrl }: { checkoutUrl: string }) => {
  const videoId = extractYouTubeId(COURSE_YOUTUBE_URL_OR_ID);
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const offerCtaRef = useRef<HTMLAnchorElement>(null);
  const [showBar, setShowBar] = useState(false);

  // A barra fixa só aparece quando nenhum dos botões principais está na tela.
  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShowBar(![...visible.values()].some(Boolean));
    });
    [heroCtaRef.current, offerCtaRef.current].forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main>
        <section id="topo" className="ev-dark-grid px-5 pb-10 pt-5 text-center">
          <p className="text-xs font-semibold text-white/60">
            Curso de edição de vídeo com IA · Simplí AI Academy
          </p>
          <h1 className="mt-3 text-balance text-[1.9rem] font-bold leading-[1.1] tracking-tight text-white">
            Edite seus Reels{" "}
            <span className="ev-green-gradient-text">
              conversando com a IA
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-balance text-base leading-snug text-white/80">
            Você pede em português, ela corta, anima e monta o vídeo. Sem saber
            editar nem programar.
          </p>

          {videoId && (
            <div className="mt-5 aspect-video w-full overflow-hidden rounded-2xl border border-[#12CC1E]/30 bg-[#060B08]">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1`}
                title="Apresentação do curso Edição de Vídeos com IA"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}

          <div className="mt-5">
            <BuyButton
              innerRef={heroCtaRef}
              href={checkoutUrl}
              location="hero_cta"
              label="Quero o curso por R$ 47"
            />
          </div>
          <p className="mt-3 text-sm text-white/80">
            De <s className="text-white/50">{coursePrice.anchor}</s> por{" "}
            <strong className="text-white">{coursePrice.cashShort} à vista</strong>{" "}
            ou {coursePrice.installments}
          </p>
          <p className="mt-1 text-sm text-white/70">7 dias de garantia</p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/70">
            <Laptop size={16} className="shrink-0 text-[#12CC1E]" aria-hidden="true" />
            Compre pelo celular, edite no computador
          </p>
        </section>

        <section className="ev-light-panel px-5 py-10">
          <h2 className="text-2xl font-bold leading-tight text-[#0C140F]">
            Quanto tempo a IA leva
          </h2>
          <p className="mt-2 text-sm text-[#0C140F]/70">
            Tempos reais, cronometrados nas aulas.
          </p>
          <dl className="mt-5 divide-y divide-[#0C140F]/10">
            {results.map((row) => (
              <div
                key={row.piece}
                className="flex items-center justify-between gap-4 py-3"
              >
                <dt className="text-base text-[#0C140F]">{row.piece}</dt>
                <dd className="tabular shrink-0 text-xl font-bold text-[#0B8F14]">
                  {row.time}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="fluxo" className="ev-dark-grid px-5 py-10">
          <h2 className="text-2xl font-bold leading-tight text-white">
            Como funciona
          </h2>
          <ol className="mt-5 space-y-5">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#12CC1E] text-sm font-bold text-[#051408]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="conteudo" className="ev-light-panel px-5 py-10">
          <h2 className="text-2xl font-bold leading-tight text-[#0C140F]">
            O que você aprende
          </h2>
          <p className="mt-2 text-sm text-[#0C140F]/70">
            22 aulas curtas. Toque para ver cada uma.
          </p>
          <div className="mt-5 space-y-3">
            {courseModuleChapters.map((chapter, i) => (
              <details
                key={chapter.number}
                className="group rounded-2xl border border-[#0C140F]/10 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-base font-bold text-[#0C140F]">
                      {moduleTitles[i] ?? chapter.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-[#0C140F]/65">
                      {chapter.durationSummary}
                    </span>
                  </span>
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-[#0B8F14] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ul className="divide-y divide-[#0C140F]/10 border-t border-[#0C140F]/10 px-4">
                  {chapter.lessons.map((lesson) => (
                    <li
                      key={lesson.number}
                      className="flex justify-between gap-3 py-2.5 text-sm text-[#0C140F]"
                    >
                      <span>{lesson.title}</span>
                      <span className="tabular shrink-0 text-[#0C140F]/60">
                        {lesson.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <img
              src={courseInstructor.image}
              alt={courseInstructor.name}
              className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              loading="lazy"
            />
            <p className="text-sm leading-relaxed text-[#0C140F]/75">
              <strong className="block text-base text-[#0C140F]">
                Quem ensina: Guimas
              </strong>
              Sócio da Simplí. Edita projetos reais de clientes na sua frente.
            </p>
          </div>
        </section>

        <section className="ev-dark-grid px-5 py-10">
          <h2 className="text-2xl font-bold leading-tight text-white">
            O que você precisa ter
          </h2>
          <ul className="mt-5 space-y-4 text-base text-white/85">
            <li className="flex gap-3">
              <Laptop size={20} className="mt-0.5 shrink-0 text-[#12CC1E]" aria-hidden="true" />
              Um computador comum, com 4 GB de memória ou mais
            </li>
            <li className="flex gap-3">
              <Cpu size={20} className="mt-0.5 shrink-0 text-[#12CC1E]" aria-hidden="true" />
              Um plano de IA: Claude (US$ 20/mês) ou GPT, pago à parte
            </li>
          </ul>
          <a
            href={WHATSAPP_LINK_NO_COMPUTADOR}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Receber o link no WhatsApp
          </a>
        </section>

        {/* O id "oferta" é usado no GTM pela tag "GA4 - ver_oferta". */}
        <section id="oferta" className="ev-light-panel px-5 py-10">
          <h2 className="text-balance text-2xl font-bold leading-tight text-[#0C140F]">
            Curso Edição de Vídeos com IA
          </h2>
          <p className="mt-3 text-base text-[#0C140F]/60">
            De <s>{coursePrice.anchor}</s> por
          </p>
          <p className="tabular text-5xl font-extrabold text-[#0B8F14]">
            {coursePrice.cashShort}
            <span className="ml-2 text-lg font-bold text-[#0C140F]/70">à vista</span>
          </p>
          <p className="mt-1 text-base font-semibold text-[#0C140F]">
            ou {coursePrice.installments} no cartão
          </p>
          <p className="mt-1 text-xs text-[#0C140F]/55">
            À vista no Pix ou no cartão. Parcelado com juros: total de{" "}
            {coursePrice.installmentsTotal}.
          </p>
          <ul className="mt-5 space-y-3 text-base text-[#0C140F]">
            {included.map((item) => (
              <li key={item} className="flex gap-3">
                <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-[#0B8F14]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <BuyButton
              innerRef={offerCtaRef}
              href={checkoutUrl}
              location="offer_card"
              label="Quero o curso por R$ 47"
            />
          </div>
          <p className="mt-4 flex gap-3 text-sm leading-relaxed text-[#0C140F]/75">
            <ShieldCheck size={20} className="shrink-0 text-[#0B8F14]" aria-hidden="true" />
            Não gostou em 7 dias? Devolvemos 100% do valor.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#0C140F]/75">
            O Pix libera o acesso na hora. Se o cartão for recusado, é só pagar
            pelo Pix.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#0C140F]/75">
            Opcional no checkout: biblioteca com mais de 70 efeitos prontos por
            + R$ 19,90.
          </p>
        </section>

        <section id="perguntas" className="ev-dark-grid px-5 py-10">
          <h2 className="text-2xl font-bold leading-tight text-white">
            Dúvidas
          </h2>
          <div className="mt-4 divide-y divide-white/15">
            {courseFaqs.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-[#12CC1E] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-white/75">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#070D09] px-5 pb-28 pt-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Simplí AI Academy
      </footer>

      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070D09] px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3">
          <BuyButton
            href={checkoutUrl}
            location="sticky_mobile"
            label="Quero o curso por R$ 47"
          />
        </div>
      )}
    </>
  );
};

export default MobileSalesPage;
