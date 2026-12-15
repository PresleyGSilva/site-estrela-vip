const WA = "https://wa.me/5577998019815";

export const waLink = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;

export const WA_ORCAMENTO = waLink(
  "Olá! Vim pelo site da Estrela VIP Celulares e quero um orçamento para o meu celular."
);

export const INSTAGRAM = "https://www.instagram.com/estrelavipoficial";
export const REEL = "https://www.instagram.com/reel/DdPQ6BiSnXW/";
export const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manoel+Novais+17+Centro+Bom+Jesus+da+Lapa+BA";

export const SERVICOS = [
  {
    n: "01",
    titulo: "Troca de tela",
    desc: "Especialistas em telas: quebrada, trincada ou com toque falhando.",
    msg: "Olá! Quero um orçamento para troca de tela do meu celular.",
  },
  {
    n: "02",
    titulo: "Troca de bateria",
    desc: "Bateria viciada ou descarregando rápido? A gente avalia e troca.",
    msg: "Olá! Quero um orçamento para troca de bateria do meu celular.",
  },
  {
    n: "03",
    titulo: "Conector de carga",
    desc: "Só carrega em posição? Reparo no conector de carga.",
    msg: "Olá! Quero um orçamento para reparo no conector de carga.",
  },
  {
    n: "04",
    titulo: "Reparo em placa",
    desc: "Defeitos complexos com técnicos especializados em placa.",
    msg: "Olá! Quero um orçamento para reparo em placa do meu celular.",
  },
  {
    n: "05",
    titulo: "Android e iPhone",
    desc: "Manutenção completa nas duas plataformas.",
    msg: "Olá! Quero um orçamento para manutenção do meu celular.",
  },
  {
    n: "06",
    titulo: "Diagnóstico especializado",
    desc: "Avaliação técnica do defeito antes de qualquer serviço.",
    msg: "Olá! Quero um diagnóstico para o meu celular.",
  },
  {
    n: "07",
    titulo: "Celulares novos em até 24x",
    desc: "Aparelhos novos com boleto parcelado em até 24x.",
    msg: "Olá! Quero saber sobre celulares novos no boleto em até 24x.",
  },
];

export const DIFERENCIAIS = [
  {
    n: "01",
    titulo: "Atendimento rápido",
    desc: "Resposta direta no WhatsApp, sem enrolação.",
  },
  {
    n: "02",
    titulo: "Serviço com qualidade",
    desc: "Reparo feito com capricho em cada aparelho.",
  },
  {
    n: "03",
    titulo: "Transparência no orçamento",
    desc: "Você sabe o que será feito antes de aprovar.",
  },
  {
    n: "04",
    titulo: "Técnicos especializados",
    desc: "Quem mexe no seu celular entende do assunto.",
  },
];
