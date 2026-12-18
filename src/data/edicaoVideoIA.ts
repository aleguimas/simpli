import {
  Clapperboard,
  Cpu,
  Film,
  FolderGit2,
  Layers,
  Laptop,
  Mic,
  MonitorPlay,
  Rocket,
  Scissors,
  Sparkles,
  Terminal,
  TrendingUp,
  UserCheck,
  Users,
  Video,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Dados e configuração da página de vendas:
 * Edição de Vídeos com IA (Claude Code + Remotion) — Simplí AI Academy
 * Rota: /edicao-de-video-com-ia
 *
 * Fonte de verdade: grade real de 22 aulas editadas e aprovadas (~2h31).
 */

export const COURSE_YOUTUBE_URL_OR_ID = "https://youtu.be/Gj54PuWxGe8";

/**
 * Link do checkout (R$ 47,00 com order bump opcional de +R$ 19,90 para a biblioteca de +70 efeitos e app).
 * Enquanto estiver vazio, os botões levam para o WhatsApp comercial da Simplí AI Academy.
 */
export const CHECKOUT_URL = "https://payment.ticto.app/O593590E7";

export const COURSE_WHATSAPP_SUPORTE =
  "https://api.whatsapp.com/send?phone=5581975062426&text=Oi!%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20curso%20Edi%C3%A7%C3%A3o%20de%20V%C3%ADdeos%20com%20IA.";

export const getCheckoutUrl = () =>
  CHECKOUT_URL ||
  "https://api.whatsapp.com/send?phone=5581975062426&text=Quero%20garantir%20o%20curso%20Edi%C3%A7%C3%A3o%20de%20V%C3%ADdeos%20com%20IA%20(R%24%2047%2C00).";

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace(/^\//, "").split("/")[0];
      return id && id.length === 11 ? id : null;
    }
    const vParam = url.searchParams.get("v");
    if (vParam && vParam.length === 11) return vParam;

    const embedMatch = url.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
  } catch {
    return null;
  }

  return null;
}

/** Chips orbitais com tempos e custos REAIS cronometrados nas aulas */
export const heroOrbitalChips = {
  left: [
    { icon: Scissors, label: "1º Reels", meta: "5m 34s" },
    { icon: Sparkles, label: "8 Cortes IA", meta: "17m 41s" },
    { icon: Film, label: "12 Brutos", meta: "22m 12s" },
  ],
  right: [
    { icon: MonitorPlay, label: "Produto Motion", meta: "25m 09s" },
    { icon: Mic, label: "Avatar + Voz", meta: "US$ 0,82" },
    { icon: Clapperboard, label: "11 Cortes", meta: "45m 03s" },
  ],
};

/** Itens das faixas diagonais cruzadas */
export const marqueeTopItems = [
  "22 AULAS PRÁTICAS · 2H31",
  "CLAUDE CODE + REMOTION",
  "VIBE CODING PARA VÍDEO",
  "REELS 9:16 EM 5M34",
  "VÍDEO 16:9 EM MOTION",
  "AVATAR HEYGEN + VOZ CLONADA",
];

export const marqueeBottomItems = [
  { text: "SEM SABER PROGRAMAR", tag: "VIBE CODING" },
  { text: "CRONÔMETRO REAL EM TELA", tag: "AO VIVO" },
  { text: "SKILL DE IDENTIDADE DA MARCA", tag: "REPLICÁVEL" },
  { text: "+70 EFEITOS PRONTOS NO CHECKOUT", tag: "+R$ 19,90" },
  { text: "DE R$ 97,90 POR", tag: "R$ 47,00" },
];

/** Fluxo interativo real de Vibe Coding para Vídeo (Aula 3 + Módulo 2) */
export type WorkflowStep = {
  number: string;
  icon: LucideIcon;
  title: string;
  output: string;
  duration: string;
  status: string;
};

