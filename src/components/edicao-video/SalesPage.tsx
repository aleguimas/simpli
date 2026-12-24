import { useEffect, useRef, useState, type RefObject } from "react";
import {
  ArrowRight,
  Copy,
  Ticket,
  Bot,
  Check,
  ChevronDown,
  Plus,
  Laptop,
  MessageCircle,
  ShieldCheck,
  X,
  Gift,
} from "lucide-react";
import {
  COURSE_WHATSAPP_LINK_NO_COMPUTADOR,
  courseFaqs,
  courseCoupon,
  courseInstructor,
  coursePrice,
  isCouponActive,
} from "@/data/edicaoVideoIA";
import { trackCheckoutClick } from "./checkout";
import DemoVideo from "./DemoVideo";
import PresentationVideo from "./PresentationVideo";
import EffectsAppPreview from "./EffectsAppPreview";

/*
 * Página única para celular e computador. Quem chega vem de anúncio e não é
 * técnico: nada de nome de programa fora das dúvidas.
 */

const cuts = [1, 2, 3, 4, 5, 6];

const steps = [
  {
    title: "Você grava",
    text: "Do jeito que sair do celular, com erro e tudo.",
  },
  {
    title: "Você pede",
    text: "“Corta os erros, põe um título e coloca a minha marca.”",
  },
  {
    title: "A IA edita",
    text: "Quer mudar algo? É só pedir de novo, como numa conversa.",
  },
];

const learn = [
  "Deixar tudo pronto no computador, com passo a passo de 29 minutos",
  "Editar Reels com título, destaques e a cara da sua marca",
  "Transformar uma palestra, aula ou live em vários cortes",
  "Criar capa e texto do post junto com o vídeo",
  "Criar o seu avatar, clonar a sua voz e dar vida a ele com o HeyGen",
];

const avatarSteps = [
  {
    title: "Uma foto sua vira o avatar",
    text: "Para começar, ele fala com uma voz grátis.",
  },
  {
    title: "O HeyGen dá vida a ele",
    text: "Boca, olhar e gestos se mexem junto com a fala.",
  },
  {
    title: "Você clona a sua voz",
    text: "E o avatar passa a falar com a sua voz, sem você gravar.",
  },
];

const included = [
  "22 aulas curtas (2h31 no total)",
  `${coursePrice.access} de acesso, sem mensalidade do curso`,
  "7 dias para pedir o dinheiro de volta",
];

const BuyButton = ({
  href,
  location,
  innerRef,
  price = coursePrice.cashShort,
}: {
  href: string;
  location: string;
  innerRef?: RefObject<HTMLAnchorElement>;
  price?: string;
}) => (
  // Abre na mesma aba: navegadores internos (TikTok, Instagram) podem
  // bloquear a abertura de uma nova.
  <a
    ref={innerRef}
    href={href}
    onClick={() => trackCheckoutClick(location)}
    className="ev-cta-pill w-full md:w-auto"
  >
    <span className="ev-cta-arrow" aria-hidden="true">
      <ArrowRight size={18} strokeWidth={2.5} />
    </span>
    <span className="whitespace-nowrap">Quero o curso por {price}</span>
  </a>
);

// Aviso do cupom: a pessoa copia o código e cola no campo "Possui um cupom?"
// do checkout. O preço da página continua o normal.
const CouponTicket = () => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard
      ?.writeText(courseCoupon.code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => undefined);
  };
  return (
    <div className="mx-auto mt-4 flex max-w-sm items-center gap-3 rounded-2xl border-2 border-dashed border-[#24E832]/70 bg-[#12CC1E]/10 px-4 py-3 text-left">
      <Ticket size={26} className="shrink-0 text-[#24E832]" aria-hidden="true" />
      <p className="flex-1 text-sm leading-snug text-white/85">
        Use o cupom{" "}
        <strong className="font-mono text-base tracking-wider text-white">{courseCoupon.code}</strong>{" "}
        no pagamento e ganhe <strong className="text-white">{courseCoupon.percent}% de desconto</strong>.
        Até {courseCoupon.untilLabel}.
      </p>
      <button
        type="button"
        onClick={copy}
        className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#12CC1E] px-3.5 text-xs font-bold uppercase tracking-wide text-[#051408]"
      >
        <Copy size={14} strokeWidth={2.5} aria-hidden="true" />
        {copied ? "Copiado" : "Copiar"}
      </button>
    </div>
  );
};

