import { Trophy, Users, Camera, Megaphone, Heart, Target, Shield, Sparkles, Video, Mic, Image, BarChart3, Share2 } from "lucide-react";

export const kpis = [
  { label: "Cobertura de eventos", value: "50+", icon: Camera },
  { label: "Entrevistas realizadas", value: "120+", icon: Mic },
  { label: "Conteúdo orgânico", value: "500+", icon: Share2 },
  { label: "Visibilidade ao patrocinador", value: "100%", icon: Megaphone },
];

export const objectives = [
  {
    title: "Acesso Gratuito",
    description: "Promover acesso gratuito a conteúdos esportivos de qualidade para toda a comunidade.",
    icon: Heart,
  },
  {
    title: "Estimular a Prática",
    description: "Incentivar a prática esportiva entre jovens e adultos da região.",
    icon: Target,
  },
  {
    title: "Divulgar Competições",
    description: "Dar visibilidade a competições locais e regionais de diversas modalidades.",
    icon: Trophy,
  },
  {
    title: "Ambientes Saudáveis",
    description: "Promover ambientes saudáveis e seguros através da cultura esportiva.",
    icon: Shield,
  },
];

export const deliverables = [
  {
    title: "Cobertura Completa",
    description: "Pré, durante e pós-evento com fotos, vídeos e narração ao vivo.",
    icon: Camera,
  },
  {
    title: "Entrevistas com Inserção da Marca",
    description: "Entrevistas com atletas e organizadores, com a marca do patrocinador em destaque.",
    icon: Mic,
  },
  {
    title: "Conteúdos Informativos e Irreverentes",
    description: "Reels, stories e posts que engajam e informam com personalidade.",
    icon: Sparkles,
  },
  {
    title: "Divulgação de Patrocinadores",
    description: "Logo e menção em todos os conteúdos produzidos durante o evento.",
    icon: Megaphone,
  },
  {
    title: "Engajamento Orgânico",
    description: "Estratégias para maximizar alcance e interação nas redes sociais.",
    icon: BarChart3,
  },
];

export const events = [
  {
    id: 1,
    name: "Copa Sete Lagoas de Futsal",
    modality: "Futsal",
    date: "2025-03-15",
    location: "Ginásio Municipal – Sete Lagoas",
    city: "Sete Lagoas",
    description: "Competição anual que reúne as melhores equipes de futsal da cidade e região.",
    schedule: ["08:00 - Abertura", "09:00 - Fase de grupos", "14:00 - Semifinais", "17:00 - Final"],
  },
  {
    id: 2,
    name: "Torneio Regional de Vôlei",
    modality: "Vôlei",
    date: "2025-04-05",
    location: "Praça Esportiva – Prudente de Morais",
    city: "Prudente de Morais",
    description: "Torneio que reúne equipes de vôlei masculino e feminino da região metropolitana.",
    schedule: ["09:00 - Abertura", "10:00 - Jogos eliminatórios", "15:00 - Final"],
  },
  {
    id: 3,
    name: "Campeonato de Futebol Society",
    modality: "Futebol Society",
    date: "2025-04-20",
    location: "Arena Society Central – Sete Lagoas",
    city: "Sete Lagoas",
    description: "O maior campeonato de society da região com mais de 16 equipes.",
    schedule: ["08:00 - Abertura", "08:30 - Primeira rodada", "12:00 - Segunda rodada", "16:00 - Encerramento"],
  },
  {
    id: 4,
    name: "Corrida Noturna Sete Lagoas",
    modality: "Atletismo",
    date: "2025-05-10",
    location: "Lagoa Paulino – Sete Lagoas",
    city: "Sete Lagoas",
    description: "Corrida de 5km e 10km ao redor da Lagoa Paulino sob as luzes da cidade.",
    schedule: ["18:00 - Concentração", "19:00 - Largada 10km", "19:30 - Largada 5km", "21:00 - Premiação"],
  },
  {
    id: 5,
    name: "Festival de Basquete 3x3",
    modality: "Basquete",
    date: "2025-06-01",
    location: "Praça Tiradentes – Sete Lagoas",
    city: "Sete Lagoas",
    description: "Festival de basquete 3x3 aberto à comunidade com premiação e entretenimento.",
    schedule: ["09:00 - Inscrições", "10:00 - Início dos jogos", "15:00 - Semifinais", "17:00 - Final e premiação"],
  },
];

export const testimonials = [
  {
    name: "Carlos Silva",
    role: "Organizador de eventos",
    text: "A cobertura do Na Hora do Jogo trouxe uma visibilidade incrível para nosso torneio. Nunca tivemos tanto engajamento!",
  },
  {
    name: "Ana Martins",
    role: "Patrocinadora",
    text: "Investir no Na Hora do Jogo foi a melhor decisão para divulgar minha marca na região. Retorno garantido!",
  },
  {
    name: "Pedro Oliveira",
    role: "Atleta local",
    text: "Finalmente alguém valorizando o esporte local. As entrevistas e coberturas são de primeira qualidade.",
  },
];

export const faqs = [
  {
    question: "Como funciona o patrocínio por evento?",
    answer: "Você escolhe o evento que deseja patrocinar e sua marca estará presente em todo o conteúdo produzido: vídeos, fotos, entrevistas, reels e stories. É uma exposição completa por R$ 500,00.",
  },
  {
    question: "Posso patrocinar mais de um evento?",
    answer: "Sim! Você pode patrocinar quantos eventos desejar. Oferecemos condições especiais para patrocínios múltiplos.",
  },
  {
    question: "Qual o alcance dos conteúdos?",
    answer: "Nossos conteúdos alcançam milhares de pessoas na região de Sete Lagoas e cidades vizinhas, com engajamento orgânico crescente.",
  },
  {
    question: "Como é feita a inserção da marca?",
    answer: "Sua logo aparece em todos os conteúdos, nas entrevistas os apresentadores mencionam o patrocinador, e seu estabelecimento é divulgado com informações de contato.",
  },
  {
    question: "Preciso fornecer algum material?",
    answer: "Apenas sua logo em alta resolução e informações sobre seu negócio. Nós cuidamos de todo o restante da produção.",
  },
];

export const coverageSteps = [
  { step: 1, title: "Planejamento", description: "Alinhamos com organizadores e patrocinadores os detalhes do evento." },
  { step: 2, title: "Pré-evento", description: "Criamos expectativa com posts, stories e chamadas nas redes." },
  { step: 3, title: "Cobertura ao vivo", description: "Equipe no local com câmeras, microfone e transmissão em tempo real." },
  { step: 4, title: "Pós-evento", description: "Edição de highlights, entrevistas e publicação de todo o conteúdo." },
];

export const coverageFormats = [
  {
    phase: "Pré-evento",
    items: ["Posts de divulgação", "Stories com contagem regressiva", "Cards com informações do evento"],
    icon: Megaphone,
  },
  {
    phase: "Durante o evento",
    items: ["Cobertura fotográfica completa", "Vídeos dos melhores momentos", "Entrevistas ao vivo", "Stories em tempo real"],
    icon: Video,
  },
  {
    phase: "Pós-evento",
    items: ["Reels com highlights", "Cards de resultados", "Fotos profissionais", "Entrevistas editadas"],
    icon: Image,
  },
];

export const sponsorLogos = [
  "Patrocinador A",
  "Patrocinador B",
  "Patrocinador C",
  "Patrocinador D",
  "Patrocinador E",
];
