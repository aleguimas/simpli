import { courseFaqs, courseInstructor } from "./edicaoVideoIA";

/**
 * Título, descrição e dados estruturados da página do curso.
 * Usado pela página (React) e pelo scripts/prerender-curso.js, para que o HTML
 * entregue pelo servidor e o montado no navegador digam a mesma coisa.
 */
export const PAGE_PATH = "/edicao-de-video-com-ia";
const SITE_URL = "https://www.simpli.ia.br";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const description =
  "Aprenda a editar Reels e vídeos longos conversando com a IA, em português e sem programar. 22 aulas práticas com Claude e Remotion por R$ 47.";

// O componente SEO acrescenta " | Simplí" ao título.
export const courseSeo = {
  title: "Curso de Edição de Vídeo com IA: 22 aulas práticas",
  description,
  keywords:
    "curso de edição de vídeo com IA, editar vídeo com IA, edição de vídeo com Claude, Claude Code Remotion, criar reels com IA",
  ogTitle: "Curso de Edição de Vídeo com IA | Simplí AI Academy",
  ogDescription: description,
  ogImage: `${SITE_URL}/edicao-video/compartilhar-curso.jpg`,
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${PAGE_URL}#course`,
  name: "Curso de Edição de Vídeo com IA (Claude Code + Remotion)",
  description,
  url: PAGE_URL,
  image: courseSeo.ogImage,
  inLanguage: "pt-BR",
  provider: {
    "@type": "EducationalOrganization",
    name: "Simplí AI Academy",
    url: `${SITE_URL}/ai-academy`,
    logo: `${SITE_URL}/ai-academy-logo-branca.png`,
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Online",
    courseWorkload: "PT2H31M",
    instructor: { "@type": "Person", name: courseInstructor.name },
  },
  offers: {
    "@type": "Offer",
    category: "Paid",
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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "AI Academy", item: `${SITE_URL}/ai-academy` },
    { "@type": "ListItem", position: 3, name: "Curso de Edição de Vídeo com IA", item: PAGE_URL },
  ],
};

export const courseStructuredData = [courseSchema, faqSchema, breadcrumbSchema];