// Aviso que aparece uma vez por pessoa (depois de 20 s ou da metade da página)
// para lembrar do cupom. Não pede dado nenhum: só mostra o código e o botão.
const POPUP_KEY = "ev_cupom_popup_visto";

const CouponPopup = ({ checkoutUrl }: { checkoutUrl: string }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(POPUP_KEY)) return;
    } catch {
      /* navegador sem localStorage: segue mostrando uma vez nesta visita */
    }
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
      try {
        localStorage.setItem(POPUP_KEY, "1");
      } catch {
        /* ignora */
      }
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: "cupom_popup_exibido",
      });
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) show();
    };
    const timer = window.setTimeout(show, 20000);
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 md:items-center"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cupom-popup-titulo"
        className="relative w-full max-w-md rounded-3xl border border-[#24E832]/40 bg-[#0C140F] px-5 pb-6 pt-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fechar"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-white/60 hover:text-white"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#12CC1E]/15">
          <Gift size={30} className="text-[#24E832]" aria-hidden="true" />
        </span>
        <h2
          id="cupom-popup-titulo"
          className="mt-3 text-balance text-2xl font-bold leading-tight text-white"
        >
          Um presente de fim de ano para você
        </h2>
        <p className="mt-2 text-balance text-sm leading-snug text-white/75">
          Para você começar o ano editando seus vídeos com a IA.
        </p>
        <CouponTicket />
        <div className="mt-5">
          <BuyButton href={checkoutUrl} location="cupom_popup" />
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-3 min-h-[44px] text-sm text-white/60 underline underline-offset-4"
        >
          Depois eu vejo
        </button>
      </div>
    </div>
  );
};

