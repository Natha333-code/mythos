/* Divindades principais e emblemas de cada tradição. O emblema é o atributo pelo qual a divindade
   é reconhecida na própria tradição — nunca a imagem do deus. Ícones em assets/js/icons.js. */
window.MYTHOS_DATA.pantheon = {

  greek: {
    emblem: "coluna", emblemNote: "Coluna jônica, dos templos onde os deuses gregos eram cultuados",
    deities: [
      { name: "Zeus", role: "rei dos deuses, senhor do céu e do trovão", symbol: "o raio, forjado pelos Ciclopes", icon: "raio" },
      { name: "Atena", role: "deusa da sabedoria, da estratégia e dos ofícios", symbol: "a coruja, ave da sabedoria e emblema de Atenas", icon: "coruja" },
      { name: "Poseidon", role: "senhor dos mares, dos terremotos e dos cavalos", symbol: "o tridente, com que agita os mares e faz a terra tremer", icon: "tridente" },
      { name: "Apolo", role: "deus da música, da profecia, da luz e da cura", symbol: "a lira, presente de Hermes", icon: "lira" },
      { name: "Hermes", role: "mensageiro dos deuses e guia das almas", symbol: "o caduceu, bastão alado com duas serpentes", icon: "caduceu" },
    ],
  },

  mesopotamian: {
    emblem: "zigurate", emblemNote: "O zigurate, montanha sagrada que unia a terra ao céu",
    deities: [
      { name: "Anu", role: "deus do céu e pai dos deuses", symbol: "a coroa com chifres, sinal de divindade na arte mesopotâmica", icon: "coroa-chifres" },
      { name: "Enki (Ea)", role: "deus das águas doces, da sabedoria e da magia", symbol: "correntes de água com peixes, que jorram de seus ombros nos selos", icon: "aguas-peixe" },
      { name: "Inanna (Ishtar)", role: "deusa do amor, da guerra e do planeta Vênus", symbol: "a estrela de oito pontas, o planeta Vênus", icon: "estrela-8" },
      { name: "Utu (Shamash)", role: "deus do sol e da justiça", symbol: "o disco solar com raios retos e ondulados", icon: "disco-solar" },
      { name: "Marduk", role: "protetor da Babilônia e rei dos deuses no Enuma Elish", symbol: "a pá (marru), ligada à agricultura e aos canais", icon: "marru" },
    ],
  },

  norse: {
    emblem: "yggdrasil", emblemNote: "Yggdrasil, a árvore que liga os nove mundos",
    deities: [
      { name: "Odin", role: "pai de todos, deus da sabedoria, da poesia e da guerra", symbol: "a lança Gungnir, que segundo Snorri nunca se detém no golpe", icon: "lanca-runas" },
      { name: "Thor", role: "deus do trovão e protetor de Midgard", symbol: "o martelo Mjölnir, que sempre volta à sua mão", icon: "mjolnir" },
      { name: "Freyja", role: "deusa do amor, da fertilidade e da magia", symbol: "o colar Brísingamen, forjado por quatro anões", icon: "colar" },
      { name: "Tyr", role: "deus da guerra e da justiça", symbol: "a runa Tiwaz (ᛏ), que leva o seu nome", icon: "tiwaz" },
      { name: "Loki", role: "trapaceiro e mudador de formas", symbol: "a chama — associação tardia e debatida, vinda da confusão com Logi, o fogo personificado", icon: "chama" },
    ],
  },

  egyptian: {
    emblem: "ankh", emblemNote: "O ankh, hieróglifo da vida",
    deities: [
      { name: "Rá", role: "deus do sol e criador", symbol: "o disco solar alado com as serpentes uraeus, emblema solar ligado a Rá e a Hórus", icon: "disco-uraeus" },
      { name: "Osíris", role: "senhor dos mortos e do renascimento", symbol: "o cajado e o mangual, insígnias da realeza", icon: "cajado-mangual" },
      { name: "Ísis", role: "deusa da magia e da maternidade", symbol: "o trono, hieróglifo que escreve o seu nome", icon: "trono" },
      { name: "Hórus", role: "deus do céu e da realeza", symbol: "o olho wedjat, restaurado após a luta contra Set", icon: "wedjat" },
      { name: "Ma'at", role: "deusa da verdade, da justiça e da ordem cósmica", symbol: "a pena de avestruz usada na pesagem do coração", icon: "pena" },
    ],
  },

  celtic: {
    emblem: "triskele", emblemNote: "O triskele, espiral tríplice presente na arte celta",
    deities: [
      { name: "Dagda", role: "o 'deus bom', pai dos Tuatha Dé Danann", symbol: "o caldeirão do qual ninguém saía com fome", icon: "caldeirao" },
      { name: "Lugh", role: "mestre de todas as artes", symbol: "a lança que garantia a vitória, um dos quatro tesouros", icon: "lanca" },
      { name: "Morrígan", role: "deusa da guerra, do destino e da soberania", symbol: "o corvo, forma em que aparece nos campos de batalha", icon: "corvo" },
      { name: "Brigid", role: "deusa da poesia, da cura e da forja", symbol: "a cruz de Brígida, trançada com juncos no início da primavera — costume ligado à santa homônima, que muitos veem como herdeira da deusa", icon: "cruz-brigid" },
      { name: "Manannán mac Lir", role: "senhor do mar e guardião do Outro Mundo", symbol: "as ondas, que ele cavalga como se fossem planícies", icon: "ondas" },
    ],
  },

  hindu: {
    emblem: "lotus", emblemNote: "O lótus, que nasce na lama e floresce puro",
    deities: [
      { name: "Brahma", role: "o criador", symbol: "o kamandalu, pote de água dos ascetas", icon: "kamandalu" },
      { name: "Vishnu", role: "o preservador", symbol: "o Sudarshana chakra, disco giratório", icon: "chakra" },
      { name: "Shiva", role: "o destruidor e transformador", symbol: "o tridente (trishula) com o tambor damaru", icon: "trishula" },
      { name: "Lakshmi", role: "deusa da prosperidade e da fortuna", symbol: "o lótus, sobre o qual se senta", icon: "lotus" },
      { name: "Krishna", role: "oitavo avatar de Vishnu", symbol: "a flauta com que encantava os pastores de Vrindavan", icon: "flauta" },
    ],
  },

  japanese: {
    emblem: "torii", emblemNote: "O torii, portal que marca a entrada de um santuário xintoísta",
    deities: [
      { name: "Amaterasu", role: "deusa do sol", symbol: "o espelho Yata-no-Kagami, que a atraiu para fora da caverna", icon: "espelho" },
      { name: "Susanoo", role: "deus das tempestades e do mar", symbol: "a espada encontrada na cauda de Yamata no Orochi", icon: "espada" },
      { name: "Tsukuyomi", role: "deus da lua", symbol: "a própria lua — as fontes antigas não lhe dão um atributo fixo", icon: "lua-crescente" },
      { name: "Izanagi e Izanami", role: "casal criador das ilhas do Japão", symbol: "a lança celeste Ame-no-Nuboko, de cuja ponta pingou a primeira ilha, Onogoro", icon: "lanca-joias" },
      { name: "Ninigi", role: "neto de Amaterasu, ancestral dos imperadores", symbol: "a joia Yasakani-no-Magatama, um dos três tesouros imperiais", icon: "magatama" },
    ],
  },

  chinese: {
    emblem: "yinyang", emblemNote: "O taijitu (yin-yang), equilíbrio de forças complementares",
    deities: [
      { name: "Pangu", role: "gigante primordial", symbol: "o machado com que, em representações tardias, separa o céu da terra", icon: "machado" },
      { name: "Nüwa", role: "criadora da humanidade e reparadora do céu", symbol: "o compasso, que segura nos relevos da dinastia Han", icon: "compasso" },
      { name: "Fuxi", role: "primeiro dos soberanos lendários", symbol: "os trigramas (bagua) que ele teria criado", icon: "trigramas" },
      { name: "Imperador de Jade", role: "governante supremo da corte celestial", symbol: "o hu, tábua cerimonial que segura nas imagens, como um imperador em audiência", icon: "hu" },
      { name: "Hou Yi", role: "o arqueiro que derrubou nove sóis", symbol: "o arco vermelho dado por Di Jun", icon: "arco" },
    ],
  },

  african: {
    emblem: "buzio", emblemNote: "O búzio, usado na adivinhação e nos fios de contas dos orixás",
    deities: [
      { name: "Exu", role: "orixá dos caminhos e da comunicação", symbol: "a encruzilhada, onde todos os caminhos se cruzam", icon: "encruzilhada" },
      { name: "Ogum", role: "orixá do ferro, da guerra e da tecnologia", symbol: "o facão e as ferramentas de ferro com que abriu os caminhos", icon: "facao" },
      { name: "Xangô", role: "orixá do trovão e da justiça", symbol: "o oxé, machado de dupla lâmina", icon: "oxe" },
      { name: "Oxum", role: "orixá das águas doces, do amor e da fertilidade", symbol: "o abebé, leque-espelho dourado", icon: "abebe" },
      { name: "Oxóssi", role: "orixá da caça e da fartura", symbol: "o ofá, arco e flecha", icon: "ofa" },
      { name: "Iemanjá", role: "mãe das águas e de muitos orixás", symbol: "as ondas do rio e do mar", icon: "ondas" },
    ],
  },

  mesoamerican: {
    emblem: "pedra-do-sol", emblemNote: "A Pedra do Sol asteca, com o sol atual e as eras do mundo",
    deities: [
      { name: "Quetzalcóatl / Kukulkán", role: "a serpente emplumada, deus do vento e do saber", symbol: "a serpente coberta de penas de quetzal", icon: "serpente-emplumada" },
      { name: "Tezcatlipoca", role: "senhor da noite e do destino (asteca)", symbol: "o espelho de obsidiana fumegante que dá nome ao deus", icon: "espelho-fumegante" },
      { name: "Huitzilopochtli", role: "deus asteca da guerra e do sol", symbol: "o escudo e os dardos com que aparece nos códices", icon: "escudo-flechas" },
      { name: "Tlaloc", role: "deus asteca da chuva e da fertilidade", symbol: "as nuvens e a chuva que ele dá ou nega", icon: "chuva" },
      { name: "Hunahpú e Xbalanqué", role: "os gêmeos heróis do Popol Vuh (maia)", symbol: "a bola de borracha e o aro do jogo de bola", icon: "bola" },
    ],
  },
};
