/**
 * Dados da página de vendas do curso Edição de Vídeos com IA.
 * Rota: /edicao-de-video-com-ia
 */

export const COURSE_YOUTUBE_ID = "Gj54PuWxGe8";

/** Checkout da Ticto (oferta O593590E7), com biblioteca de efeitos opcional por + R$ 19,90. */
export const CHECKOUT_URL = "https://payment.ticto.app/O593590E7";

export const COURSE_WHATSAPP_LINK_NO_COMPUTADOR =
  "https://api.whatsapp.com/send?phone=5581975062426&text=" +
  encodeURIComponent(
    "Oi! Quero receber o link do curso Edição de Vídeos com IA para abrir no computador.",
  );

/**
 * Preço do curso, igual ao checkout da Ticto (oferta O593590E7):
 * ancoragem R$ 97,90, R$ 47,00 à vista (Pix ou cartão) ou até 4x de R$ 11,75
 * sem juros no cartão (total R$ 47,00).
 * Se mudar na Ticto, mude aqui.
 */
export const coursePrice = {
  anchor: "R$ 97,90",
  cashShort: "R$ 47",
  installments: "4x de R$ 11,75 sem juros",
  /** Tempo de acesso na área de membros da Ticto (oferta O593590E7). */
  access: "6 meses",
};

/**
 * Cupom de fim de ano criado na Ticto. O preço da página continua o normal;
 * a página só avisa do cupom, que a pessoa digita no pagamento.
 * Depois do prazo o aviso some sozinho.
 */
export const courseCoupon = {
  code: "CLAUDE",
  percent: 20,
  untilLabel: "03/01",
  /** Último instante do cupom, horário de Brasília. */
  until: "2027-01-03T23:59:59-03:00",
};

export const isCouponActive = (now: Date = new Date()) =>
  now.getTime() <= new Date(courseCoupon.until).getTime();

// Usadas também nos dados estruturados da página (edicaoVideoIASeo.ts).
export const courseFaqs = [
  {
    q: "Nunca editei vídeo. Consigo fazer?",
    a: "Sim. Você não precisa saber editar nem programar: escreve o que quer em português e a IA faz. As primeiras aulas mostram como deixar tudo pronto, passo a passo, em 29 minutos.",
  },
  {
    q: "Dá para editar pelo celular?",
    a: "Você grava e compra pelo celular, mas a edição é feita no computador. Não precisa ser potente: com 4 GB de memória já dá para começar.",
  },
  {
    q: "Vou gastar com mais alguma coisa?",
    a: "Você precisa de uma assinatura de IA: o Claude, de US$ 20 por mês, ou o GPT, com a ferramenta Codex. O curso ensina a gastar pouco do plano. Os outros programas são gratuitos. O avatar com a sua voz é opcional: o HeyGen cobra por uso, cerca de US$ 0,82 a cada 20 segundos de vídeo.",
  },
  {
    q: "Quais programas vou usar?",
    a: "O Claude Code, que é a IA que edita, e três programas gratuitos: VS Code, GitHub e Remotion. Os nomes parecem técnicos, mas você só segue o passo a passo das aulas.",
  },
  {
    q: "Como pago e quando recebo o acesso?",
    a: "São R$ 47 à vista no Pix ou no cartão, ou em até 4x de R$ 11,75 sem juros no cartão. No Pix, o acesso é liberado na hora e vale por 6 meses. Se o cartão for recusado, é só pagar pelo Pix.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 7 dias para pedir o dinheiro de volta, e devolvemos 100% do valor.",
  },
];

export const courseInstructor = {
  name: "Alexandre Guimarães (Guimas)",
  image: "/guimas.webp",
};
