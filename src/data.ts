export const TRIP_META = {
  header: {
    university: "UNIVERSIDADE DE DIREITO | BRASÍLIA - NOVEMBRO DE 2027",
    title: "VIAGEM PEDAGÓGICA A BRASÍLIA"
  },
  dates: {
    start: "2027-11-15T03:00:00-03:00", // November 15th, 2027 at 3:00 AM (meeting time)
    startVoo: "2027-11-15T06:05:00-03:00"
  }
};

export const RECOMENDACOES_GERAIS = {
  intro: "Durante a viagem, teremos visitas institucionais com diferentes níveis de formalidade. Como não voltaremos ao hotel para trocar de roupa durante o dia, planeje com antecedência o traje, o calçado e o que levar na mochila.",
  mochila: [
    "Documento de identificação com foto",
    "Garrafinha para água, vazia",
    "Remédios de uso pessoal",
    "Pertences importantes para o dia",
    "Um par de tênis ou calçado extra, quando indicado"
  ],
  mochilaNota: "A mochila ou bolsa pode acompanhar você nas visitas ou ficar no ônibus. Se optar por levá-la, mantenha-a leve e prática.",
  calcados: [
    "Não use salto alto.",
    "Prefira sapato baixo, sapatilha ou outro calçado confortável.",
    "Tênis pode ser usado em algumas visitas e também levado na mochila para caminhadas e deslocamentos.",
    "Quando houver exigência de traje social completo, faça a troca antes da entrada."
  ],
  trajeSocial: [
    "Paletó, blazer e tailleur podem ser levados no avião já vestidos ou em cabide com capa protetora.",
    "Evite guardar essas peças apertadas dentro da mala.",
    "Leve pelo menos uma camisa social extra.",
    "Leve pelo menos uma gravata extra.",
    "Uma blusa social extra também pode evitar problema em caso de mancha ou imprevisto durante as refeições."
  ]
};

export const DIAS_ITINERARIO = [
  {
    dayNum: 1,
    date: "15 de novembro",
    title: "Aeroporto, Praça dos Três Poderes e Congresso Nacional",
    intro: "O grupo seguirá diretamente do aeroporto para a programação em Brasília, sem passar antes pelo hotel. Por isso, todos devem embarcar já vestidos de forma adequada para o passeio panorâmico, o almoço e a visita ao Congresso Nacional.",
    schedule: [
      "Aeroporto",
      "Palácio da Alvorada, se houver tempo",
      "Praça dos Três Poderes",
      "Espaço Lúcio Costa",
      "Almoço no Congresso Nacional",
      "Visita cerimonial",
      "Procuradoria-Geral da República (PGR)",
      "Hotel"
    ],
    trajeLabel: "social confortável",
    clothes: {
      men: [
        "Calça social ou de sarja",
        "Camisa social ou polo bem apresentada",
        "Sem necessidade de gravata",
        "Paletó opcional",
        "Sapato confortável, sapatênis ou tênis discreto e limpo"
      ],
      women: [
        "Calça social, saia, vestido ou conjunto discreto",
        "Camisa ou blusa adequada",
        "Sapato baixo, sapatilha ou tênis discreto",
        "Não usar salto alto"
      ]
    },
    attention: "Não haverá passagem pelo hotel antes da programação. Escolha uma roupa confortável para o voo, as caminhadas, o almoço e a visita institucional."
  },
  {
    dayNum: 2,
    date: "16 de novembro",
    title: "Instituto Rio Branco, Memorial JK, Congresso e TSE",
    intro: "O segundo dia reúne visitas ao Instituto Rio Branco, Memorial JK, Congresso Nacional e TSE. Como não haverá retorno ao hotel para troca de roupa durante o dia, todos devem sair já com a base do traje social e levar consigo as peças necessárias para completar o traje antes da entrada no TSE.",
    schedule: [
      "Hotel",
      "Instituto Rio Branco (IRBr)",
      "Memorial JK",
      "Almoço no SENAC",
      "Congresso Nacional",
      "TSE",
      "Hotel"
    ],
    trajeLabel: "social completo para o TSE",
    duranteDia: {
      men: [
        "Calça social",
        "Camisa social",
        "Paletó e gravata podem ser levados na mochila ou em capa",
        "Sapato confortável, sapatênis ou tênis discreto durante os deslocamentos"
      ],
      women: [
        "Roupa social",
        "Não usar regata durante as visitas",
        "Sapato baixo, sapatilha ou tênis discreto",
        "Não usar salto alto"
      ]
    },
    antesEntrada: {
      men: [
        "Colocar paletó e gravata",
        "Usar sapato social. Não usar sapatênis no TSE."
      ],
      women: [
        "Manter o traje social",
        "Trocar o tênis por sapato baixo ou sapatilha, se necessário"
      ]
    },
    attention: "O traje social completo será exigido no TSE. Leve paletó, gravata e calçado social com você durante o dia."
  },
  {
    dayNum: 3,
    date: "17 de novembro",
    title: "CF-OAB, STF e retorno",
    intro: "O terceiro dia começa com o check-out do hotel. Ao sair, todos devem fazer seu check-out e levar as malas prontas para o embarque de retorno ao Rio de Janeiro, pois não voltaremos ao hotel. Como teremos visitas à OAB e ao STF, todos devem sair já com o traje social completo e permanecer com ele durante toda a programação institucional. Leve também um casaco à mão para usar no aeroporto e durante o voo de volta.",
    schedule: [
      "Hotel e check-out",
      "Catedral Metropolitana de Brasília",
      "Conselho Federal da OAB",
      "Almoço no Tia Zélia",
      "STF",
      "Aeroporto",
      "Retorno ao Rio de Janeiro"
    ],
    trajeLabel: "social completo desde a saída do hotel",
    clothes: {
      men: [
        "Terno ou paletó com calça social",
        "Camisa social",
        "Gravata",
        "Sapato social",
        "Não usar sapatênis no STF.",
        "Levar uma camisa e uma gravata extras, de preferência na bagagem de mão"
      ],
      women: [
        "Traje social completo",
        "Sapato baixo, sapatilha ou calçado formal confortável",
        "Não usar salto alto",
        "Levar uma blusa social extra, se possível"
      ]
    },
    paraTodos: [
      "Um par de tênis pode ser levado na mochila para usar depois das visitas institucionais.",
      "Levar um casaco à mão para o aeroporto e o voo de volta ao Rio."
    ],
    attention: "As malas seguirão com o grupo desde a saída do hotel. Não haverá retorno para troca de roupa ou retirada de bagagem. O tênis poderá ficar na mochila para uso depois das visitas institucionais, e o casaco deve permanecer à mão para o aeroporto e o voo."
  }
];