export const workflowSteps: WorkflowStep[] = [
  {
    number: "01",
    icon: Terminal,
    title: "Você dirige em PT",
    output: "Entrega a pasta de brutos e descreve o vídeo que quer — ou dá as ordens falando na gravação",
    duration: "00m 40s",
    status: "Briefing enviado",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Claude lê e analisa",
    output: "Transcreve tudo, identifica repetições, trechos fortes e propõe a edição com perguntas diretas",
    duration: "02m 10s",
    status: "Roteiro aprovado",
  },
  {
    number: "03",
    icon: Wand2,
    title: "Aplica Skill + Motion",
    output: "Monta em Remotion com a identidade visual da marca, letterings, zooms, caixas e animações",
    duration: "05m 34s",
    status: "Skill aplicada",
  },
  {
    number: "04",
    icon: MonitorPlay,
    title: "Studio ao vivo",
    output: "Você vê a prévia rodando no Remotion Studio e pede ajustes finos conversando em português",
    duration: "01m 30s",
    status: "Prévia aprovada",
  },
  {
    number: "05",
    icon: Clapperboard,
    title: "Render + Capa + Copy",
    output: "Exporta o MP4 final junto com as capas em grade e a legenda pronta para publicar nas redes",
    duration: "03m 06s",
    status: "Pronto p/ postar",
  },
];

/** Os 3 Módulos reais com todas as 22 aulas aprovadas */
export type CourseLesson = {
  number: string;
  title: string;
  duration: string;
  highlight?: string;
};

export type CourseModuleChapter = {
  number: string;
  badge: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  durationSummary: string;
  previewType: "setup" | "reels" | "longform";
  previewTitle: string;
  previewStatus: string;
  highlights: { title: string; detail: string }[];
  lessons: CourseLesson[];
};

