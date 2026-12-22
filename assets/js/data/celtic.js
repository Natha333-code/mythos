/* Celta — textos originais escritos a partir de pesquisa factual. */
window.MYTHOS_DATA.mythologies.celtic = {
  code: "CE", name: "Celta", region: "Irlanda, Escócia, Gales e Bretanha", era: "Tradição oral, registrada a partir do séc. VIII d.C.",
  color: "var(--c-celtic)", lat: 53.3, lon: -7.9,
  complete: true,
  tagline: "Espíritos da floresta e heróis de outro mundo",
  supreme: { name: "Dagda", note: "o 'deus bom', pai dos Tuatha Dé Danann, senhor da abundância, da sabedoria e do caldeirão inesgotável" },
  creationTheme: "Não há um relato de criação do mundo: a Irlanda é ocupada por sucessivas ondas de povos míticos, até a chegada dos Tuatha Dé Danann e, depois, dos humanos.",
  afterlife: "O Outro Mundo — reinos de juventude eterna como Tír na nÓg, acessíveis por montes encantados, lagos e névoa.",
  summary: "Os antigos celtas confiavam suas histórias à memória dos druidas e dos bardos, e quase nada escreveram. O que chegou até nós foi registrado séculos depois por monges cristãos na Irlanda e no País de Gales — por isso deuses aparecem muitas vezes como reis e heróis de um passado remoto. Nessas narrativas, os luminosos Tuatha Dé Danann disputam a Irlanda com os sombrios fomorianos, heróis como Cú Chulainn e Fionn mac Cumhaill realizam façanhas impossíveis, e o Outro Mundo está sempre a um passo, do outro lado de um monte ou da névoa.",
  deities: [
    { name: "Dagda", role: "pai-deus, senhor da abundância e da sabedoria" },
    { name: "Morrígan", role: "deusa da guerra, do destino e da soberania" },
    { name: "Lugh", role: "deus multifacetado, mestre de todas as artes" },
  ],
  genealogy: [
    { parents: "Danu (mãe ancestral)", children: ["Os Tuatha Dé Danann"] },
    { parents: "Dagda", children: ["Brigid", "Bodb Dearg", "Cermait"] },
    { parents: "Dagda & Boann", children: ["Aengus Óg"] },
    { parents: "Balor (fomoriano)", children: ["Ethniu"] },
    { parents: "Cian & Ethniu", children: ["Lugh"] },
    { parents: "Lugh & Deichtine", children: ["Cú Chulainn"] },
    { parents: "Ler (deus do mar)", children: ["Manannán mac Lir"] },
    { parents: "Lir & Aobh", children: ["Fionnuala", "Aodh", "Fiachra", "Conn"] },
    { parents: "Dôn (tradição galesa)", children: ["Gwydion", "Arianrhod", "Gilfaethwy"] },
    { parents: "Arianrhod", children: ["Lleu Llaw Gyffes"] },
  ],
  stories: [
    {
      slug: "a-chegada-dos-tuatha-de-danann", title: "A Chegada dos Tuatha Dé Danann",
      hook: "Envoltos em névoa, os deuses desembarcam na Irlanda trazendo quatro tesouros mágicos.",
      tags: ["Origem", "Tesouros", "Invasão"],
      body: [
        "O 'Livro das Invasões' (Lebor Gabála Érenn), compilado no século XI, conta que a Irlanda foi ocupada por uma sucessão de povos: alguns morreram de peste, outros foram expulsos. Os penúltimos a chegar foram os Tuatha Dé Danann, 'o povo da deusa Danu', mestres da magia, da poesia e de todos os ofícios.",
        "Eles vieram de quatro cidades no norte do mundo, onde aprenderam suas artes, e chegaram envoltos em nuvens escuras, pousando nas montanhas do oeste — em algumas versões, queimaram os próprios navios para que ninguém pensasse em voltar.",
        "Trouxeram quatro tesouros: a Lia Fáil, a Pedra do Destino, que gritava sob o verdadeiro rei da Irlanda; a lança de Lugh, que garantia a vitória; a espada de Nuada, da qual ninguém escapava; e o caldeirão do Dagda, do qual ninguém saía com fome. A Lia Fáil, dizem, ainda está na colina de Tara.",
      ],
    },
    {
      slug: "nuada-e-a-mao-de-prata", title: "Nuada e a Mão de Prata",
      hook: "O rei dos deuses perde a mão em batalha — e, com ela, o direito de reinar.",
      tags: ["Realeza", "Guerra", "Cura"],
      body: [
        "Ao chegar, os Tuatha Dé Danann enfrentaram os Fir Bolg, que governavam a Irlanda, na Primeira Batalha de Mag Tuired. Venceram, mas seu rei, Nuada, teve o braço decepado em combate. Pela lei antiga, um rei precisava ter o corpo perfeito, e Nuada teve de abdicar.",
        "O trono passou para Bres, filho de um rei fomoriano com uma mulher dos Tuatha Dé. Bres foi um governante mesquinho: impôs tributos pesados, pôs o Dagda para cavar fortalezas e deixou os convidados de sua mesa sem comida, o que era uma vergonha imperdoável. Um poeta o satirizou, e sua autoridade se desfez.",
        "Enquanto isso, o médico Dian Cécht fez para Nuada uma mão de prata que se movia como uma de verdade — daí o nome Nuada Airgetlám, 'mão de prata'. Seu filho Miach fez ainda melhor e regenerou a mão de carne. Curado, Nuada voltou ao trono, e Bres foi buscar ajuda junto aos fomorianos para retomá-lo.",
      ],
    },
    {
      slug: "lugh-nos-portoes-de-tara", title: "Lugh nos Portões de Tara",
      hook: "Barrado na entrada, um jovem desconhecido prova que domina sozinho todas as artes.",
      tags: ["Sabedoria", "Talento", "Realeza"],
      body: [
        "Enquanto Nuada celebrava um banquete em Tara, um jovem guerreiro chegou aos portões e pediu para entrar. O porteiro explicou a regra: só entrava quem dominasse uma arte que ninguém mais na corte possuísse.",
        "O jovem, Lugh, ofereceu-se como carpinteiro — já havia um. Como ferreiro — também havia. Como guerreiro, harpista, herói, poeta, historiador, feiticeiro, médico, copeiro e artesão do bronze — e para cada ofício havia alguém. Então Lugh perguntou: 'E há alguém que domine todas essas artes ao mesmo tempo?'. Não havia, e ele entrou.",
        "Lá dentro, ganhou todas as partidas de xadrez. O campeão Ogma, para desafiá-lo, atirou para fora do salão uma pedra que exigia oitenta juntas de bois para ser movida, e Lugh a lançou de volta ao lugar. Tocou a harpa de modo a fazer a corte chorar, rir e dormir. Nuada, reconhecendo seu talento, entregou-lhe o comando na guerra contra os fomorianos. Ele ficou conhecido como Samildánach, 'o hábil em todas as artes'.",
      ],
    },
    {
      slug: "a-segunda-batalha-de-mag-tuired", title: "A Segunda Batalha de Mag Tuired",
      hook: "Um olho capaz de matar exércitos inteiros, e um neto com uma funda.",
      tags: ["Guerra", "Profecia", "Heroísmo"],
      body: [
        "A grande batalha entre os Tuatha Dé Danann e os fomorianos foi preparada com magia: os ferreiros fabricavam lanças em três golpes de martelo, os médicos tinham uma fonte que curava os feridos durante a noite, e a Morrígan prometeu ao Dagda o sangue do rei inimigo.",
        "O maior perigo era Balor, rei dos fomorianos, que tinha um olho venenoso: sempre fechado, precisava de quatro homens para levantar a pálpebra, e tudo o que esse olho fitasse morria. Uma profecia dizia que Balor seria morto pelo próprio neto — e o neto era Lugh, filho de sua filha Ethniu.",
        "Na batalha, Nuada morreu pelas mãos de Balor. Quando a pálpebra do gigante se ergueu de novo, Lugh lançou com sua funda uma pedra que atravessou o olho e saiu pela nuca, de modo que o olhar mortal se voltou contra o próprio exército fomoriano. Os fomorianos foram expulsos da Irlanda para sempre, e Lugh tornou-se rei.",
      ],
    },
    {
      slug: "o-mingau-do-dagda", title: "O Mingau do Dagda",
      hook: "Para zombar do deus faminto, os fomorianos lhe servem um buraco cheio de mingau — e ele come tudo.",
      tags: ["Humor", "Abundância", "Provação"],
      body: [
        "Antes da batalha, Lugh enviou o Dagda ao acampamento dos fomorianos para ganhar tempo. Sabendo que o deus adorava mingau, os inimigos resolveram humilhá-lo: encheram seu enorme caldeirão com oitenta medidas de leite, farinha e gordura, juntaram cabras, ovelhas e porcos inteiros, cozinharam tudo e despejaram num buraco no chão.",
        "Disseram que, se ele não comesse tudo, seria morto. O Dagda pegou sua concha — tão grande que caberiam nela um homem e uma mulher deitados — e comeu até raspar o fundo do buraco com os dedos. Depois, de barriga estufada, adormeceu.",
        "A cena, descrita com humor no texto medieval, mostra o Dagda como uma figura ambígua: imensamente poderoso e sábio, dono de uma clava que matava com uma ponta e ressuscitava com a outra e de uma harpa que comandava as estações — mas também glutão e um tanto cômico. Era o 'deus bom' no sentido de 'bom em tudo'.",
      ],
    },
    {
      slug: "o-sonho-de-aengus", title: "O Sonho de Aengus",
      hook: "O deus do amor se apaixona por uma moça que só existe em seus sonhos — e a encontra transformada em cisne.",
      tags: ["Amor", "Sonho", "Transformação"],
      body: [
        "Aengus Óg, filho do Dagda e de Boann e deus da juventude e do amor, começou a receber todas as noites a visita de uma moça belíssima, que aparecia em seus sonhos e desaparecia ao amanhecer. Após um ano, Aengus adoeceu de amor e ninguém sabia o motivo.",
        "Seus pais procuraram a moça por toda a Irlanda. Depois de mais um ano, descobriram que ela se chamava Caer Ibormeith e vivia sob um encanto: passava um ano na forma humana e o ano seguinte na forma de cisne, junto com cento e cinquenta companheiras, num lago.",
        "No dia de Samhain, quando ela assumia a forma de ave, Aengus foi ao lago e chamou por ela. Caer aceitou ser sua esposa se ele também se tornasse cisne. Aengus se transformou, os dois voaram juntos três vezes ao redor do lago e seguiram para o palácio de Brú na Bóinne — o monumento de Newgrange. Seu canto fez todos que o ouviram dormirem por três dias.",
      ],
    },
    {
      slug: "os-filhos-de-lir", title: "Os Filhos de Lir",
      hook: "Quatro irmãos transformados em cisnes pela madrasta ciumenta passam novecentos anos nas águas.",
      tags: ["Maldição", "Família", "Tragédia"],
      body: [
        "Lir, um dos Tuatha Dé Danann, tinha quatro filhos — Fionnuala, Aodh e os gêmeos Fiachra e Conn —, a quem amava acima de tudo. Quando a mãe deles morreu, Lir casou-se com a irmã dela, Aoife, que logo passou a sentir ciúmes do carinho do marido pelos enteados.",
        "Numa viagem, Aoife levou as crianças a um lago e, com uma varinha mágica, transformou-as em cisnes. Condenou-os a passar trezentos anos no lago Derravaragh, trezentos no estreito gelado de Moyle e trezentos no mar de Erris. Deixou-lhes apenas a voz humana e um canto tão belo que acalmava quem o ouvisse. Ao saber, o pai adotivo dela, o rei Bodb Dearg, transformou Aoife num demônio do ar.",
        "Os cisnes suportaram tempestades e frio, com Fionnuala protegendo os irmãos sob as asas. Quando o encanto terminou, a Irlanda já era cristã e os Tuatha Dé haviam desaparecido. Ao ouvirem um sino de igreja e retomarem a forma humana, eram anciãos de novecentos anos; foram batizados pouco antes de morrer.",
      ],
    },
    {
      slug: "como-cu-chulainn-ganhou-o-nome", title: "Como Cú Chulainn Ganhou o Nome",
      hook: "Um menino mata o cão de guarda de um ferreiro — e se oferece para ocupar seu lugar.",
      tags: ["Heroísmo", "Juventude", "Honra"],
      body: [
        "O maior herói do Ulster nasceu com o nome de Sétanta, filho de Deichtine e, segundo a lenda, do próprio Lugh. Ainda criança, foi viver na corte do rei Conchobar, onde vencia sozinho dezenas de meninos nos jogos de hurling.",
        "Certo dia, Conchobar foi a um banquete na casa de Culann, o ferreiro, e convidou o menino, que prometeu ir depois de terminar a partida. Esquecendo-se dele, o rei disse ao anfitrião que todos já tinham chegado, e Culann soltou seu cão de guarda, uma fera com a força de cem.",
        "Quando Sétanta chegou, o cão avançou sobre ele, e o menino o matou — lançando-lhe a bola de hurling na garganta, em algumas versões. Culann lamentou a perda do protetor de sua casa, e Sétanta se ofereceu para servir de cão de guarda até que um filhote fosse criado. Passou então a ser chamado Cú Chulainn, 'o Cão de Culann'.",
      ],
    },
    {
      slug: "cu-chulainn-e-a-morrigan", title: "Cú Chulainn e a Morrígan",
      hook: "O herói rejeita a deusa da guerra — e ela o acompanha até o último instante de sua vida.",
      tags: ["Destino", "Guerra", "Deusa"],
      body: [
        "A Morrígan, deusa da guerra, do destino e da soberania, costumava aparecer como uma corva sobre os campos de batalha. Durante as guerras do Ulster, ela se apresentou a Cú Chulainn como uma bela mulher e lhe ofereceu seu amor e sua ajuda. Ocupado com a guerra, o herói a dispensou com rispidez.",
        "Ofendida, a deusa o atacou enquanto ele lutava num vau de rio: primeiro como uma enguia que se enroscou em suas pernas, depois como uma loba que espantou o gado contra ele, e por fim como uma novilha à frente de uma manada. Cú Chulainn a feriu nas três formas. Mais tarde, ela apareceu como uma velha ordenhando uma vaca, e o herói, sedento, abençoou-a por cada gole de leite, curando-a sem saber.",
        "Anos depois, a caminho de sua última batalha, Cú Chulainn viu uma mulher lavando no rio uma armadura ensanguentada — a sua. Mortalmente ferido, amarrou-se a uma pedra para morrer de pé. Os inimigos só ousaram se aproximar quando uma corva pousou em seu ombro: era a Morrígan, anunciando que o herói estava morto.",
      ],
    },
    {
      slug: "o-roubo-do-gado-de-cooley", title: "O Roubo do Gado de Cooley",
      hook: "Uma rainha invade o Ulster para roubar um touro — e um único jovem detém seu exército.",
      tags: ["Épico", "Guerra", "Amizade"],
      body: [
        "O Táin Bó Cúailnge, o grande épico irlandês, começa com uma discussão de travesseiro: a rainha Medb de Connacht e seu marido, Ailill, comparavam suas riquezas e descobriram que ele tinha um touro magnífico que ela não podia igualar. Medb decidiu então tomar à força o Donn Cúailnge, o Touro Marrom de Cooley, no Ulster.",
        "Por uma antiga maldição, os guerreiros do Ulster caíram numa fraqueza misteriosa justamente quando o exército de Medb invadiu. Só Cú Chulainn, de dezessete anos, não foi afetado. Sozinho, defendeu a fronteira por meses, exigindo combate singular nos vaus dos rios e vencendo campeão após campeão.",
        "O duelo mais doloroso foi contra Ferdiad, seu irmão de criação, a quem Medb convenceu a lutar. Nas primeiras noites, os dois ainda dividiam remédios e comida; na terceira, separaram-se em silêncio. No quarto dia, Cú Chulainn o matou e chorou sobre seu corpo. No fim, o touro marrom enfrentou o touro de Ailill, despedaçou-o, voltou para casa e morreu com o coração partido — e a guerra não deu a ninguém o que buscava.",
      ],
    },
    {
      slug: "fionn-e-o-salmao-da-sabedoria", title: "Fionn e o Salmão da Sabedoria",
      hook: "Um poeta espera sete anos para pescar o peixe que contém todo o conhecimento — e o aprendiz prova primeiro.",
      tags: ["Sabedoria", "Juventude", "Destino"],
      body: [
        "Num lago à beira do rio Boyne vivia um salmão que comera as nove avelãs caídas da árvore da sabedoria; quem comesse sua carne receberia todo o conhecimento do mundo. O poeta Finnegas passou sete anos tentando pescá-lo, pois uma profecia dizia que um homem chamado Fionn comeria o peixe.",
        "Quando finalmente o pescou, Finnegas pediu a seu jovem aprendiz, Deimne, que o assasse, mas que não provasse nem um pedaço. Enquanto virava o peixe, o rapaz queimou o polegar numa bolha da pele e, por reflexo, levou o dedo à boca.",
        "Ao ver o brilho nos olhos do jovem, Finnegas perguntou se ele havia comido o salmão. Deimne contou o que acontecera; o poeta perguntou seu nome e, ao ouvir que também o chamavam de Fionn, 'o louro', entendeu que a profecia se cumprira e lhe deu o peixe inteiro. Daí em diante, bastava a Fionn mac Cumhaill pôr o polegar na boca para saber o que precisava. Ele se tornou o líder dos Fianna, o lendário bando de guerreiros.",
      ],
    },
    {
      slug: "oisin-em-tir-na-nog", title: "Oisín em Tír na nÓg",
      hook: "Três anos na Terra da Juventude — e trezentos na Irlanda.",
      tags: ["Outro Mundo", "Tempo", "Amor"],
      body: [
        "Oisín, filho de Fionn e o maior poeta dos Fianna, estava caçando quando surgiu do mar uma mulher de cabelos dourados num cavalo branco: Niamh, filha do rei de Tír na nÓg, a Terra da Juventude. Ela o convidou a segui-la até seu reino, onde ninguém envelhece, adoece ou sente tristeza.",
        "Oisín partiu com ela pelo mar e viveu feliz no Outro Mundo — pelo que lhe pareceram três anos. Sentindo saudade do pai e dos companheiros, pediu para visitar a Irlanda. Niamh emprestou-lhe o cavalo branco, mas advertiu: ele jamais deveria pôr os pés no chão.",
        "Na Irlanda, Oisín não encontrou ninguém que conhecesse: os Fianna eram uma lenda de trezentos anos atrás. Ao ver homens tentando erguer uma pedra, inclinou-se para ajudá-los, a cilha da sela se partiu e ele caiu ao chão. No mesmo instante, tornou-se um velho cego e frágil. Em algumas versões, ainda conseguiu contar suas histórias a São Patrício.",
      ],
    },
    {
      slug: "pwyll-e-o-rei-de-annwn", title: "Pwyll e o Rei de Annwn",
      hook: "Um príncipe galês troca de lugar com o rei do Outro Mundo por um ano — e passa no teste mais difícil.",
      tags: ["Outro Mundo", "Honra", "Mabinogion"],
      body: [
        "O primeiro ramo do Mabinogi, a grande coleção de narrativas galesas, começa com Pwyll, príncipe de Dyfed, caçando na floresta. Ele espanta uma matilha de cães brancos de orelhas vermelhas de um cervo para soltar os próprios cães sobre a presa — e descobre que os cães eram de Arawn, rei de Annwn, o Outro Mundo galês.",
        "Para reparar a ofensa, Pwyll aceitou trocar de aparência e de lugar com Arawn por um ano e um dia e, ao fim desse tempo, enfrentar em combate Hafgan, rival do rei. Durante todo o ano, Pwyll dormiu ao lado da bela esposa de Arawn sem jamais tocá-la, por lealdade ao anfitrião.",
        "No duelo, Pwyll derrubou Hafgan com um único golpe e, seguindo o conselho de Arawn, recusou-se a desferir o segundo, que o teria curado. Os dois reis voltaram a seus lugares, e Arawn, ao descobrir a lealdade do amigo, selou com ele uma amizade eterna. Pwyll passou a ser chamado Pen Annwn, 'Senhor de Annwn'.",
      ],
    },
    {
      slug: "taliesin-e-o-caldeirao-de-ceridwen", title: "Taliesin e o Caldeirão de Ceridwen",
      hook: "Três gotas de uma poção, uma perseguição de transformações e o renascimento do maior poeta de Gales.",
      tags: ["Transformação", "Sabedoria", "Renascimento"],
      body: [
        "A feiticeira Ceridwen tinha um filho tão feio, Morfran, que decidiu compensá-lo com sabedoria. Preparou num caldeirão uma poção que precisava ferver por um ano e um dia e encarregou o menino Gwion Bach de mexê-la. As três primeiras gotas dariam todo o conhecimento; o resto seria veneno.",
        "No último dia, três gotas ferventes saltaram no polegar de Gwion, que o levou à boca — e passou a saber tudo, inclusive que Ceridwen o mataria. Fugiu. Ela o perseguiu numa corrida de transformações: ele virou lebre, ela galgo; ele peixe, ela lontra; ele pássaro, ela falcão. Por fim, ele virou um grão de trigo, e ela, uma galinha, que o engoliu.",
        "Ceridwen ficou grávida, e nove meses depois nasceu Gwion renascido. Bela demais para ser morta, a criança foi lançada ao mar numa bolsa de couro e encontrada num açude pelo príncipe Elffin, que exclamou: 'Que testa radiante!' — tal iesin. Assim nasceu Taliesin, o lendário bardo, que ainda menino recitava poemas que confundiam os sábios do rei.",
      ],
    },
    {
      slug: "blodeuwedd", title: "Blodeuwedd, a Mulher de Flores",
      hook: "Criada de flores para ser a esposa perfeita, ela escolhe o próprio desejo — e é transformada em coruja.",
      tags: ["Transformação", "Traição", "Mabinogion"],
      body: [
        "Arianrhod lançou sobre o filho, Lleu Llaw Gyffes, uma maldição: ele jamais teria uma esposa da raça humana. Os magos Gwydion e Math resolveram o problema criando uma mulher das flores do carvalho, da giesta e da ulmária, e a chamaram Blodeuwedd, 'rosto de flores'.",
        "Blodeuwedd, porém, nunca escolheu aquele casamento. Apaixonou-se por Gronw Pebr, senhor de Penllyn, que passava por ali caçando, e os dois tramaram a morte de Lleu. Como ele só podia ser morto em condições muito específicas — nem dentro nem fora de casa, nem a pé nem a cavalo —, ela descobriu o segredo com astúcia e o revelou a Gronw.",
        "Atingido pela lança, Lleu transformou-se numa águia e voou para longe. Gwydion o encontrou, devolveu-lhe a forma humana, e Lleu matou Gronw. A Blodeuwedd, Gwydion não deu a morte, mas a transformou numa coruja, condenada a viver na noite e a ser hostilizada pelas outras aves. Hoje muitos leitores veem nela uma figura trágica, criada sem poder escolher.",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Tuatha Dé Danann", myth: "celtic", def: "'Povo da deusa Danu': a raça divina da mitologia irlandesa, mestres da magia e das artes." },
  { term: "Fomorianos", myth: "celtic", def: "Seres sombrios e por vezes monstruosos, associados ao mar e ao caos, inimigos dos Tuatha Dé Danann." },
  { term: "Sídhe", myth: "celtic", def: "Os montes encantados onde os Tuatha Dé Danann passaram a viver, e também o nome dado ao povo que os habita." },
  { term: "Tír na nÓg", myth: "celtic", def: "'Terra da Juventude', um dos reinos do Outro Mundo irlandês, onde ninguém envelhece." },
  { term: "Samhain", myth: "celtic", def: "Festival do início do inverno, quando o véu entre os mundos se tornava fino; origem remota do Halloween." },
  { term: "Geis", myth: "celtic", def: "Tabu ou proibição sagrada imposta a um herói; quebrá-la trazia desgraça ou morte." },
  { term: "Druida", myth: "celtic", def: "Membro da classe sacerdotal celta, responsável pelos ritos, pela lei e pela preservação oral do conhecimento." },
  { term: "Ogham", myth: "celtic", def: "Alfabeto irlandês antigo, gravado em pedras como séries de traços ao longo de uma linha." },
  { term: "Mabinogion", myth: "celtic", def: "Coleção medieval de narrativas galesas, incluindo os Quatro Ramos do Mabinogi." },
  { term: "Lia Fáil", myth: "celtic", def: "A Pedra do Destino, um dos quatro tesouros dos Tuatha Dé Danann, que gritava sob o legítimo rei da Irlanda." },
);