export const BAGAGEM_INFO = {
  franquia: {
    titulo: "Sua franquia de bagagem",
    peso: "ATÉ 10KG",
    dimensoes: "55 × 35 × 25cm",
    dimensoesSub: "Mala padrão de cabine",
    desc: "Cada participante tem direito a uma mala de até 10kg nos dois trechos (ida e volta) da viagem. A mala pode ser levada na cabine ou despachada gratuitamente no balcão. Para facilitar o embarque e deixar a cabine mais organizada, recomendamos o despacho voluntário.",
    mochilaDesc: "Você também pode levar uma mochila ou bolsa pessoal na cabine. Ela deve ser leve, compacta e caber sob o assento à sua frente."
  },
  mochilaItens: [
    "Casaco para o voo",
    "Garrafinha para água, vazia",
    "Itens indispensáveis para o dia",
    "Power bank, quando houver"
  ],
  leveComVoce: [
    "Documento físico original com foto, mesmo que use CIN Digital ou CNH Digital",
    "Celular e cabo de carregamento",
    "Medicamentos de uso pessoal",
    "Carteira, dinheiro e objetos de valor"
  ],
  atencao: "Documentos, medicamentos, eletrônicos, dinheiro, objetos de valor e power bank não devem ser colocados na mala despachada.\n\nNotebook, carregador e power bank (leve esses itens na bagagem de mão ou mochila, nunca na mala despachada. Esses itens devem permanecer com você na cabine para serem apresentados durante a inspeção de segurança por raio-X. Equipamentos com baterias de lítio e power banks não podem ser despachados).\n\nSe levar a mochila para a visita, lembre-se: na maioria dos locais haverá inspeção de segurança na entrada, com detector de metais e aparelho de raios X.",
  liquidos: [
    "Prefira embalagens pequenas e bem fechadas",
    "Coloque perfumes, cremes, xampus e outros líquidos dentro de uma necessaire ou saco vedado",
    "Evite transportar frascos soltos na mochila",
    "Produtos maiores devem seguir, de preferência, na mala principal",
    "Leve a garrafinha para água, vazia, e abasteça depois da inspeção de segurança"
  ],
  antesFechar: [
    "Pese a mala em casa e respeite o limite de 10kg",
    "Lembre-se de que rodas, alças e bolsos também contam nas dimensões",
    "Identifique a mala com nome completo e telefone",
    "Coloque também uma identificação dentro da mala",
    "Uma fita ou etiqueta visível ajuda a reconhecê-la rapidamente",
    "Leve apenas o necessário para os três dias",
    "Deixe algum espaço livre para a viagem de volta"
  ],
  recomendacaoFinal: "Recomendamos o despacho voluntário da mala de 10kg, tanto na ida quanto na volta. Cada participante será responsável por transportar e cuidar da própria bagagem durante toda a viagem."
};

