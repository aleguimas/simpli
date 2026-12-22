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
 * ancoragem R$ 97,90, R$ 47,00 à vista (Pix ou cartão) ou 9x de R$ 6,17
 * no cartão com juros pagos pelo cliente (total R$ 55,53).
 * Se mudar na Ticto, mude aqui.
 */
export const coursePrice = {
  anchor: "R$ 97,90",
  cashShort: "R$ 47",
  installments: "9x de R$ 6,17",
  installmentsTotal: "R$ 55,53",
  /** Tempo de acesso na área de membros da Ticto (oferta O593590E7). */
  access: "6 meses",
};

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
    a: "São R$ 47 à vista no Pix ou no cartão, ou até 9x de R$ 6,17 no cartão (total de R$ 55,53, com juros). No Pix, o acesso é liberado na hora e vale por 6 meses. Se o cartão for recusado, é só pagar pelo Pix.",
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