export const courseModuleChapters: CourseModuleChapter[] = [
  {
    number: "01 / 03",
    badge: "9 aulas · 29 min",
    icon: FolderGit2,
    title: "Módulo 1 · Antes de editar (Ambiente pronto do zero)",
    subtitle:
      "Em 29 minutos você sai do zero absoluto para o VS Code, Claude Code, GitHub, Remotion e sua primeira skill configurados — sem programar uma linha.",
    durationSummary: "9 aulas · 29 min",
    previewType: "setup",
    previewTitle: "VS Code + Claude Code · Remotion",
    previewStatus: "Ambiente pronto ✓",
    highlights: [
      {
        title: "Vibe Coding explicado sem complicação",
        detail:
          "Você assume o papel de diretor: descreve o que quer em português, o Claude edita no Remotion e o Studio mostra ao vivo.",
      },
      {
        title: "Instalação limpa sem travar",
        detail:
          "VS Code, extensão Claude Code, pasta conectada ao GitHub (backup gratuito) e Remotion instalado pelo próprio Claude.",
      },
      {
        title: "Gestão inteligente de tokens e Skills",
        detail:
          "Qual modelo usar (Sonnet x Opus), como evitar desperdiçar limite e como estruturar skills reutilizáveis para 9:16 e 16:9.",
      },
    ],
    lessons: [
      { number: "01", title: "Apresentação do curso", duration: "1:21" },
      { number: "02", title: "O que você precisa saber", duration: "2:00", highlight: "PC 4GB+, zero código" },
      { number: "03", title: "O que é vibe coding", duration: "1:51" },
      { number: "04", title: "Instalando o VS Code e o Claude Code", duration: "3:19" },
      { number: "05", title: "Pasta do projeto e GitHub", duration: "4:07" },
      { number: "06", title: "Instalando o Remotion", duration: "3:58" },
      { number: "07", title: "Uso do plano, tokens e qual modelo usar", duration: "3:15" },
      { number: "08", title: "Checklist: seu ambiente está pronto", duration: "1:31" },
      { number: "09", title: "Dicas antes de começar a editar", duration: "8:06", highlight: "Skills & organização" },
    ],
  },
  {
    number: "02 / 03",
    badge: "5 aulas · 49 min",
    icon: Scissors,
    title: "Módulo 2 · Edição 9:16 na prática (com cronômetro real)",
    subtitle:
      "Cinco projetos reais editados ao vivo com o Claude — sempre mostrando o vídeo cru, o tempo exato do Claude trabalhando e o resultado final completo.",
    durationSummary: "5 aulas · 49 min",
    previewType: "reels",
    previewTitle: "Remotion Studio · 9:16 Reels",
    previewStatus: "1º Reels em 5:34",
    highlights: [
      {
        title: "Do bruto ao 1º Reels em 5m 34s",
        detail:
          "Transcrição automática, remoção de repetições, caixas de destaque, revisão no Studio e aplicação da sua skill pessoal.",
      },
      {
        title: "Dirija a edição enquanto grava (7m 15s)",
        detail:
          "Fale os comandos em voz alta na gravação ('bota filtro vermelho', 'aproxima a câmera') e veja o Claude executar cada ordem.",
      },
      {
        title: "Identidade de marca + 8 cortes + capas + copy",
        detail:
          "Crie a skill de um cliente (InovaHub), junte 12 vídeos brutos num resumo de 1:20 (22:12) e gere 8 cortes em Motion com capas e legendas para 4 redes (17:41).",
      },
    ],
    lessons: [
      { number: "10", title: "Seu primeiro Reels editado com o Claude", duration: "12:42", highlight: "Claude: 5:34" },
      { number: "11", title: "Editando uma chamada dirigida na gravação", duration: "7:36", highlight: "Claude: 7:15" },
      { number: "12", title: "Criando a identidade visual e a skill da marca", duration: "5:53", highlight: "Kit de marca" },
      { number: "13", title: "Editando vários vídeos com a nova identidade", duration: "8:57", highlight: "12 brutos · 22:12" },
      { number: "14", title: "Capa, legenda e vídeo animado com o Motion", duration: "14:05", highlight: "8 cortes · 17:41" },
    ],
  },
  {
    number: "03 / 03",
    badge: "8 aulas · 1h12",
    icon: MonitorPlay,
    title: "Módulo 3 · Vídeos longos 16:9, Motion, Avatar & Cortes",
    subtitle:
      "Projetos reais de clientes em 16:9: vídeo institucional com 58 GB de bruto, vídeo de produto 100% em motion, avatar falante com voz clonada e palestra inteira virando YouTube + 11 cortes.",
    durationSummary: "8 aulas · 1h12",
    previewType: "longform",
    previewTitle: "16:9 Motion · HeyGen · YouTube",
    previewStatus: "58 GB → 28:57",
    highlights: [
      {
        title: "Institucional 16:9 & Produto 100% em Motion",
        detail:
          "Junte 58 GB de gravação (SB Plast) em 28:57 de Claude e crie vídeo comercial todo em motion capturando telas direto do Chrome (25:09).",
      },
      {
        title: "Avatar realista no HeyGen + sua voz clonada",
        detail:
          "Crie seu avatar no Gemini, anime no HeyGen (US$ 0,82/vídeo) e clone sua própria voz em 3 minutos (US$ 0,78) para gravar sem câmera.",
      },
      {
        title: "Palestra de 48 min → YouTube + 11 cortes com capa e copy",
        detail:
          "Transforme palestra + PDF em vídeo 16:9 animado (44:46) e extraia 11 cortes prontos para redes com grade de capas e copy (45:03).",
      },
    ],
    lessons: [
      { number: "15", title: "Vídeos longos em 16:9: para que servem", duration: "2:14" },
      { number: "16", title: "Vídeo de apresentação de um cliente em 16:9", duration: "15:46", highlight: "58 GB · 28:57" },
      { number: "17", title: "Vídeo de produto em 16:9, todo em motion", duration: "15:26", highlight: "Claude: 25:09" },
      { number: "18", title: "O avatar e a voz dele", duration: "9:20", highlight: "Gemini + Voz" },
      { number: "19", title: "Dando vida ao avatar com o HeyGen", duration: "6:57", highlight: "US$ 0,82/vídeo" },
      { number: "20", title: "Clonando a sua voz no avatar", duration: "6:55", highlight: "US$ 0,78 · 3:03" },
      { number: "21", title: "Da palestra ao vídeo do YouTube", duration: "10:54", highlight: "48m → 44:46" },
      { number: "22", title: "Os cortes da palestra para as redes sociais", duration: "4:48", highlight: "11 cortes · 45:03" },
    ],
  },
];

/** Recibo de tempos REAIS cronometrados durante a gravação do curso (#recibo) */
export const stopwatchReceiptItems = [
  { piece: "1º Reels editado com skill", lesson: "Aula 10", time: "05m 34s" },
  { piece: "Chamada dirigida em voz alta", lesson: "Aula 11", time: "07m 15s" },
  { piece: "8 cortes em Motion + copy 4 redes + 8 capas", lesson: "Aula 14", time: "17m 41s" },
  { piece: "12 vídeos brutos → resumo 1:20 de marca", lesson: "Aula 13", time: "22m 12s" },
  { piece: "Vídeo de produto 16:9 todo em Motion", lesson: "Aula 17", time: "25m 09s" },
  { piece: "Vídeo institucional 16:9 (58 GB de bruto)", lesson: "Aula 16", time: "28m 57s" },
  { piece: "Palestra 48 min + PDF animado (YouTube)", lesson: "Aula 21", time: "44m 46s" },
  { piece: "11 cortes da palestra + capas + copy", lesson: "Aula 22", time: "45m 03s" },
];