export const EMBARQUE_INFO = {
  intro: "O voo de ida para Brasília será às 6h05. Como viajaremos em um grupo de aproximadamente 35 pessoas, todos deverão estar no terminal do Aeroporto Internacional do Galeão (GIG) às 3h da manhã de segunda-feira, 15 de novembro, com documento, bagagem e itens pessoais organizados. Chegar com antecedência é essencial para o check-in, o despacho das malas e a organização coletiva antes do embarque.",
  localizador: "XXXXXX",
  voos: {
    ida: {
      titulo: "IDA",
      cia: "GOL G3 1837",
      rota: "GIG 06H05 → BSB 07H55",
      data: "Segunda-feira, 15 de novembro",
      localizador: "XXXXXX"
    },
    volta: {
      titulo: "VOLTA",
      cia: "GOL G3 1838",
      rota: "BSB 21H15 → GIG 22H55",
      data: "Quarta-feira, 17 de novembro",
      localizador: "XXXXXX"
    }
  },
  antesSairCasa: [
    "Confira seu documento físico original com foto, mesmo que utilize CIN Digital ou CNH Digital",
    "Carregue completamente o celular",
    "Leve o cabo de carregamento e, se usar, o power bank na mochila",
    "Separe o cartão de embarque, quando ele for enviado",
    "Confira se a mala e a mochila estão identificadas",
    "Verifique medicamentos e itens pessoais indispensáveis",
    "Deixe um casaco à mão para o aeroporto e para o voo",
    "Não dependa apenas do celular para apresentar documentos ou informações importantes"
  ],
  noAeroporto: [
    "Permanecer junto ao grupo durante o check-in, o despacho das malas e o embarque",
    "Mantenha o documento com foto e o celular em local acessível",
    "Siga as orientações da equipe da Universo Lúdico e da Pati Tour",
    "Não se afaste sem avisar um responsável",
    "Confira o portão de embarque e fique atento às chamadas",
    "Depois de passar pela inspeção de segurança, abasteça sua garrafinha",
    "Evite compras demoradas antes do embarque"
  ],
  duranteVoo: [
    "Mantenha o celular em modo avião durante todo o voo",
    "Guarde a mala de cabine no compartimento superior",
    "A mochila ou bolsa pessoal deve ficar sob o assento à sua frente",
    "Não conte com tomada ou entrada USB disponível na aeronave",
    "Embarque com o celular carregado e leve seu próprio cabo",
    "O power bank deve permanecer na bagagem de mão, mas não deve ser utilizado ou recarregado durante o voo",
    "Mantenha documentos, medicamentos e objetos de valor com você"
  ],
  retornoRio: [
    "Na quarta-feira, o grupo seguirá das atividades diretamente para o aeroporto, sem retornar ao hotel",
    "Deixe o casaco, o documento, os medicamentos e os itens necessários para a viagem de volta na mochila",
    "Mantenha o celular carregado para o desembarque e os traslados finais",
    "Identifique e confira sua mala antes de deixar a área de retirada de bagagens",
    "Permaneça com o grupo até a orientação para os traslados de retorno a Cabo Frio e Saquarema",
    "Como a chegada ocorrerá tarde da noite, organize previamente quem acompanhará sua chegada ao destino final"
  ],
  atencaoGrupo: "ATENÇÃO: O grupo só deve se dispersar após a orientação da equipe da Universo Lúdico. No desembarque, confira seus pertences antes de seguir para o traslado."
};
