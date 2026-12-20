/* Chinesa — textos originais escritos a partir de pesquisa factual. */
window.MYTHOS_DATA.mythologies.chinese = {
  code: "CH", name: "Chinesa", region: "China", era: "Mitos transmitidos desde c. 1600 a.C.",
  color: "var(--c-china)", lat: 35.0, lon: 103.0,
  complete: true,
  tagline: "Do caos primordial ao equilíbrio entre céu e terra",
  supreme: { name: "Imperador de Jade", note: "governante supremo da corte celestial na religião popular e no taoísmo" },
  creationTheme: "Pangu desperta dentro de um ovo cósmico, separa o céu da terra e, ao morrer, seu corpo se transforma no mundo.",
  afterlife: "Diyu, um submundo burocrático com cortes de julgamento; depois de punidas ou recompensadas, as almas renascem.",
  summary: "A China nunca reuniu seus mitos num único livro sagrado: eles aparecem espalhados em obras como o Clássico das Montanhas e dos Mares, o Huainanzi e textos de filósofos e historiadores, e mais tarde em romances e na religião popular. Neles, um gigante primordial dá forma ao mundo, uma deusa molda os humanos do barro e remenda o céu rachado, arqueiros abatem sóis e heróis domam dilúvios. Muitos deuses foram, com o tempo, transformados em imperadores lendários — os fundadores da civilização —, e o ideal de harmonia entre céu, terra e humanidade atravessa todas essas histórias.",
  deities: [
    { name: "Pangu", role: "gigante primordial cujo corpo formou o mundo" },
    { name: "Nüwa", role: "criadora da humanidade, reparadora do céu" },
    { name: "Imperador de Jade", role: "governante supremo da corte celestial" },
  ],
  genealogy: [
    { parents: "Pangu (corpo transformado)", children: ["Céu e Terra", "Sol e Lua", "Montanhas e Rios"] },
    { parents: "Nüwa (barro amarelo)", children: ["A humanidade"] },
    { parents: "Os Três Augustos", children: ["Fuxi", "Nüwa", "Shennong"] },
    { parents: "Os Cinco Imperadores", children: ["Huangdi", "Zhuanxu", "Ku", "Yao", "Shun"] },
    { parents: "Di Jun & Xihe", children: ["Os Dez Sóis"] },
    { parents: "Di Jun & Changxi", children: ["As Doze Luas"] },
    { parents: "Yandi (Imperador Flamejante)", children: ["Jingwei"] },
    { parents: "Gun", children: ["Yu, o Grande"] },
    { parents: "Corte do Imperador de Jade", children: ["Rainha Mãe do Oeste", "Erlang Shen", "Nezha", "Os Reis Dragões"] },
  ],
  stories: [
    {
      slug: "pangu-separa-o-ceu-e-a-terra", title: "Pangu Separa o Céu e a Terra",
      hook: "Um gigante desperta dentro de um ovo cósmico e passa dezoito mil anos empurrando o céu para cima.",
      tags: ["Criação", "Gigante", "Sacrifício"],
      body: [
        "No princípio, céu e terra estavam misturados num caos escuro em forma de ovo. Dentro dele, Pangu dormiu e cresceu por dezoito mil anos. Ao despertar, quebrou o ovo: a parte leve e clara (yang) subiu e tornou-se o céu; a parte pesada e turva (yin) desceu e tornou-se a terra.",
        "Temendo que os dois voltassem a se fundir, Pangu ficou de pé entre eles, segurando o céu com as mãos e firmando a terra com os pés. A cada dia, o céu subia um zhang, a terra engrossava um zhang, e Pangu crescia na mesma medida — por mais dezoito mil anos, até que céu e terra estivessem firmes.",
        "Exausto, Pangu morreu, e seu corpo se transformou no mundo: o sopro virou vento e nuvens, a voz virou trovão, o olho esquerdo virou o sol e o direito a lua; o sangue formou os rios, os músculos a terra fértil, os cabelos as estrelas, e o suor tornou-se a chuva. O relato foi registrado por escrito apenas no século III d.C., mas tornou-se o mito de criação mais conhecido da China.",
      ],
    },
    {
      slug: "nuwa-cria-a-humanidade", title: "Nüwa Cria a Humanidade",
      hook: "Sentindo-se só num mundo vazio, uma deusa molda pessoas com o barro amarelo do rio.",
      tags: ["Criação da Humanidade", "Deusa"],
      body: [
        "Depois que céu e terra se separaram, o mundo tinha montanhas, rios, plantas e animais, mas nenhum ser humano. Nüwa, uma deusa frequentemente representada com corpo de serpente da cintura para baixo, sentou-se à margem do Rio Amarelo e, olhando seu reflexo na água, decidiu criar seres à sua semelhança.",
        "Pegou o barro amarelo da margem e moldou, um a um, pequenos homens e mulheres, que ganhavam vida ao tocar o chão e saíam saltitando e rindo. Mas o trabalho era lento e o mundo, imenso. Cansada, Nüwa mergulhou uma corda no barro e a sacudiu no ar: cada gota que caía também se tornava uma pessoa.",
        "Segundo uma versão registrada na dinastia Han, os nobres e ricos descendiam das figuras moldadas à mão, e os pobres e humildes, das gotas lançadas com a corda. Para que a humanidade continuasse sem precisar dela, Nüwa também instituiu o casamento, e por isso era venerada como deusa da união e da fertilidade.",
      ],
    },
    {
      slug: "gonggong-derruba-o-monte-buzhou", title: "Gonggong Derruba o Monte Buzhou",
      hook: "Um deus derrotado bate a cabeça numa montanha — e o mundo fica inclinado para sempre.",
      tags: ["Cataclismo", "Fúria", "Origem"],
      body: [
        "Gonggong, deus das águas com corpo de serpente e cabelos vermelhos, disputou com Zhuanxu, um dos lendários imperadores, o domínio do mundo. A batalha foi feroz, mas Gonggong acabou derrotado.",
        "Tomado de raiva e vergonha, ele investiu com a cabeça contra o monte Buzhou, uma das colunas que sustentavam o céu no noroeste. A montanha se partiu, e o céu, sem apoio, inclinou-se para o noroeste, enquanto a terra afundou no sudeste.",
        "Por isso, explica o Huainanzi, o sol, a lua e as estrelas deslizam no céu em direção ao oeste, e os grandes rios da China correm para o leste e o sudeste, rumo ao mar. Em algumas versões, foi esse mesmo desastre que abriu o buraco no céu reparado por Nüwa.",
      ],
    },
    {
      slug: "nuwa-repara-o-ceu", title: "Nüwa Repara o Céu",
      hook: "Com o céu rachado e o mundo em chamas, a deusa derrete pedras de cinco cores para remendá-lo.",
      tags: ["Salvação", "Deusa", "Cataclismo"],
      body: [
        "Numa era remota, os quatro pilares que sustentavam o céu desabaram. O céu rachou e já não cobria toda a terra, que também se partiu. Incêndios se alastravam sem parar, águas inundavam tudo, feras devoravam as pessoas e aves de rapina atacavam os velhos e as crianças.",
        "Nüwa derreteu pedras de cinco cores e, com a massa incandescente, remendou o céu. Cortou as pernas de uma tartaruga gigante, Ao, e usou-as como novos pilares nos quatro cantos do mundo. Matou um dragão negro que aterrorizava o centro da terra e represou as inundações com cinzas de juncos.",
        "Assim, conta o Huainanzi, céu e terra voltaram a ficar em ordem e a humanidade pôde viver em paz. Segundo uma tradição posterior, uma das pedras que sobraram da obra de Nüwa é o ponto de partida do romance clássico 'O Sonho do Pavilhão Vermelho'.",
      ],
    },
    {
      slug: "fuxi-e-os-oito-trigramas", title: "Fuxi e os Oito Trigramas",
      hook: "Observando o céu, a terra e as marcas dos animais, um sábio cria os símbolos que explicam todas as mudanças.",
      tags: ["Civilização", "Sabedoria", "Escrita"],
      body: [
        "Fuxi, frequentemente retratado como irmão e marido de Nüwa, com quem compartilha a cauda de serpente, é considerado o primeiro dos lendários soberanos da China. Ele ensinou às pessoas a caçar, a pescar com redes e a domesticar animais.",
        "Segundo a tradição, Fuxi observou atentamente os padrões do céu, as formas da terra, as marcas nas penas das aves e no pelo dos animais. A partir disso, criou os oito trigramas (bagua): combinações de três linhas, inteiras ou partidas, que representam o céu, a terra, o trovão, a água, a montanha, o vento, o fogo e o lago.",
        "Combinados dois a dois, os trigramas formam os 64 hexagramas do I Ching, o 'Livro das Mutações', usado por milênios para adivinhação e reflexão filosófica. Algumas lendas dizem que Fuxi viu os primeiros padrões nas costas de um cavalo-dragão que saiu do Rio Amarelo.",
      ],
    },
    {
      slug: "shennong-prova-as-ervas", title: "Shennong Prova as Ervas",
      hook: "O Divino Agricultor experimenta cem plantas num só dia para descobrir quais curam e quais matam.",
      tags: ["Civilização", "Medicina", "Sacrifício"],
      body: [
        "Shennong, o 'Divino Agricultor', ensinou os homens a fabricar o arado, a cultivar os cinco grãos e a organizar mercados. Mas sua maior preocupação era a saúde do povo, que adoecia e morria comendo plantas que não conhecia.",
        "Para descobrir as propriedades de cada erva, Shennong decidiu prová-las todas ele mesmo. Diz a lenda que num único dia chegou a se envenenar setenta vezes, salvando-se graças a plantas que agiam como antídoto — entre elas, segundo uma tradição posterior, as folhas de chá. Algumas versões contam que seu corpo era transparente, e ele podia ver o efeito de cada planta em seus órgãos.",
        "Por fim, Shennong provou uma erva tão venenosa que não houve tempo para o antídoto, e morreu. Seu conhecimento, porém, foi preservado: a ele se atribui a tradição que deu origem ao 'Clássico de Matéria Médica do Divino Agricultor', base da farmacologia chinesa tradicional.",
      ],
    },
    {
      slug: "huangdi-contra-chiyou", title: "Huangdi contra Chiyou",
      hook: "O Imperador Amarelo enfrenta um deus da guerra com cabeça de bronze numa batalha de névoas, ventos e secas.",
      tags: ["Guerra", "Civilização", "Magia"],
      body: [
        "Huangdi, o Imperador Amarelo, considerado ancestral comum do povo chinês, enfrentou Chiyou, um deus da guerra de aparência terrível, com cabeça de bronze e testa de ferro, que se alimentava de pedras e areia e liderava oitenta e um irmãos tão ferozes quanto ele.",
        "Na batalha de Zhuolu, Chiyou invocou o Mestre do Vento e o Senhor da Chuva, cobrindo o campo com uma névoa espessa que confundia os soldados de Huangdi. O Imperador Amarelo respondeu construindo uma carruagem com uma figura que sempre apontava para o sul, permitindo que seu exército se orientasse na névoa.",
        "Huangdi chamou ainda sua filha Ba, a deusa da seca, que dissipou as chuvas com seu calor. Chiyou foi derrotado e morto. Ba, porém, nunca mais conseguiu voltar ao céu, e por onde passa leva a seca. Huangdi é lembrado como inventor de roupas, barcos, carros e da medicina tradicional.",
      ],
    },
    {
      slug: "hou-yi-e-os-dez-sois", title: "Hou Yi e os Dez Sóis",
      hook: "Quando dez sóis surgem juntos no céu e a terra começa a arder, um arqueiro divino resolve o problema à flechada.",
      tags: ["Heroísmo", "Sol", "Arqueiro"],
      body: [
        "Os dez sóis eram filhos do deus Di Jun e da deusa Xihe e viviam numa grande amoreira, a Fusang, no extremo oriente. Todos os dias, apenas um deles subia ao céu, levado pela mãe numa carruagem, enquanto os outros descansavam nos galhos.",
        "Certo dia, cansados da rotina, os dez sóis saíram juntos. O calor foi insuportável: as plantações queimaram, os rios secaram e monstros saíram de seus esconderijos para atacar os homens. O imperador Yao pediu socorro, e Di Jun enviou o arqueiro Hou Yi com um arco vermelho e flechas brancas.",
        "Hou Yi mirou o céu e derrubou nove sóis, um após o outro; cada um caiu na terra como um corvo de três patas. Yao, prevendo que o mundo precisaria de luz, mandou tirar uma flecha da aljava do arqueiro, e assim um sol sobreviveu. Hou Yi também matou os monstros, mas Di Jun, irado pela morte dos filhos, baniu-o do céu.",
      ],
    },
    {
      slug: "change-e-a-lua", title: "Chang'e e a Lua",
      hook: "Um elixir da imortalidade, uma decisão impulsiva e uma deusa que vive para sempre na lua.",
      tags: ["Imortalidade", "Lua", "Separação"],
      body: [
        "Banido do céu e agora mortal, Hou Yi viajou até o monte Kunlun e obteve da Rainha Mãe do Oeste um elixir da imortalidade — suficiente para ele e sua esposa, Chang'e, se o dividissem, ou para levar apenas um deles de volta ao céu.",
        "O que aconteceu depois varia: em versões antigas, Chang'e bebeu o elixir sozinha, por ambição; em versões posteriores, bebeu-o para impedir que um discípulo traiçoeiro de Hou Yi o roubasse. Em qualquer caso, seu corpo tornou-se leve e ela flutuou até a lua.",
        "Lá vive até hoje, acompanhada de um coelho de jade que prepara o elixir num pilão. No Festival do Meio do Outono, quando a lua está mais cheia e brilhante, as famílias chinesas se reúnem, comem bolos lunares e olham para o céu em homenagem à reunião — e à separação — de Chang'e e Hou Yi. O programa chinês de exploração lunar leva o nome da deusa.",
      ],
    },
    {
      slug: "kuafu-persegue-o-sol", title: "Kuafu Persegue o Sol",
      hook: "Um gigante decide alcançar o sol a pé — e quase consegue.",
      tags: ["Ambição", "Gigante", "Tragédia"],
      body: [
        "Kuafu era um gigante de enorme força, que segundo o Clássico das Montanhas e dos Mares usava serpentes amarelas como brincos. Certo dia, decidiu correr atrás do sol, para alcançá-lo e, segundo algumas versões, impedir que ele se pusesse.",
        "Correu do leste para o oeste em passadas gigantescas, ganhando terreno a cada dia, até chegar muito perto do sol. Mas o calor era tão intenso que uma sede terrível o dominou. Kuafu bebeu de um gole só todo o Rio Amarelo e o rio Wei, e ainda não estava satisfeito.",
        "Partiu então rumo ao norte, em direção a um grande lago, mas morreu de sede no caminho. Ao cair, jogou longe seu cajado, que se transformou num bosque de pessegueiros, Denglin. Para uns, a história é uma lição sobre a ambição desmedida; para outros, uma homenagem à coragem de quem persegue o impossível.",
      ],
    },
    {
      slug: "jingwei-enche-o-mar", title: "Jingwei Enche o Mar",
      hook: "Uma princesa afogada renasce como pássaro e jura encher o oceano com pedrinhas.",
      tags: ["Persistência", "Vingança", "Transformação"],
      body: [
        "A filha mais nova de Yandi, o Imperador Flamejante, gostava de brincar no Mar do Leste. Um dia, uma onda virou seu barco e ela se afogou. Sua alma transformou-se num pequeno pássaro de cabeça pintada, bico branco e patas vermelhas, que gritava 'jingwei, jingwei' — e assim passou a ser chamado.",
        "Revoltada contra o mar que lhe tirara a vida, Jingwei resolveu enchê-lo, para que ninguém mais morresse afogado. Todos os dias voava até as Montanhas do Oeste, apanhava no bico um graveto ou uma pedrinha e os deixava cair sobre as ondas.",
        "O mar zombou dela, dizendo que nem em um milhão de anos ela conseguiria. Jingwei respondeu que continuaria por dez milhões de anos, até o fim do mundo, se fosse preciso. A expressão 'Jingwei enche o mar' tornou-se, em chinês, um símbolo de determinação diante de tarefas aparentemente impossíveis.",
      ],
    },
    {
      slug: "gun-e-yu-domam-o-diluvio", title: "Gun e Yu Domam o Dilúvio",
      hook: "Represar não funcionou. Foi preciso um herói que abrisse caminho para as águas.",
      tags: ["Dilúvio", "Heroísmo", "Civilização"],
      body: [
        "No tempo do imperador Yao, um dilúvio cobriu a terra por anos. Gun foi encarregado de contê-lo e roubou do céu a xirang, uma terra mágica que crescia sozinha, para construir diques. Mas as águas sempre transbordavam, e após nove anos de fracasso — e de ter roubado dos deuses — Gun foi executado.",
        "Seu corpo não se decompôs por três anos; quando foi aberto, dele saiu seu filho Yu. Yu entendeu o erro do pai: em vez de represar, era preciso escoar. Durante treze anos, ele cavou canais, aprofundou leitos e abriu passagens nas montanhas para guiar as águas até o mar, ajudado, dizem as lendas, por um dragão que traçava os caminhos com a cauda.",
        "Diz-se que Yu passou três vezes diante da porta de casa sem entrar, para não interromper o trabalho. Vencido o dilúvio, dividiu o mundo em nove províncias e, como recompensa, recebeu o trono. Yu, o Grande, é tido como fundador da dinastia Xia, a primeira da história tradicional chinesa.",
      ],
    },
    {
      slug: "o-vaqueiro-e-a-tecela", title: "O Vaqueiro e a Tecelã",
      hook: "Um rio de estrelas separa dois amantes, que só se encontram uma vez por ano sobre uma ponte de pássaros.",
      tags: ["Amor", "Estrelas", "Separação"],
      body: [
        "Zhinü, a Tecelã, era uma das filhas da corte celestial e tecia nuvens e o brilho do céu. Certo dia desceu à terra e conheceu Niulang, um pobre vaqueiro. Os dois se apaixonaram, casaram-se escondidos e tiveram dois filhos.",
        "Quando a Rainha Mãe do Oeste descobriu o casamento entre uma deusa e um mortal, mandou buscar Zhinü de volta ao céu. Niulang a seguiu, levando os filhos em dois cestos, mas a Rainha Mãe tirou um grampo do cabelo e traçou no céu um rio largo e luminoso — a Via Láctea — separando-os para sempre.",
        "Comovidas, todas as pegas do mundo voam ao céu uma vez por ano, no sétimo dia do sétimo mês lunar, e formam uma ponte com o próprio corpo para que o casal se encontre. Esse dia é o Qixi, o 'dia dos namorados' chinês. No céu, os dois são as estrelas Vega e Altair, uma de cada lado da Via Láctea.",
      ],
    },
    {
      slug: "sun-wukong-desafia-o-ceu", title: "Sun Wukong Desafia o Céu",
      hook: "Um macaco nascido de uma pedra se proclama 'Grande Sábio Igual ao Céu' — e põe a corte celestial de cabeça para baixo.",
      tags: ["Trapaceiro", "Rebeldia", "Literatura"],
      body: [
        "Personagem do romance 'Jornada ao Oeste', escrito no século XVI a partir de lendas populares, Sun Wukong, o Rei Macaco, nasceu de uma pedra no topo da Montanha das Flores e Frutos. Aprendeu com um mestre taoista setenta e duas transformações, a capacidade de percorrer milhares de quilômetros num salto de nuvem e conquistou um bastão mágico que muda de tamanho.",
        "Arrogante, apagou seu nome do registro dos mortos e invadiu o palácio do Rei Dragão. Para contê-lo, o Imperador de Jade lhe deu um cargo menor no céu, mas Wukong, sentindo-se humilhado, devorou os pêssegos da imortalidade, bebeu o vinho dos deuses e engoliu as pílulas de Laozi. Nenhum exército celeste conseguiu detê-lo.",
        "Por fim, o Buda apostou com ele: se conseguisse sair da palma de sua mão, governaria o céu. Wukong saltou até o que parecia ser o fim do mundo, onde viu cinco pilares, e deixou ali sua marca — mas eram os dedos do Buda. Preso sob uma montanha por quinhentos anos, ele seria libertado para escoltar o monge Xuanzang em sua viagem à Índia.",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Yin e Yang", myth: "chinese", def: "As duas forças complementares do cosmos — escuro e claro, passivo e ativo — cujo equilíbrio rege todas as coisas." },
  { term: "Dao (Tao)", myth: "chinese", def: "'O Caminho': o princípio que dá origem e ordem ao universo, central no taoísmo." },
  { term: "Qi", myth: "chinese", def: "A energia ou sopro vital que flui por todos os seres e pelo próprio cosmos." },
  { term: "Kunlun", myth: "chinese", def: "Montanha mítica no extremo oeste, morada da Rainha Mãe do Oeste e ponte entre a terra e o céu." },
  { term: "Shanhaijing", myth: "chinese", def: "'Clássico das Montanhas e dos Mares', compilação antiga de geografia mítica, cheia de deuses, monstros e povos fantásticos." },
  { term: "Huainanzi", myth: "chinese", def: "Obra filosófica do séc. II a.C. que preserva vários mitos, como Nüwa reparando o céu e Gonggong derrubando o monte Buzhou." },
  { term: "Long (dragão chinês)", myth: "chinese", def: "Criatura benéfica associada à água, à chuva e ao poder imperial — muito diferente do dragão destruidor europeu." },
  { term: "Diyu", myth: "chinese", def: "O submundo chinês, organizado como uma burocracia de cortes e tribunais que julgam as almas antes do renascimento." },
  { term: "Pêssegos da Imortalidade", myth: "chinese", def: "Frutos do pomar da Rainha Mãe do Oeste, que amadurecem em milhares de anos e concedem vida eterna aos deuses." },
  { term: "Qixi", myth: "chinese", def: "Festival do sétimo dia do sétimo mês lunar, que celebra o encontro anual do Vaqueiro e da Tecelã." },
);