/** 3 passos de onboarding (#passos) */
export const onboardingSteps = [
  {
    number: "01",
    icon: UserCheck,
    title: "Configure em 29 minutos",
    description:
      "Siga as 9 aulas curtas do Módulo 1 e deixe VS Code, Claude Code, GitHub e Remotion rodando — sem precisar saber programar.",
    tag: "Módulo 1 · 29 min",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Crie sua skill e dirija em PT",
    description:
      "Ensine a identidade visual da sua marca ou cliente uma única vez. Depois, só descreva o vídeo ou dê as ordens enquanto grava.",
    tag: "Módulo 2 · 9:16",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Escale para 16:9, Motion e Avatar",
    description:
      "Produza vídeos institucionais, vídeos de produto em motion, avatares falantes com sua voz clonada e dezenas de cortes de palestras.",
    tag: "Módulo 3 · 16:9",
  },
];

/** Matriz comparativa de 3 caminhos (#comparativo) */
export const comparisonRows = [
  {
    label: "Tempo de produção",
    manual: "Horas na timeline por vídeo",
    freelancer: "2 a 5 dias esperando retorno",
    simpli: "Reels em 5m34 · 8 cortes em 17m41",
  },
  {
    label: "Investimento",
    manual: "Seu tempo travado toda semana",
    freelancer: "R$ 150 a R$ 500 por vídeo",
    simpli: "R$ 47,00 pagamento único (22 aulas)",
  },
  {
    label: "Curva técnica",
    manual: "Meses aprendendo Premiere/After",
    freelancer: "Zero controle sobre a identidade",
    simpli: "29 min de setup · zero programação",
  },
  {
    label: "Escala e padrão",
    manual: "Refaz tudo do zero cada vez",
    freelancer: "Cada refação atrasa o calendário",
    simpli: "Skills de marca reaproveitáveis",
  },
  {
    label: "Entregas extras",
    manual: "Só o vídeo (sem capa nem copy)",
    freelancer: "Cobrado à parte por peça",
    simpli: "Vídeo + capas + copy + avatar/voz",
  },
];

/** 6 perfis expansíveis (#para-quem) */
export type AudienceProfile = {
  number: string;
  icon: LucideIcon;
  shortTitle: string;
  headline: "Para criadores que querem Reels, capas e copy em minutos" | string;
  description: string;
};

export const audienceProfiles: AudienceProfile[] = [
  {
    number: "01",
    icon: Video,
    shortTitle: "Criadores de conteúdo",
    headline: "Para criadores que querem Reels, capas e copy em minutos",
    description:
      "Grave seu bruto ou dê as ordens de edição em voz alta na câmera e deixe o Claude montar cortes, legendas, capas e legendas para 4 redes de uma vez.",
  },
  {
    number: "02",
    icon: TrendingUp,
    shortTitle: "Donos de negócio",
    headline: "Para empresários que querem vídeos de impacto para clientes e equipe",
    description:
      "Crie apresentações institucionais em 16:9, vídeos de produto em motion, treinamentos internos e conteúdos recorrentes sem depender de agenda de agência.",
  },
  {
    number: "03",
    icon: Users,
    shortTitle: "Agências e social medias",
    headline: "Para quem atende vários clientes com identidades diferentes",
    description:
      "Crie uma Skill exclusiva para cada cliente (abertura, cores, letterings e encerramento) e entregue dezenas de vídeos mantendo o padrão visual exato.",
  },
  {
    number: "04",
    icon: Sparkles,
    shortTitle: "Palestrantes e experts",
    headline: "Para transformar palestras e aulas longas em conteúdo infinito",
    description:
      "Pegue uma palestra de 48 minutos + o PDF dos slides, gere o vídeo completo para o YouTube e extraia 11 cortes com capa e copy no mesmo projeto.",
  },
  {
    number: "05",
    icon: Film,
    shortTitle: "Editores profissionais",
    headline: "Para editores que querem multiplicar entrega colocando seu olhar na IA",
    description:
      "Como o Guimas ensina na Aula 3: o editor profissional não é substituído — ele coloca o próprio critério dentro das skills e entrega 5× mais rápido.",
  },
  {
    number: "06",
    icon: Zap,
    shortTitle: "Quem não quer gravar sempre",
    headline: "Para criar vídeos de produto em motion ou com avatar + voz clonada",
    description:
      "Aprenda a gerar vídeos comerciais inteiros em motion direto do navegador e a dar vida ao seu avatar no HeyGen (US$ 0,82) com a sua própria voz clonada.",
  },
];

