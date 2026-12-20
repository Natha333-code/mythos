/* Linha do tempo comparativa — períodos e marcos de cada tradição.
   year: posição no eixo (negativo = a.C.); when: data exibida, com "c." quando aproximada. */
window.MYTHOS_DATA.timeline = {

  greek: {
    span: { from: -1600, to: 392, fromLabel: "c. 1600 a.C. (Grécia micênica)", toLabel: "392 d.C. (proibição dos cultos pagãos)" },
    events: [
      { year: -1400, when: "c. 1400–1200 a.C.", text: "Tábuas micênicas em Linear B já citam Zeus, Hera e Poseidon." },
      { year: -750, when: "c. 750 a.C.", text: "Os poemas homéricos, Ilíada e Odisseia, ganham forma.", story: "aquiles-e-a-guerra-de-troia" },
      { year: -700, when: "c. 700 a.C.", text: "Hesíodo compõe a Teogonia e Os Trabalhos e os Dias.", story: "prometeu-rouba-o-fogo" },
      { year: -429, when: "c. 429 a.C.", text: "Sófocles leva Édipo Rei ao teatro de Atenas.", story: "edipo" },
      { year: 8, when: "c. 8 d.C.", text: "Ovídio conclui as Metamorfoses, que levam os mitos gregos a Roma.", story: "narciso-e-eco" },
      { year: 392, when: "391–392 d.C.", text: "Decretos do imperador Teodósio proíbem os cultos pagãos." },
    ],
  },

  mesopotamian: {
    span: { from: -3500, to: 75, fromLabel: "c. 3500 a.C. (cidades sumérias)", toLabel: "c. 75 d.C. (últimos textos cuneiformes)" },
    events: [
      { year: -3200, when: "c. 3200 a.C.", text: "A escrita cuneiforme surge em Uruk." },
      { year: -2334, when: "c. 2334 a.C.", text: "Sargão funda o Império Acádio.", story: "sargao-de-acadia" },
      { year: -2100, when: "c. 2100 a.C.", text: "Ur-Nammu ergue o grande zigurate de Ur.", story: "o-zigurate" },
      { year: -2000, when: "c. 2100–2000 a.C.", text: "Primeiros poemas sumérios sobre Gilgamesh.", story: "epopeia-de-gilgamesh" },
      { year: -1700, when: "c. 1700 a.C.", text: "O poema de Atrahasis registra o dilúvio.", story: "o-diluvio" },
      { year: -1100, when: "c. séc. XII a.C.", text: "O Enuma Elish exalta Marduk como rei dos deuses.", story: "enuma-elish" },
      { year: 75, when: "c. 75 d.C.", text: "Último texto cuneiforme datado que se conhece." },
    ],
  },

  norse: {
    span: { from: 150, to: 1100, fromLabel: "c. séc. II (primeiras runas)", toLabel: "c. 1100 (cristianização da Escandinávia)", fuzzyStart: true },
    events: [
      { year: 150, when: "c. séc. II", text: "As primeiras inscrições rúnicas aparecem na Escandinávia." },
      { year: 793, when: "793", text: "O ataque ao mosteiro de Lindisfarne marca o início da Era Viking." },
      { year: 1000, when: "c. 1000", text: "A Islândia adota o cristianismo por decisão de sua assembleia, o Althing." },
      { year: 1220, when: "c. 1220", text: "Snorri Sturluson escreve a Edda em Prosa.", story: "criacao-do-mundo" },
      { year: 1270, when: "c. 1270", text: "O Codex Regius reúne os poemas da Edda Poética.", story: "ragnarok" },
    ],
  },

  egyptian: {
    span: { from: -3100, to: 537, fromLabel: "c. 3100 a.C. (unificação do Egito)", toLabel: "c. 537 d.C. (fechamento do templo de Filas)" },
    events: [
      { year: -3100, when: "c. 3100 a.C.", text: "O Alto e o Baixo Egito são unificados sob um único rei." },
      { year: -2400, when: "c. 2400 a.C.", text: "Os Textos das Pirâmides, os escritos religiosos mais antigos do Egito.", story: "a-colina-primordial" },
      { year: -1900, when: "c. 1900 a.C.", text: "O Conto do Náufrago é escrito no Império Médio.", story: "o-conto-do-naufrago" },
      { year: -1550, when: "c. 1550 a.C.", text: "O Livro dos Mortos se difunde no Império Novo.", story: "a-pesagem-do-coracao" },
      { year: -1160, when: "c. 1160 a.C.", text: "Um papiro registra a disputa entre Hórus e Set.", story: "horus-contra-set" },
      { year: -700, when: "c. 700 a.C.", text: "A Pedra de Shabaka preserva a teologia de Mênfis.", story: "ptah-cria-pela-palavra" },
      { year: 100, when: "c. 100 d.C.", text: "Plutarco escreve Sobre Ísis e Osíris.", story: "o-assassinato-de-osiris" },
      { year: 537, when: "c. 537 d.C.", text: "O templo de Ísis em Filas, último grande santuário, é fechado." },
    ],
  },

  celtic: {
    span: { from: -800, to: 500, fromLabel: "c. 800 a.C. (cultura de Hallstatt)", toLabel: "c. séc. V–VI (cristianização da Irlanda)", fuzzyStart: true },
    events: [
      { year: -800, when: "c. 800 a.C.", text: "A cultura de Hallstatt, berço da Europa celta, se espalha pela Europa central." },
      { year: -52, when: "c. 52 a.C.", text: "Júlio César descreve os druidas em A Guerra das Gálias." },
      { year: 432, when: "trad. 432", text: "Data tradicional da missão de São Patrício na Irlanda.", story: "os-filhos-de-lir" },
      { year: 1060, when: "séc. XI", text: "O Livro das Invasões (Lebor Gabála Érenn) é compilado.", story: "a-chegada-dos-tuatha-de-danann" },
      { year: 1100, when: "c. 1100", text: "O Livro da Vaca Parda preserva o Táin Bó Cúailnge.", story: "o-roubo-do-gado-de-cooley" },
      { year: 1350, when: "c. 1350", text: "O Livro Branco de Rhydderch preserva os Quatro Ramos do Mabinogi.", story: "pwyll-e-o-rei-de-annwn" },
    ],
  },

  hindu: {
    span: { from: -1500, to: 2026, fromLabel: "c. 1500 a.C. (período védico)", toLabel: "hoje — tradição viva", living: true },
    events: [
      { year: -1500, when: "c. 1500–1200 a.C.", text: "Os hinos do Rig Veda começam a ser compostos.", story: "indra-e-vritra" },
      { year: -1000, when: "c. 1000 a.C.", text: "O Purusha Sukta, entre os hinos mais tardios do Rig Veda.", story: "o-sacrificio-de-purusha" },
      { year: -400, when: "c. 400 a.C.–400 d.C.", text: "O Mahabharata ganha sua forma escrita.", story: "savitri-e-yama" },
      { year: -300, when: "c. séc. V–I a.C.", text: "O Ramayana é atribuído ao sábio Valmiki.", story: "rama-e-o-resgate-de-sita" },
      { year: 300, when: "c. 300–1000 d.C.", text: "Período de composição dos grandes Puranas.", story: "o-lotus-do-umbigo-de-vishnu" },
      { year: 500, when: "c. séc. V–VI", text: "O Devi Mahatmya celebra a vitória de Durga.", story: "durga-e-mahishasura" },
      { year: 2026, when: "hoje", text: "Tradição viva, praticada por mais de um bilhão de pessoas." },
    ],
  },

  japanese: {
    span: { from: 250, to: 2026, fromLabel: "c. 250 (período Kofun)", toLabel: "hoje — xintoísmo vivo", living: true, fuzzyStart: true },
    events: [
      { year: 250, when: "c. 250–538", text: "Período Kofun: grandes túmulos dos governantes de Yamato." },
      { year: 538, when: "538 ou 552", text: "O budismo chega ao Japão vindo da Coreia." },
      { year: 690, when: "690", text: "Primeira reconstrução ritual do Santuário de Ise, dedicado a Amaterasu.", story: "amaterasu-na-caverna" },
      { year: 712, when: "712", text: "O Kojiki é apresentado à corte imperial.", story: "izanagi-e-izanami-criam-as-ilhas" },
      { year: 720, when: "720", text: "O Nihon Shoki é concluído.", story: "tsukuyomi-e-uke-mochi" },
      { year: 2026, when: "hoje", text: "Milhares de santuários xintoístas seguem ativos em todo o Japão." },
    ],
  },

  chinese: {
    span: { from: -1600, to: 2026, fromLabel: "c. 1600 a.C. (dinastia Shang)", toLabel: "hoje — religião popular viva", living: true },
    events: [
      { year: -1250, when: "c. 1250 a.C.", text: "Ossos oraculares da dinastia Shang registram consultas aos ancestrais e espíritos." },
      { year: -300, when: "c. séc. IV–I a.C.", text: "O Clássico das Montanhas e dos Mares começa a ser compilado.", story: "kuafu-persegue-o-sol" },
      { year: -139, when: "139 a.C.", text: "O Huainanzi é apresentado à corte Han.", story: "nuwa-repara-o-ceu" },
      { year: -94, when: "c. 94 a.C.", text: "Sima Qian conclui os Registros do Historiador, com os imperadores lendários.", story: "gun-e-yu-domam-o-diluvio" },
      { year: 250, when: "séc. III", text: "O mito de Pangu aparece pela primeira vez por escrito.", story: "pangu-separa-o-ceu-e-a-terra" },
      { year: 1592, when: "1592", text: "É publicada a Jornada ao Oeste, com o Rei Macaco.", story: "sun-wukong-desafia-o-ceu" },
    ],
  },

  african: {
    span: { from: 1000, to: 2026, fromLabel: "origens orais mais antigas; Ifé em destaque a partir do séc. XI", toLabel: "hoje — tradição viva na África e nas Américas", living: true, fuzzyStart: true },
    events: [
      { year: 1100, when: "c. séc. XII–XV", text: "Apogeu de Ifé, com suas célebres cabeças de bronze e terracota.", story: "a-criacao-da-terra-em-ife" },
      { year: 1500, when: "c. séc. XIV–XVII", text: "Ascensão do Império de Oyó.", story: "xango-rei-de-oyo" },
      { year: 1830, when: "c. 1830", text: "Fundação da Casa Branca do Engenho Velho, em Salvador, um dos terreiros de Candomblé mais antigos do Brasil.", story: "iemanja-e-o-rio" },
      { year: 2005, when: "2005", text: "O Bosque Sagrado de Osun-Osogbo torna-se Patrimônio Mundial da UNESCO.", story: "oxum-e-o-conselho-dos-orixas" },
      { year: 2008, when: "2005/2008", text: "O sistema de adivinhação de Ifá é reconhecido como Patrimônio Imaterial da Humanidade.", story: "ori-a-escolha-da-cabeca" },
    ],
  },

  mesoamerican: {
    span: { from: -2000, to: 1521, fromLabel: "c. 2000 a.C. (primeiras aldeias agrícolas)", toLabel: "1521 (queda de Tenochtitlan)" },
    events: [
      { year: -1200, when: "c. 1200 a.C.", text: "Florescem os olmecas, a 'cultura-mãe' da Mesoamérica." },
      { year: 100, when: "c. séc. I–II", text: "Teotihuacan ergue as Pirâmides do Sol e da Lua.", story: "nanahuatzin-e-tecciztecatl" },
      { year: 250, when: "c. 250–900", text: "Período Clássico maia." },
      { year: 950, when: "c. 950–1150", text: "Apogeu de Tula, capital lendária dos toltecas.", story: "a-queda-de-quetzalcoatl" },
      { year: 1325, when: "c. 1325", text: "Os mexicas fundam Tenochtitlan.", story: "a-fundacao-de-tenochtitlan" },
      { year: 1502, when: "c. 1502–1521", text: "É esculpida a Pedra do Sol.", story: "os-cinco-sois" },
      { year: 1555, when: "c. 1554–1558", text: "O Popol Vuh é escrito em k'iche' com letras latinas.", story: "a-criacao-no-popol-vuh" },
      { year: 1978, when: "1978", text: "Operários encontram a pedra de Coyolxauhqui ao pé do Templo Mayor.", story: "o-nascimento-de-huitzilopochtli" },
    ],
  },
};
