const JPG_IDS = new Set([1, 2, 8, 9, 15, 16, 23, 24, 30, 38, 48, 49, 55, 56, 60]);

function getImagemPresente(id) {
  const padded = String(id).padStart(2, "0");
  const ext = JPG_IDS.has(id) ? "jpg" : "svg";
  return `/presentes/presente-${padded}.${ext}`;
}

export const CATEGORIAS_PRESENTES = [
  "Todos",
  "Presentes divertidos para o noivo",
  "Mimos para a noiva",
  "Nossa lua de mel",
  "Ajude a manter a paz no lar",
  "Investindo no nosso felizes para sempre",
  "Presentes tradicionais para nossa casa",
  "Louças e mesa posta",
  "Eletrodomésticos para facilitar nossa vida",
];

const PRESENTES_RAW = [
  // 1. Presentes divertidos para o noivo
  {
    id: 1,
    titulo: "Um ano de cortes de cabelo para o noivo não perder a pose",
    valor: 520.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 2,
    titulo: "Curso de culinária: porque miojo não sustenta um casamento",
    valor: 832.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 3,
    titulo: 'Distração para quando o noivo disser “já estou chegando”',
    valor: 156.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 4,
    titulo: "Um ano de game play com os amigos",
    valor: 624.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 5,
    titulo: "Renovação do guarda-roupa do marido, agora sob nova administração",
    valor: 1040.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 6,
    titulo: "Perfume para continuar conquistando a própria esposa",
    valor: 416.0,
    categoria: "Presentes divertidos para o noivo",
  },
  {
    id: 7,
    titulo: "Churrasco de despedida dos homens",
    valor: 832.0,
    categoria: "Presentes divertidos para o noivo",
  },

  // 2. Mimos para a noiva
  {
    id: 8,
    titulo: "Um ano de salão de beleza para a noiva",
    valor: 1560.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 9,
    titulo: "Um dia de princesa, para a esposa descansar",
    valor: 832.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 10,
    titulo: "Fundo de compras para a esposa não precisar justificar cada sacolinha",
    valor: 1040.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 11,
    titulo: "Estoque de maquiagem para continuar linda até nas discussões",
    valor: 624.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 12,
    titulo: "Um ano de unhas feitas",
    valor: 1040.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 13,
    titulo: "Kit skincare para envelhecer ao lado do marido, mas com a pele impecável",
    valor: 416.0,
    categoria: "Mimos para a noiva",
  },
  {
    id: 14,
    titulo: "Um jantar com as amigas para atualizar os acontecimentos da vida conjugal",
    valor: 520.0,
    categoria: "Mimos para a noiva",
  },

  // 3. Nossa lua de mel
  {
    id: 15,
    titulo: "Um sorvete para o casal não derreter de amor",
    valor: 52.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 16,
    titulo: "Café da manhã na cama, sem precisar levantar para fazer",
    valor: 312.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 17,
    titulo: "Um jantar romântico à luz de velas",
    valor: 624.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 18,
    titulo: "Passeio de barco para o casal navegar no amor",
    valor: 832.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 19,
    titulo: "Drinks à beira-mar",
    valor: 312.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 20,
    titulo: "Uma rodada de sobremesas porque calorias não contam na lua de mel",
    valor: 208.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 21,
    titulo: "Uma noite em um hotel especial",
    valor: 1560.0,
    categoria: "Nossa lua de mel",
  },
  {
    id: 22,
    titulo: "Uma surpresa romântica para a noiva",
    valor: 1248.0,
    categoria: "Nossa lua de mel",
  },

  // 4. Ajude a manter a paz no lar
  {
    id: 23,
    titulo: "Um mês de delivery para ninguém precisar lavar louça",
    valor: 416.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 24,
    titulo: "Estoque de chocolates para momentos de crise conjugal",
    valor: 208.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 25,
    titulo: "Uma noite de pizza para resolver qualquer discussão",
    valor: 156.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 26,
    titulo: "Um robô aspirador para evitar discussões sobre quem vai limpar",
    valor: 1560.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 27,
    titulo: "Um ano de faxinas para preservar nosso amor e nossas costas",
    valor: 1248.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 28,
    titulo: "Um jogo de cama digno de hotel cinco estrelas",
    valor: 624.0,
    categoria: "Ajude a manter a paz no lar",
  },
  {
    id: 29,
    titulo: "Uma noite de cinema com pipoca e cobertor",
    valor: 156.0,
    categoria: "Ajude a manter a paz no lar",
  },

  // 5. Investindo no nosso felizes para sempre
  {
    id: 30,
    titulo: "Um encontro romântico por mês durante um ano",
    valor: 1040.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 31,
    titulo: "Uma viagem surpresa para o casal fugir da rotina",
    valor: 2080.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 32,
    titulo: "Patrocínio para pintar o quarto do nosso primeiro bebê",
    valor: 832.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 33,
    titulo: "Um jantar para comemorar nosso primeiro mês de casados",
    valor: 312.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 34,
    titulo: "Fundo para nossa primeira viagem de aniversário de casamento",
    valor: 1560.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 35,
    titulo: "Um curso de dança para não passar vergonha nas festas",
    valor: 624.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 36,
    titulo: "Um mês de gasolina para passear muito",
    valor: 416.0,
    categoria: "Investindo no nosso felizes para sempre",
  },
  {
    id: 37,
    titulo: "Patrocínio oficial do nosso felizes para sempre",
    valor: 2500.0,
    categoria: "Investindo no nosso felizes para sempre",
  },

  // 6. Presentes tradicionais para nossa casa
  {
    id: 38,
    titulo: "Jogo de panelas antiaderentes (5 peças)",
    valor: 364.0,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 39,
    titulo: "Panela de pressão 4,5 litros",
    valor: 124.8,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 40,
    titulo: "Conjunto de frigideiras",
    valor: 83.2,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 41,
    titulo: "Jogo de facas para a cozinha",
    valor: 130.0,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 42,
    titulo: "Faqueiro de inox (24 peças)",
    valor: 62.4,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 43,
    titulo: "Kit de utensílios de silicone",
    valor: 67.6,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 44,
    titulo: "Kit de potes herméticos",
    valor: 78.0,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 45,
    titulo: "Conjunto de assadeiras e refratários",
    valor: 93.6,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 46,
    titulo: "Tábua de corte e acessórios",
    valor: 72.8,
    categoria: "Presentes tradicionais para nossa casa",
  },
  {
    id: 47,
    titulo: "Escorredor de louças",
    valor: 72.8,
    categoria: "Presentes tradicionais para nossa casa",
  },

  // 7. Louças e mesa posta
  {
    id: 48,
    titulo: "Aparelho de jantar (20 peças)",
    valor: 260.0,
    categoria: "Louças e mesa posta",
  },
  {
    id: 49,
    titulo: "Jogo de copos de vidro (6 peças)",
    valor: 26.0,
    categoria: "Louças e mesa posta",
  },
  {
    id: 50,
    titulo: "Jogo de taças para vinho (6 peças)",
    valor: 72.8,
    categoria: "Louças e mesa posta",
  },
  {
    id: 51,
    titulo: "Jogo de xícaras com pires",
    valor: 93.6,
    categoria: "Louças e mesa posta",
  },
  {
    id: 52,
    titulo: "Jogo de canecas",
    valor: 57.2,
    categoria: "Louças e mesa posta",
  },
  {
    id: 53,
    titulo: "Jarra de vidro para servir sucos",
    valor: 31.2,
    categoria: "Louças e mesa posta",
  },
  {
    id: 54,
    titulo: "Garrafa térmica",
    valor: 67.6,
    categoria: "Louças e mesa posta",
  },

  // 8. Eletrodomésticos para facilitar nossa vida
  {
    id: 55,
    titulo: "Air fryer para facilitar a vida dos recém-casados",
    valor: 260.0,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
  {
    id: 56,
    titulo: "Cafeteira elétrica para os cafés da manhã",
    valor: 114.4,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
  {
    id: 57,
    titulo: "Liquidificador para as receitas do casal",
    valor: 156.0,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
  {
    id: 58,
    titulo: "Sanduicheira para os lanches da madrugada",
    valor: 114.4,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
  {
    id: 59,
    titulo: "Panela elétrica de arroz",
    valor: 156.0,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
  {
    id: 60,
    titulo: "Micro-ondas para esquentar a comida do dia anterior",
    valor: 572.0,
    categoria: "Eletrodomésticos para facilitar nossa vida",
  },
];

export const PRESENTES = PRESENTES_RAW.map((item) => ({
  ...item,
  imagem: getImagemPresente(item.id),
}));