/** Categorias do preview interativo da Biblioteca de +70 efeitos (+R$ 19,90 no checkout) */
export type EffectPreviewItem = {
  id: string;
  name: string;
  tag: string;
  duration: string;
  format: string;
  promptHint: string;
  visualStyle:
    | "zoom"
    | "whip"
    | "burn"
    | "glitch"
    | "grid"
    | "grain"
    | "leak"
    | "hud"
    | "callout"
    | "badge"
    | "lettering"
    | "step"
    | "wave";
};

export type EffectCategory = {
  id: string;
  label: string;
  count: number;
  icon: LucideIcon;
  items: EffectPreviewItem[];
};

export const effectsLibraryCategories: EffectCategory[] = [
  {
    id: "transicoes",
    label: "Transições",
    count: 22,
    icon: Zap,
    items: [
      {
        id: "zoom-cruzado",
        name: "Zoom Cruzado com Áudio",
        tag: "Padrão Academy",
        duration: "0.4s",
        format: "Remotion · 9:16 & 16:9",
        promptHint: "aplique a transição zoom-cruzado-audio no corte aos 00:12",
        visualStyle: "zoom",
      },
      {
        id: "whip-pan",
        name: "Whip Pan Clean",
        tag: "Movimento",
        duration: "0.3s",
        format: "Remotion · 60fps",
        promptHint: "use whip-pan-clean entre o gancho e o bloco principal",
        visualStyle: "whip",
      },
      {
        id: "film-burn",
        name: "Film Burn Flash",
        tag: "Editorial",
        duration: "0.6s",
        format: "Overlay · MP4 / TSX",
        promptHint: "insira film-burn-flash na virada de cena",
        visualStyle: "burn",
      },
      {
        id: "glitch-sutil",
        name: "Glitch Digital Sutil",
        tag: "Tech / IA",
        duration: "0.4s",
        format: "Remotion · TSX",
        promptHint: "aplique glitch-digital-sutil no destaque de IA",
        visualStyle: "glitch",
      },
    ],
  },
  {
    id: "overlays",
    label: "Overlays & Texturas",
    count: 18,
    icon: Layers,
    items: [
      {
        id: "grid-verde",
        name: "Grid Futurista Verde",
        tag: "Overlay",
        duration: "Loop",
        format: "Transparente · 4K",
        promptHint: "adicione grid-futurista-verde com 18% de opacidade no fundo",
        visualStyle: "grid",
      },
      {
        id: "grain-35mm",
        name: "Grain 35mm Suave",
        tag: "Cinema",
        duration: "Loop",
        format: "Blend · 4K",
        promptHint: "aplique grain-35mm-suave na camada superior do vídeo",
        visualStyle: "grain",
      },
      {
        id: "light-leak",
        name: "Light Leak Lateral",
        tag: "Luz",
        duration: "1.2s",
        format: "Screen · 60fps",
        promptHint: "coloque light-leak-lateral entrando pela direita na abertura",
        visualStyle: "leak",
      },
      {
        id: "hud-scanner",
        name: "HUD Scanner IA",
        tag: "Interface",
        duration: "2.0s",
        format: "Remotion · TSX",
        promptHint: "sobreponha hud-scanner-ia enquanto mostro a tela",
        visualStyle: "hud",
      },
    ],
  },
  {
    id: "motion",
    label: "Motion & Retenção",
    count: 16,
    icon: Sparkles,
    items: [
      {
        id: "caixa-pergunta",
        name: "Caixa Pergunta Destaque",
        tag: "Reels",
        duration: "1.5s",
        format: "Remotion · 9:16",
        promptHint: "coloque as 4 perguntas em caixa-pergunta-destaque na tela",
        visualStyle: "callout",
      },
      {
        id: "selo-tempo",
        name: "Selo Tempo de Edição",
        tag: "Prova",
        duration: "1.0s",
        format: "Remotion · TSX",
        promptHint: "feche o vídeo com o selo-tempo-edicao marcando 5:34",
        visualStyle: "badge",
      },
      {
        id: "lettering-marca",
        name: "Lettering Kit de Marca",
        tag: "Identidade",
        duration: "1.2s",
        format: "Skill · 9:16 & 16:9",
        promptHint: "use lettering-kit-marca com o nome de quem fala",
        visualStyle: "lettering",
      },
      {
        id: "card-passo",
        name: "Card Passo X de N",
        tag: "Aula / Tutorial",
        duration: "1.8s",
        format: "Layout A · 16:9",
        promptHint: "ative card-passo-x-de-n na lateral direita da tela",
        visualStyle: "step",
      },
    ],
  },
  {
    id: "sfx",
    label: "Impactos & SFX",
    count: 16,
    icon: Mic,
    items: [
      {
        id: "whoosh-grave",
        name: "Whoosh Grave Limpo",
        tag: "Transição",
        duration: "0.5s",
        format: "WAV · -20 LUFS",
        promptHint: "sincronize whoosh-grave-limpo com o corte de zoom",
        visualStyle: "wave",
      },
      {
        id: "alerta-dirigido",
        name: "Alerta Dirigido",
        tag: "Chamada",
        duration: "0.3s",
        format: "WAV · Limpo",
        promptHint: "coloque alerta-dirigido no momento do filtro vermelho",
        visualStyle: "wave",
      },
      {
        id: "pop-ui",
        name: "Pop UI Minimal",
        tag: "Destaque",
        duration: "0.2s",
        format: "WAV · Limpo",
        promptHint: "adicione pop-ui-minimal em cada caixa que aparecer",
        visualStyle: "wave",
      },
      {
        id: "riser-tensao",
        name: "Riser Tensão Curta",
        tag: "Gancho",
        duration: "1.4s",
        format: "WAV · 48kHz",
        promptHint: "use riser-tensao-curta antes da virada do antes × depois",
        visualStyle: "wave",
      },
    ],
  },
];