const SalesPage = ({ checkoutUrl }: { checkoutUrl: string }) => {
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const offerCtaRef = useRef<HTMLAnchorElement>(null);
  const [showBar, setShowBar] = useState(false);
  // O HTML é gerado no build com o cupom valendo; no navegador confere a data
  // e volta ao preço normal depois do prazo.
  const [coupon, setCoupon] = useState(true);
  useEffect(() => setCoupon(isCouponActive()), []);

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
        {coupon && (
          <div className="bg-[#12CC1E] px-4 py-2 text-center text-sm font-semibold leading-snug text-[#051408] md:text-base">
            Presente de fim de ano: cupom{" "}
            <strong className="font-extrabold">{courseCoupon.code}</strong> dá{" "}
            {courseCoupon.percent}% de desconto até {courseCoupon.untilLabel}
          </div>
        )}

        <section id="topo" className="ev-dark-grid px-5 pb-10 pt-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h1 className="text-balance text-[1.9rem] font-bold leading-[1.1] tracking-tight text-white md:text-5xl">
                Edite seus vídeos{" "}
                <span className="ev-green-gradient-text">
                  só conversando com a IA
                </span>
              </h1>
              <p className="mx-auto mt-3 max-w-md text-balance text-base leading-snug text-white/80 md:mt-5 md:max-w-xl md:text-xl">
                Sem CapCut e sem programar. Você pede em português e ela monta o
                vídeo, até com um avatar seu falando com a sua voz.
              </p>
            </div>

            {/* Vídeo curto, mudo e em loop: gravação bruta → pedido à IA → vídeo editado.
                Feito no Remotion (composição Site-HeroAntesDepois). */}
            <div className="mx-auto mt-5 max-w-[440px] md:mt-8">
              <video
                src="/edicao-video/hero-antes-depois.mp4"
                poster="/edicao-video/hero-antes-depois.jpg"
                width={720}
                height={720}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Eu gravei assim, pedi para a IA, e a IA entregou o vídeo editado"
                className="aspect-square h-auto w-full rounded-2xl border border-white/10"
              />
            </div>

            <div className="mt-5 text-center md:mt-8">
              <BuyButton innerRef={heroCtaRef} href={checkoutUrl} location="hero_cta" />
              <p className="mt-3 text-sm text-white/80 md:text-base">
                De <s className="text-white/60">{coursePrice.anchor}</s> por{" "}
                <strong className="text-white">{coursePrice.cashShort} à vista</strong>{" "}
                ou {coursePrice.installments}
              </p>
              {coupon && <CouponTicket />}
              <p className="mt-1 text-sm text-white/80 md:text-base">
                Não gostou em 7 dias? Devolvemos o dinheiro.
              </p>
            </div>
          </div>
        </section>

        <section className="ev-light-panel px-5 py-10 md:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-balance text-2xl font-bold leading-tight text-[#0C140F] md:text-4xl">
              Veja como funciona, em 3 minutos
            </h2>
            <div className="mt-5 md:max-w-3xl">
              <PresentationVideo />
            </div>

            <h3 className="mt-10 text-balance text-xl font-bold leading-tight text-[#0C140F] md:text-2xl">
              Uma palestra virou 11 vídeos em 45 minutos
            </h3>
            <p className="mt-2 text-base text-[#0C140F]/75">
              Com capa e texto do post. O tempo foi cronometrado na aula.
            </p>
            <div className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:px-0">
              {cuts.map((n) => (
                <img
                  key={n}
                  src={`/edicao-video/corte-${n}.jpg`}
                  alt={`Capa de um dos cortes da palestra, exemplo ${n}`}
                  width={292}
                  height={520}
                  loading="lazy"
                  className="h-auto w-32 shrink-0 snap-start rounded-xl md:w-full"
                />
              ))}
            </div>

            <div className="mt-12 md:grid md:grid-cols-[1fr_320px] md:items-center md:gap-16">
              <div>
                <h3 className="text-balance text-xl font-bold leading-tight text-[#0C140F] md:text-3xl">
                  Nem precisa gravar: esse é o avatar do Guimas
                </h3>
                <p className="mt-2 text-base text-[#0C140F]/75">
                  Com a voz dele, clonada. Tudo pedido à IA, em português.
                </p>
                <ol className="mt-5 space-y-4">
                  {avatarSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#12CC1E] text-sm font-bold text-[#051408]">
                        {i + 1}
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-[#0C140F]">{step.title}</h4>
                        <p className="mt-0.5 text-base leading-relaxed text-[#0C140F]/75">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm text-[#0C140F]/70">
                  O HeyGen é pago à parte, só pelo que usar: na aula, 20 segundos
                  de vídeo custaram US$ 0,82.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <DemoVideo src="/edicao-video/avatar.mp4" poster="/edicao-video/avatar.jpg" />
              </div>
            </div>
          </div>
        </section>

        <section id="fluxo" className="ev-dark-grid px-5 py-10 md:py-16">
          <div className="mx-auto max-w-5xl md:grid md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
                Funciona como uma conversa
              </h2>
              <ol className="mt-5 space-y-5">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#12CC1E] text-sm font-bold text-[#051408]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-base leading-relaxed text-white/80">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-8 md:mt-0">
              <p className="mb-3 text-center text-base text-white/80 md:text-left">
                Um vídeo editado assim, do começo ao fim:
              </p>
              <DemoVideo />
            </div>
          </div>
        </section>

        <section id="conteudo" className="ev-light-panel px-5 py-10 md:py-16">
          <div className="mx-auto max-w-5xl md:grid md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-2xl font-bold leading-tight text-[#0C140F] md:text-4xl">
                O que você vai saber fazer
              </h2>
              <ul className="mt-5 space-y-4 text-base text-[#0C140F]">
                {learn.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-[#0B8F14]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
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
                  Sócio da Simplí. Edita vídeos reais de clientes na sua frente.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#0C140F]/15 bg-white p-5 md:mt-0 md:self-start md:p-7">
              <h2 className="text-xl font-bold text-[#0C140F]">
                Do que você precisa
              </h2>
              <ul className="mt-4 space-y-4 text-base text-[#0C140F]">
                <li className="flex gap-3">
                  <Laptop size={20} className="mt-0.5 shrink-0 text-[#0B8F14]" aria-hidden="true" />
                  <span>
                    <strong>Um computador comum.</strong> Não precisa ser
                    potente: 4 GB de memória já bastam.
                  </span>
                </li>
                <li className="flex gap-3">
                  <Bot size={20} className="mt-0.5 shrink-0 text-[#0B8F14]" aria-hidden="true" />
                  <span>
                    <strong>Uma assinatura do Claude</strong>, a IA que edita os
                    vídeos: US$ 20 por mês, paga direto a eles.
                  </span>
                </li>
              </ul>
              <p className="mt-6 border-t border-[#0C140F]/10 pt-5 text-sm text-[#0C140F]/75">
                Está no celular agora? Receba o link no WhatsApp e abra no
                computador quando quiser.
              </p>
              <a
                href={COURSE_WHATSAPP_LINK_NO_COMPUTADOR}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0C140F]/25 px-4 text-sm font-semibold text-[#0C140F]"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
                Receber o link no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* O id "oferta" é usado no GTM pela tag "GA4 - ver_oferta". */}
        <section id="oferta" className="ev-dark-grid px-5 py-10 md:py-16">
          <div className="mx-auto max-w-xl md:text-center">
            <h2 className="text-balance text-2xl font-bold leading-tight text-white md:text-4xl">
              Comece hoje por menos que um único vídeo de editor
            </h2>
            <p className="mt-4 text-base text-white/75">
              De <s>{coursePrice.anchor}</s> por
            </p>
            <p className="tabular text-6xl font-extrabold text-[#24E832]">
              {coursePrice.cashShort}
              <span className="ml-2 text-lg font-bold text-white/80">à vista</span>
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              ou {coursePrice.installments} no cartão
            </p>
            {coupon && <CouponTicket />}
            <ul className="mt-5 space-y-3 text-base text-white/90 md:inline-block md:text-left">
              {included.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-[#12CC1E]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BuyButton innerRef={offerCtaRef} href={checkoutUrl} location="offer_card" />
            </div>
            <p className="mt-4 flex gap-3 text-sm leading-relaxed text-white/80 md:justify-center">
              <ShieldCheck size={20} className="shrink-0 text-[#12CC1E]" aria-hidden="true" />
              No Pix, o acesso é liberado na hora.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-5xl border-t border-white/10 pt-12 md:mt-20 md:pt-16">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#12CC1E]/40 bg-[#12CC1E]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#24E832]">
                <Plus size={12} strokeWidth={3} aria-hidden="true" />
                Opcional no checkout ·{" "}
                <s className="font-semibold text-white/55">R$ 29,90</s> R$ 19,90
              </span>
              <h2 className="mt-4 text-balance text-2xl font-bold leading-tight text-white md:text-4xl">
                Quer turbinar suas edições?{" "}
                <span className="block ev-green-gradient-text">
                  +70 efeitos prontos em um app exclusivo
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-white/75 md:text-lg">
                Separada, a <strong className="text-white">Biblioteca de Efeitos</strong>{" "}
                custa R$ 29,90. Junto com o curso, sai por{" "}
                <strong className="text-white">R$ 19,90</strong>: é só marcar na hora
                de pagar. São 73 efeitos prontos em 10 categorias, e a IA escolhe
                qual usar em cada parte do seu vídeo.
              </p>
            </div>
            <div className="mt-8">
              <EffectsAppPreview />
            </div>
          </div>
        </section>

        <section id="perguntas" className="ev-light-panel px-5 py-10 md:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold leading-tight text-[#0C140F] md:text-4xl">
              Dúvidas
            </h2>
            <div className="mt-4 divide-y divide-[#0C140F]/15">
              {courseFaqs.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-base font-semibold text-[#0C140F] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown
                      size={20}
                      className="shrink-0 text-[#0B8F14] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-4 text-base leading-relaxed text-[#0C140F]/75">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#070D09] px-5 pb-28 pt-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Simplí AI Academy
      </footer>

      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070D09] px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 text-center">
          <BuyButton href={checkoutUrl} location="sticky_mobile" />
        </div>
      )}

      {coupon && <CouponPopup checkoutUrl={checkoutUrl} />}
    </>
  );
};

export default SalesPage;