/** Itens do painel de resumo da oferta (#oferta) */
export const offerBreakdownBars = [
  {
    item: "Módulo 1 · Configuração completa (VS Code, Claude Code, GitHub e Remotion)",
    meta: "9 aulas práticas · 29 min do zero ao ambiente pronto",
    tag: "INCLUSO",
    fill: 100,
  },
  {
    item: "Módulo 2 · Edição 9:16 ao vivo (Reels, Chamada dirigida, Skill de marca e Motion)",
    meta: "5 aulas práticas · 49 min com cronômetro real em tela",
    tag: "INCLUSO",
    fill: 92,
  },
  {
    item: "Módulo 3 · Vídeos 16:9, Produto Motion, Avatar HeyGen, Voz Clonada & Cortes",
    meta: "8 aulas práticas · 1h12 com projetos reais de clientes",
    tag: "INCLUSO",
    fill: 85,
  },
  {
    item: "Biblioteca +70 Efeitos Prontos + Acesso ao App exclusivo",
    meta: "Adicional opcional direto na tela de checkout",
    tag: "+R$ 19,90",
    fill: 65,
    isBump: true,
  },
];

/**
 * Preço do curso, igual ao checkout da Ticto (oferta O593590E7):
 * ancoragem R$ 97,90, R$ 47,00 à vista (Pix ou cartão) ou 9x de R$ 6,17
 * no cartão com juros pagos pelo cliente (total R$ 55,53).
 * Se mudar na Ticto, mude aqui.
 */
export const coursePrice = {
  anchor: "R$ 97,90",
  cash: "R$ 47,00",
  cashShort: "R$ 47",
  installments: "9x de R$ 6,17",
  installmentsTotal: "R$ 55,53",
  /** Tempo de acesso na área de membros da Ticto (oferta O593590E7). */
  access: "6 meses",
};

export const courseOffer = {
  badge: "SEM MENSALIDADE · 22 AULAS (2H31) · 6 MESES DE ACESSO",
  name: "Edição de Vídeos com IA",
  subtitle:
    "Todas as 22 aulas práticas (Módulos 1, 2 e 3) para dominar edição 9:16, 16:9, Motion, Skills de marca e Avatar com Claude Code + Remotion.",
  priceInteger: "47",
  priceCents: ",00",
  ctaLabel: "QUERO AS 22 AULAS POR R$ 47,00",
  orderBump: {
    badge: "Adicional opcional no checkout",
    price: "+R$ 19,90",
    title: "Biblioteca com +70 efeitos prontos + acesso ao App",
    description:
      "Na própria tela de checkout, basta marcar a opção extra de +R$ 19,90 para liberar na hora o App exclusivo com mais de 70 efeitos prontos (transições, overlays, motion e impactos sonoros) para combinar com suas edições.",
  },
};

export const courseFaqs = [
  {
    q: "Por quanto tempo tenho acesso às aulas?",
    a: "Você tem 6 meses de acesso às 22 aulas, liberado na hora depois do pagamento. Dá para assistir quantas vezes quiser nesse período, e as skills e o projeto que você monta no seu computador continuam seus depois disso.",
  },
  {
    q: "Quais as formas de pagamento? Posso parcelar?",
    a: "Sim. São R$ 47,00 à vista no Pix ou no cartão, ou em até 9x de R$ 6,17 no cartão (total de R$ 55,53 com os juros do parcelamento). O Pix libera o acesso na hora. Se o cartão for recusado, volte e pague pelo Pix.",
  },
  {
    q: "Preciso saber programar para usar Claude Code e Remotion?",
    a: "Não. O curso inteiro é baseado em Vibe Coding: você atua como diretor do vídeo e conversa com o Claude em português. O próprio Claude instala o Remotion, lê os brutos, escreve o código de edição, aplica a identidade visual e abre a prévia no Studio para você aprovar.",
  },
  {
    q: "Funciona no celular ou precisa de computador potente com placa de vídeo?",
    a: "Transparência total (explicado logo na Aula 2): não funciona no celular — você precisa de um computador. Porém, não precisa de placa de vídeo cara nem máquina gamer: dá para começar com 4 GB de RAM (o próprio Guimas começou com 8 GB).",
  },
  {
    q: "Preciso pagar alguma ferramenta por fora?",
    a: "VS Code, Remotion e GitHub são 100% gratuitos. Para rodar o fluxo você precisa de um plano pago de IA — o Claude (US$ 20/mês) ou o GPT via Codex. Na Aula 7 você aprende exatamente como economizar tokens (edição consome pouco token!). Já o módulo de Avatar (HeyGen) e clonagem de voz é totalmente opcional e custa centavos por uso (~US$ 0,82 por vídeo).",
  },
  {
    q: "Como adiciono a Biblioteca com +70 efeitos prontos e o App (+R$ 19,90)?",
    a: "Ao clicar para se inscrever no curso de R$ 47,00, dentro da própria tela de checkout aparece a opção extra de +R$ 19,90 para levar a Biblioteca com +70 efeitos prontos e o acesso ao nosso App. Basta marcar a caixinha antes de finalizar o pagamento.",
  },
  {
    q: "Quantas aulas são e quanto tempo leva para começar a editar?",
    a: "São 22 aulas editadas e aprovadas, somando cerca de 2h31 direto ao ponto (sem esperas nem enrolação). Com apenas 29 minutos do Módulo 1 você já deixa o ambiente pronto e na Aula 10 já edita seu primeiro Reels completo.",
  },
  {
    q: "E se eu comprar e achar que não é para mim?",
    a: "Você tem 7 dias de garantia incondicional. Pode configurar o ambiente, assistir às aulas e testar no seu vídeo. Se dentro de 7 dias achar que não faz sentido para o seu momento, devolvemos 100% dos R$ 47,00 sem burocracia.",
  },
];

export const courseRequirements = [
  { icon: Laptop, label: "Computador (4 GB+ RAM · não roda no celular)" },
  { icon: Terminal, label: "Zero programação (Vibe Coding em PT)" },
  { icon: Cpu, label: "Claude pago (US$ 20/mês) ou GPT via Codex" },
];

export const courseInstructor = {
  name: "Alexandre Guimarães (Guimas)",
  role: "Sócio da Simplí · Instrutor do curso",
  image: "/guimas.webp",
  quote: "“Não é fazer um 3D por fazer — é o impacto no seu cliente.”",
  bio: "Vinte anos de gestão corporativa antes de mergulhar em IA aplicada a negócios na Simplí. Conduz todas as 22 aulas editando projetos reais de clientes ao vivo, com cronômetro aberto na tela e zero teoria vazia.",
};
