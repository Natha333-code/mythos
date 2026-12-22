/* Páginas das divindades principais (as mesmas de pantheon.js, pelo slug do nome).
   names: outros nomes e o que o nome quer dizer; body: dois parágrafos; cult: onde e como era (ou é) honrada;
   stories: histórias do atlas em que aparece; from: fontes (*asteriscos* marcam títulos de obras). */
window.MYTHOS_DATA.deities = {
  greek: {
    "zeus": {
      names: "Júpiter, em Roma. O nome vem de uma raiz indo-europeia ligada ao céu luminoso.",
      body: [
        "Cronos engolia cada filho que nascia, porque soubera que um deles o derrubaria. Reia escondeu o último em Creta e deu ao marido uma pedra enrolada em panos. Adulto, Zeus fez o pai devolver os irmãos, venceu com eles a guerra contra os titãs e prendeu os derrotados no Tártaro. O mundo foi então sorteado: o céu coube a Zeus, o mar a Poseidon e o submundo a Hades.",
        "Zeus é menos um criador do que um governante. Protege os hóspedes, garante os juramentos e castiga quem abusa do poder. Os poetas também não escondem seus defeitos: ele engana Hera, toma o que deseja e pune com crueldade quem o contraria, como descobriu Prometeu.",
      ],
      cult: "Em Olímpia, onde os jogos em sua honra aconteciam a cada quatro anos, e em Dodona, onde sacerdotes liam sua vontade no rumor das folhas de um carvalho.",
      stories: ["caixa-de-pandora", "rapto-de-persefone", "prometeu-rouba-o-fogo", "prometeu-acorrentado", "sisifo"],
      from: ["Hesíodo, *Teogonia*", "Homero, *Ilíada*, XV (a partilha do mundo)", "Pseudo-Apolodoro, *Biblioteca*, I"],
    },
    "atena": {
      names: "Minerva, em Roma. Também chamada Palas Atena.",
      body: [
        "Zeus soube que Métis, a deusa da astúcia, teria um filho capaz de superá-lo, e a engoliu grávida. Tempos depois, da cabeça dele nasceu Atena, já adulta e armada. Ela herdou a inteligência da mãe e se tornou a filha em quem Zeus mais confiava.",
        "Sua guerra é a da estratégia, não a da fúria, que pertence a Ares. É ela quem orienta Odisseu na volta para casa e socorre Perseu e Héracles. Também ensina a tecer, a construir navios e a domar cavalos. Na disputa por Atenas, Poseidon fez brotar água salgada da rocha e Atena ofereceu a oliveira: a cidade ficou com a árvore e com o nome dela.",
      ],
      cult: "No Partenon, na Acrópole de Atenas. Nas Panateneias, a cidade lhe levava em procissão um manto novo, tecido por mulheres e moças atenienses.",
      stories: ["caixa-de-pandora"],
      from: ["Hesíodo, *Teogonia*, 886–900 e 924–926", "Homero, *Odisseia*", "Pseudo-Apolodoro, *Biblioteca*, 3.14.1 (a disputa por Atenas)"],
    },
    "poseidon": {
      names: "Netuno, em Roma. Homero o chama de “o que sacode a terra”.",
      body: [
        "Na partilha do mundo entre os três irmãos, Poseidon recebeu o mar. Vive num palácio de ouro nas profundezas e atravessa as ondas num carro puxado por cavalos. Quando se irrita, o tridente levanta tempestades e racha o chão, e por isso os gregos também lhe atribuíam os terremotos.",
        "É um deus que não esquece ofensas. Quando Odisseu cegou seu filho, o ciclope Polifemo, Poseidon o fez vagar pelo mar por anos. Quando Minos deixou de sacrificar um belo touro saído das ondas, a vingança caiu sobre a rainha Pasífae, que se apaixonou pelo animal e deu à luz o Minotauro.",
      ],
      cult: "No cabo Súnio, onde as colunas do templo ainda servem de referência a quem chega pelo mar, e no istmo de Corinto, sede dos Jogos Ístmicos.",
      stories: [],
      from: ["Homero, *Ilíada*, XIII e XV; *Odisseia*, I e IX", "Pseudo-Apolodoro, *Biblioteca*, 3.1.3–4 (o touro de Creta)"],
    },
    "apolo": {
      names: "Conhecido em Roma pelo mesmo nome. Também chamado Febo, “o brilhante”.",
      body: [
        "Perseguida por Hera, Leto não encontrava terra que a acolhesse, até que a pequena ilha de Delos a recebeu. Ali nasceram Ártemis e Apolo. Ainda jovem, ele matou a serpente que guardava Delfos e fez do lugar o oráculo mais consultado da Grécia.",
        "Apolo cura e adoece com o mesmo arco: suas flechas trazem a peste ao acampamento grego no começo da *Ilíada*. Preside a música, a poesia e a medida das coisas. No amor tem pouca sorte: Dafne virou loureiro para escapar dele, e desde então ele usa uma coroa dessas folhas. A identificação com o sol, antes assunto de Hélio, só se firmou mais tarde.",
      ],
      cult: "Em Delfos, onde a sacerdotisa chamada Pítia falava em seu nome, e em Delos, a ilha do nascimento.",
      stories: ["aquiles-e-a-guerra-de-troia"],
      from: ["*Hino Homérico a Apolo*", "Homero, *Ilíada*, I", "Ovídio, *Metamorfoses*, I (Dafne)"],
    },
    "hermes": {
      names: "Mercúrio, em Roma.",
      body: [
        "No dia em que nasceu, Hermes saiu do berço, matou uma tartaruga e fez do casco a primeira lira. Na mesma noite roubou o gado de Apolo e o fez andar de marcha a ré para confundir as pegadas. Descoberto, tocou a lira com tanta graça que o irmão aceitou o instrumento em troca dos animais.",
        "Esse talento para atravessar limites virou seu ofício. Hermes leva os recados de Zeus, acompanha viajantes, comerciantes e ladrões, e conduz as almas até a entrada do submundo. É dos poucos deuses que vão ao reino de Hades e voltam sem impedimento.",
      ],
      cult: "Nas hermas, pilares de pedra com a cabeça do deus, erguidos em estradas, divisas e portas de casa.",
      stories: ["caixa-de-pandora", "rapto-de-persefone"],
      from: ["*Hino Homérico a Hermes*", "Homero, *Odisseia*, V e XXIV"],
    },
  },

  mesopotamian: {
    "anu": {
      names: "An, em sumério. A palavra quer dizer simplesmente “céu”.",
      body: [
        "Anu é o céu e, ao mesmo tempo, o deus que o governa. Está no alto da genealogia divina, e é dele que os outros deuses recebem autoridade. Os textos comparam o poder supremo a algo que se tem ou se perde: “a realeza de Anu”.",
        "Apesar disso, ele age pouco. Quem decide os assuntos da terra costuma ser Enlil, e quem resolve os problemas é Enki. Anu aparece como juiz distante, a quem se apela. É diante dele que Adapa se apresenta, e é a ele que Ishtar pede o Touro do Céu para se vingar de Gilgamesh.",
      ],
      cult: "Em Uruk, no santuário Eanna, que dividia com Inanna. Muitos séculos depois, a mesma cidade lhe ergueu um grande templo próprio, no período selêucida.",
      stories: ["adapa-e-o-pao-da-vida"],
      from: ["*Adapa e o Vento Sul*", "*Epopeia de Gilgamesh*, tabuleta VI", "Jeremy Black e Anthony Green, *Gods, Demons and Symbols of Ancient Mesopotamia* (1992)"],
    },
    "enki-ea": {
      names: "Enki em sumério, Ea em acádio.",
      body: [
        "Enki mora no Abzu, o oceano de água doce que os mesopotâmicos imaginavam sob a terra e de onde vinham as fontes e os poços. Dali tira também a inteligência: é o deus dos artesãos, dos exorcistas e de quem precisa de uma saída.",
        "Quase sempre é ele quem salva a situação. Propõe criar os humanos para aliviar os deuses do trabalho, avisa um homem sobre o dilúvio sem quebrar formalmente seu juramento e inventa as criaturas que resgatam Inanna do submundo. Num poema sumério, Inanna o embebeda e leva para Uruk os *me*, os poderes que sustentam a civilização. Até o mais esperto dos deuses pode ser enganado.",
      ],
      cult: "Em Eridu, que a tradição suméria considerava a primeira de todas as cidades. Seu templo foi reconstruído no mesmo lugar ao longo de milênios.",
      stories: ["o-diluvio", "criacao-da-humanidade", "descida-de-inanna", "adapa-e-o-pao-da-vida", "enuma-elish"],
      from: ["*Atrahasis*", "*Enki e Ninmah*", "*Inanna e Enki*, poema sumério sobre os *me*"],
    },
    "inanna-ishtar": {
      names: "Inanna em sumério, Ishtar em acádio.",
      body: [
        "Inanna é o planeta Vênus, visível ora ao anoitecer, ora antes do amanhecer. Seus poderes também se dividem: ela governa o desejo e a batalha, e entra nos dois com o mesmo ímpeto. Os hinos dizem que está em suas mãos transformar homem em mulher e mulher em homem.",
        "É uma deusa que quer sempre mais. Toma os *me* de Enki, tenta estender seu poder ao reino da irmã e, recusada por Gilgamesh, manda o Touro do Céu contra Uruk. Também é a protetora dos reis: vários se apresentavam como seu escolhido. Enheduanna, filha de Sargão de Acádia e uma das primeiras autoras conhecidas pelo nome, é tradicionalmente apontada como a poeta de seus hinos mais intensos.",
      ],
      cult: "Em Uruk, no templo Eanna, a “casa do céu”; como Ishtar, também em Nínive e Arbela. A Porta de Ishtar, da Babilônia, está hoje reconstruída em Berlim.",
      stories: ["descida-de-inanna", "inanna-e-dumuzi", "a-morte-de-dumuzi", "a-morte-de-enkidu", "sargao-de-acadia"],
      from: ["*A Descida de Inanna*", "*A Exaltação de Inanna*, atribuída a Enheduanna", "*Epopeia de Gilgamesh*, tabuleta VI"],
    },
    "utu-shamash": {
      names: "Utu em sumério, Shamash em acádio. As duas palavras querem dizer “sol”.",
      body: [
        "Todas as manhãs, Utu sai por uma porta entre as montanhas do leste, muitas vezes representado com uma serra na mão, e atravessa o céu. Como a luz dele chega a toda parte, nada lhe fica escondido. Por isso é o deus da justiça: vê o juiz que aceita suborno e o comerciante que adultera a balança.",
        "Não é uma justiça fria. Shamash protege viajantes e gente sem defensor, sustenta Gilgamesh contra Humbaba e indica a Etana o caminho até a águia. Na estela com as leis de Hamurábi, o rei aparece de pé diante dele: a autoridade para julgar vem do sol.",
      ],
      cult: "Em Sippar e em Larsa. Nas duas cidades o templo tinha o mesmo nome, Ebabbar, a “casa branca”.",
      stories: ["floresta-de-cedros", "etana-e-a-aguia"],
      from: ["*Hino a Shamash*, em acádio", "*Epopeia de Gilgamesh*", "Estela de Hamurábi, no Museu do Louvre"],
    },
    "marduk": {
      names: "Chamado também Bel, “senhor”.",
      body: [
        "Marduk começou como deus de uma cidade pouco importante. Quando a Babilônia se tornou capital, ele subiu com ela, e o *Enuma Elish* conta essa promoção em forma de mito: diante de Tiamat, os deuses mais velhos recuam, e o jovem Marduk aceita lutar desde que todos lhe entreguem o poder.",
        "Depois da vitória, ele organiza o que restou: faz o céu e a terra do corpo da inimiga, fixa as estrelas e os meses e manda criar a humanidade. O poema termina com seus cinquenta nomes, cada um com uma função que antes era de outros deuses. Seu animal é o mušḫuššu, um dragão de pescoço longo que ainda se vê nos tijolos da Porta de Ishtar.",
      ],
      cult: "Na Babilônia, no templo Esagila, ao lado do zigurate Etemenanki. No Akitu, a festa do ano-novo, o *Enuma Elish* era recitado diante de sua estátua.",
      stories: ["enuma-elish", "o-zigurate"],
      from: ["*Enuma Elish*, tabuletas I a VII", "Jeremy Black e Anthony Green, *Gods, Demons and Symbols of Ancient Mesopotamia* (1992)"],
    },
  },

  norse: {
    "odin": {
      names: "Wotan ou Woden entre outros povos germânicos: a quarta-feira inglesa, Wednesday, é o dia dele.",
      body: [
        "Odin é um rei que sabe como tudo vai acabar e passa a existência tentando saber mais. Deu um olho para beber da fonte de Mimir, pendurou-se por nove noites em Yggdrasil em busca das runas e roubou o hidromel da poesia. Todos os dias seus corvos, Huginn e Muninn, voam pelo mundo e lhe contam ao ouvido o que viram.",
        "Não é um deus de confiança. Anda disfarçado, de chapéu e manto, põe reis em guerra e abandona seus protegidos no meio da batalha. Tem um motivo: metade dos guerreiros mortos vai para seu salão, a Valhalla, e formará o exército do Ragnarök, onde ele próprio será devorado por Fenrir.",
      ],
      cult: "Cultuado sobretudo por reis, guerreiros e poetas. Adão de Bremen, no século XI, descreve sua estátua ao lado da de Thor no templo de Uppsala, na Suécia.",
      stories: ["odin-e-o-olho-na-fonte-de-mimir", "odin-se-enforca-por-runas", "o-mead-da-poesia", "criacao-do-mundo", "ragnarok"],
      from: ["*Hávamál* e *Grímnismál*, na *Edda Poética*", "Snorri Sturluson, *Edda em Prosa*", "Adão de Bremen, *Gesta Hammaburgensis*, IV"],
    },
    "thor": {
      names: "Donar entre os germanos do sul. A quinta-feira inglesa, Thursday, é o dia dele.",
      body: [
        "Enquanto Odin trama, Thor resolve. Viaja num carro puxado por dois bodes; nos poemas, as montanhas racham e a terra arde à sua passagem, e o folclore posterior fez do trovão o ruído das rodas. Pode comer os bodes no jantar e ressuscitá-los pela manhã com o martelo, desde que ninguém quebre os ossos. Usa um cinto que dobra sua força e luvas de ferro para segurar Mjölnir.",
        "Seu trabalho é manter os gigantes longe do mundo dos homens. Os poemas riem com ele: Thor come um boi inteiro vestido de noiva e, no salão de Útgarða-Loki, perde uma luta para uma velha que era a própria Velhice. No Ragnarök, matará a serpente do mundo e cairá depois de nove passos, vencido pelo veneno.",
      ],
      cult: "Talvez o deus mais popular da Era Viking. Pingentes em forma de martelo foram encontrados em toda a Escandinávia, e seu nome aparece em muitas pessoas e lugares.",
      stories: ["thor-pesca-a-serpente-de-midgard", "thor-disfarcado-de-noiva", "ragnarok"],
      from: ["*Þrymskviða* e *Hymiskviða*, na *Edda Poética*", "Snorri Sturluson, *Edda em Prosa*, *Gylfaginning*"],
    },
    "freyja": {
      names: "O nome quer dizer “senhora”.",
      body: [
        "Freyja nasceu entre os Vanir e foi viver com os Æsir depois da guerra entre as duas famílias de deuses. Viaja num carro puxado por gatos e tem um manto de penas de falcão, que às vezes empresta. Quando o marido, Óðr, parte em longas viagens, ela o procura chorando lágrimas de ouro.",
        "Reduzi-la ao amor é contar metade da história. Ela escolhe para si metade dos mortos em combate, que leva a seu campo, Fólkvangr; a outra metade é de Odin. Foi também quem ensinou aos Æsir o *seiðr*, a magia que vê e altera o destino. Mais de um gigante tenta obtê-la como esposa, e nenhum consegue.",
      ],
      cult: "Nomes de lugares na Suécia e na Noruega sugerem um culto espalhado. Era invocada no amor, e Snorri a descreve como a deusa mais acessível às preces.",
      stories: ["freyja-e-o-brisingamen", "thor-disfarcado-de-noiva", "loki-e-a-muralha-de-asgard"],
      from: ["*Grímnismál*, 14, na *Edda Poética*", "Snorri Sturluson, *Edda em Prosa* e *Saga dos Ynglingos*, 4"],
    },
    "tyr": {
      names: "Tiw em inglês antigo: a terça-feira inglesa, Tuesday, é o dia dele. O nome vem da mesma raiz antiga que Zeus.",
      body: [
        "O nome de Tyr significava, na origem, simplesmente “deus”. Isso leva muitos estudiosos a pensar que ele já foi bem mais importante do que nos textos que chegaram até nós, onde quase tudo o que resta é um único gesto: pôr a mão na boca do lobo.",
        "Esse gesto o define. Os deuses precisavam enganar Fenrir, e só Tyr aceitou pagar o preço da mentira. Desde então é o deus de uma mão só. Snorri o chama de o mais ousado dos deuses e diz que os guerreiros deviam invocá-lo. Sobre sua família, as fontes discordam: Snorri o faz filho de Odin; um poema, do gigante Hymir.",
      ],
      cult: "O poema *Sigrdrífumál* aconselha a gravar na espada as runas da vitória e a dizer duas vezes o nome de Tyr. Vários lugares da Dinamarca conservam esse nome.",
      stories: ["tyr-perde-a-mao", "acorrentamento-de-fenrir", "ragnarok"],
      from: ["Snorri Sturluson, *Edda em Prosa*, *Gylfaginning*, 25 e 34", "*Sigrdrífumál* e *Hymiskviða*, na *Edda Poética*"],
    },
    "loki": {
      names: "Também Loptr. O sentido do nome é discutido.",
      body: [
        "Filho do gigante Fárbauti, Loki vive entre os deuses e, segundo um poema, fez com Odin um pacto de sangue. Quase todas as confusões de Asgard começam com ele, e muitas das soluções também: graças a suas trapaças os deuses acabaram com o martelo de Thor, a lança de Odin e o cavalo Sleipnir, que o próprio Loki deu à luz.",
        "Com o tempo, a brincadeira escurece. Ele provoca a morte de Baldur, insulta um por um os deuses reunidos num banquete e termina preso sob o veneno de uma serpente. No Ragnarök, estará do lado dos gigantes. Os textos nunca explicam por que mudou de lado, e isso talvez seja o que mais intriga nele.",
      ],
      cult: "Não há sinal seguro de que tenha sido cultuado. Ele parece ter existido nas histórias, não nos altares.",
      stories: ["loki-e-a-muralha-de-asgard", "thor-disfarcado-de-noiva", "a-morte-de-baldur", "a-punicao-de-loki", "ragnarok"],
      from: ["*Lokasenna*, na *Edda Poética*", "Snorri Sturluson, *Edda em Prosa*, *Gylfaginning* e *Skáldskaparmál*"],
    },
  },

  egyptian: {
    "ra": {
      names: "Também Ré. Khepri ao amanhecer, Atum ao entardecer; unido a Amon, Amon-Rá.",
      body: [
        "Rá é o sol e o trabalho de mantê-lo em movimento. De dia atravessa o céu numa barca; de noite percorre o mundo dos mortos, envelhecido, e enfrenta a serpente Apófis para poder nascer de novo. Nenhum amanhecer era garantido: era uma vitória diária.",
        "Apesar do poder, é um deus que envelhece. Os homens conspiram contra ele, Ísis lhe arranca o nome secreto, e por fim, cansado, ele deixa a terra e vai viver no céu. Seu Olho age como uma força separada, uma filha feroz que ele envia, perde e precisa trazer de volta.",
      ],
      cult: "Em Heliópolis, a “cidade do sol”. Reis da quinta dinastia construíram templos solares a céu aberto, e os faraós usavam o título de “filho de Rá”.",
      stories: ["a-viagem-noturna-de-ra", "o-nome-secreto-de-ra", "sekhmet-e-a-cerveja-vermelha", "a-deusa-distante", "horus-contra-set"],
      from: ["*Textos das Pirâmides*", "*Livro da Vaca Celeste*", "*Livro do Amduat*"],
    },
    "osiris": {
      names: "Usir, em egípcio. Um de seus títulos é Wennefer.",
      body: [
        "Osíris foi rei antes de ser deus dos mortos. Plutarco conta que ensinou aos egípcios a agricultura e as leis, até que o irmão, Set, o prendeu num baú e o lançou ao Nilo. Ísis o recompôs, mas ele já não pertencia aos vivos: passou a reinar no Duat.",
        "Sua pele aparece verde ou negra nas pinturas, cores da planta que brota e da terra que a cheia deixa. Ele morre e volta como o grão, e por isso prometia o mesmo a quem fosse enterrado. No começo só o rei morto se tornava “um Osíris”; com os séculos, qualquer pessoa pôde receber esse nome.",
      ],
      cult: "Em Abidos, onde peregrinos deixavam estelas para acompanhar o deus. No mês de Khoiak, moldavam-se figuras suas com terra e sementes, que germinavam.",
      stories: ["o-assassinato-de-osiris", "isis-reune-osiris", "a-pesagem-do-coracao", "horus-contra-set", "os-cinco-dias-roubados"],
      from: ["Plutarco, *Sobre Ísis e Osíris*", "*Textos das Pirâmides*", "*Livro dos Mortos*, capítulo 125"],
    },
    "isis": {
      names: "Aset, em egípcio. Ísis é a forma grega.",
      body: [
        "Ísis resolve pela inteligência o que os outros tentam pela força. Percorre o mundo atrás do corpo do marido, recompõe-no e concebe Hórus; cria o filho escondida nos pântanos; arranca de Rá o nome secreto e, com ele, o maior dos poderes mágicos.",
        "Para os egípcios, ela era a mãe do rei: o faraó sentava-se no trono como quem se senta em seu colo. Para as famílias comuns, era quem curava crianças picadas por escorpiões. Essa mistura de poder e proximidade a levou longe. No tempo dos romanos, havia templos de Ísis de Pompeia à Britânia.",
      ],
      cult: "Em Filas, uma ilha no sul do Egito. Foi um dos últimos templos antigos em atividade, fechado no século VI por ordem do imperador Justiniano.",
      stories: ["isis-reune-osiris", "isis-e-os-sete-escorpioes", "o-nome-secreto-de-ra", "horus-contra-set", "os-cinco-dias-roubados"],
      from: ["Plutarco, *Sobre Ísis e Osíris*", "Estela de Metternich (a história dos escorpiões)", "Apuleio, *O Asno de Ouro*, XI"],
    },
    "horus": {
      names: "Hor, em egípcio, ligado à ideia de altura e distância. O filho de Ísis também é chamado Harpócrates, “Hórus, a criança”.",
      body: [
        "Vários deuses falcões do Egito respondiam pelo nome de Hórus. Um era antigo e celeste, com o sol e a lua por olhos; outro, o mais contado, era o filho de Ísis e Osíris, nascido depois da morte do pai e criado às escondidas.",
        "A história dele é uma longa disputa de herança. Contra o tio, Set, enfrenta provas, trapaças e um tribunal que não se decide por oitenta anos. Perde o olho e o recupera, e é desse olho curado que vem o amuleto wedjat. Ao vencer, faz valer uma ideia central para o Egito: o trono passa do pai para o filho, e todo rei vivo é Hórus.",
      ],
      cult: "Em Edfu, um dos templos mais bem conservados do Egito, onde sua vitória sobre Set era encenada todos os anos.",
      stories: ["horus-contra-set", "isis-reune-osiris", "isis-e-os-sete-escorpioes"],
      from: ["*As Contendas de Hórus e Set*, papiro Chester Beatty I", "Inscrições do templo de Edfu"],
    },
    "ma-at": {
      names: "Maat. É também a palavra egípcia para verdade, justiça e ordem.",
      body: [
        "Ma'at é uma deusa e uma ideia. Como deusa, é uma jovem com uma pena de avestruz na cabeça, filha de Rá, que viaja na barca do sol. Como ideia, é o modo certo de as coisas acontecerem: o Nilo encher na época devida, a balança pesar direito, o forte não esmagar o fraco.",
        "Ela quase não tem aventuras, porque é o chão sobre o qual as outras histórias acontecem. O contrário dela é *isfet*, a desordem, que precisa ser afastada todos os dias. Cabia ao rei manter Ma'at no país, e cabia a cada pessoa viver segundo ela: no julgamento, era a sua pena que ficava no outro prato da balança.",
      ],
      cult: "Mais do que em templos próprios, era honrada em todos: muitas cenas mostram o faraó oferecendo aos deuses uma pequena imagem de Ma'at.",
      stories: ["a-pesagem-do-coracao"],
      from: ["*Livro dos Mortos*, capítulo 125", "*O Camponês Eloquente*, conto do Império Médio", "Jan Assmann, *Ma'at* (1990)"],
    },
  },

  hindu: {
    "brahma": {
      names: "Também Prajapati, “senhor das criaturas”. Não confundir com Brahman, a realidade suprema, que não é uma pessoa.",
      body: [
        "Brahma dá forma ao mundo no começo de cada ciclo. Tem quatro cabeças, voltadas para as quatro direções, e delas saem os quatro Vedas. Sua companheira é Saraswati, deusa do conhecimento, e ele viaja sobre um hamsa, a ave que simboliza o discernimento.",
        "Nas histórias, aparece sobretudo concedendo bênçãos, inclusive a quem não devia. Asuras fazem penitências tão longas que Brahma se vê obrigado a atendê-los, e cabe a Vishnu, Shiva ou à Deusa desfazer o estrago. Depois de criar, resta-lhe pouco a fazer, e isso talvez ajude a entender por que é o menos cultuado dos três grandes deuses.",
      ],
      cult: "Poucos templos lhe são dedicados. O mais famoso fica em Pushkar, no Rajastão, que recebe peregrinos na lua cheia do mês de Kartik.",
      stories: ["o-lotus-do-umbigo-de-vishnu", "narasimha-e-prahlada", "a-descida-do-ganges", "durga-e-mahishasura"],
      from: ["*Leis de Manu*, I", "*Vishnu Purana*", "*Bhagavata Purana*, III"],
    },
    "vishnu": {
      names: "Também Narayana e Hari. Os devotos recitam seus mil nomes.",
      body: [
        "Entre um universo e outro, Vishnu dorme sobre a serpente Shesha. Quando há mundo, ele o sustenta. Nos hinos do *Rig Veda* já é o deus que mede o universo em três passos; nos textos posteriores, torna-se para muitos o deus supremo.",
        "Sua marca é descer. Sempre que a ordem se enfraquece, nasce na terra na forma de que a situação precisa: um peixe, uma tartaruga, um homem-leão, um anão, o príncipe Rama, o pastor Krishna. A lista mais conhecida tem dez avatares, e o último, Kalki, ainda está por vir. Tem a pele azul-escura e quatro braços, com concha, disco, clava e lótus.",
      ],
      cult: "É o centro do vaishnavismo, uma das grandes correntes do hinduísmo atual. O templo de Venkateswara, em Tirumala, recebe milhões de peregrinos por ano.",
      stories: ["matsya-e-o-diluvio-de-manu", "o-batimento-do-oceano-de-leite", "narasimha-e-prahlada", "vamana-e-os-tres-passos", "o-lotus-do-umbigo-de-vishnu", "rama-e-o-resgate-de-sita"],
      from: ["*Rig Veda*, I, 154 (os três passos)", "*Bhagavad Gita*, 4.7–8 (as descidas)", "*Vishnu Purana*"],
    },
    "shiva": {
      names: "“O auspicioso”. Também Mahadeva, “grande deus”, e Nataraja, “senhor da dança”. Seu antecessor védico é Rudra.",
      body: [
        "Shiva reúne opostos. É o asceta coberto de cinzas que medita no monte Kailasa e o marido de Parvati, pai de Ganesha e Kartikeya. Tem um terceiro olho, que reduziu a cinzas o deus do desejo, uma lua crescente no cabelo e o rio Ganges correndo entre as mechas.",
        "Destruir, no caso dele, é abrir espaço. Como Nataraja, dança dentro de um círculo de fogo enquanto o universo se faz e se desfaz, e pisa sobre o demônio da ignorância. Também é quem suporta o que os outros não aguentam: bebeu o veneno do oceano e recebeu na cabeça a queda do Ganges.",
      ],
      cult: "É o centro do shaivismo, outra grande corrente do hinduísmo. Costuma ser adorado na forma do linga; Varanasi é sua cidade, e a grande festa é a noite de Maha Shivaratri.",
      stories: ["sati-e-o-sacrificio-de-daksha", "ganesha-e-a-cabeca-de-elefante", "a-descida-do-ganges", "o-batimento-do-oceano-de-leite", "durga-e-mahishasura"],
      from: ["*Shiva Purana*", "*Mahabharata*", "*Shvetashvatara Upanishad*"],
    },
    "lakshmi": {
      names: "Também Shri, palavra que quer dizer esplendor e fortuna.",
      body: [
        "Quando deuses e asuras bateram o Oceano de Leite, Lakshmi surgiu das ondas sobre um lótus e escolheu Vishnu. Desde então o acompanha: quando ele desce à terra como Rama, ela é Sita; quando desce como Krishna, é Rukmini e, para algumas tradições, Radha.",
        "Ela traz riqueza, mas a palavra é ampla: inclui saúde, colheita, filhos e paz em casa. Tem fama de inconstante e não fica onde há preguiça, briga ou sujeira. Nas imagens, moedas de ouro caem de uma de suas mãos, e dois elefantes derramam água sobre ela.",
      ],
      cult: "Na noite principal do Diwali, em grande parte da Índia, as casas são limpas e iluminadas com lamparinas para que Lakshmi encontre o caminho e entre.",
      stories: ["o-batimento-do-oceano-de-leite"],
      from: ["*Shri Sukta*, hino acrescentado ao *Rig Veda*", "*Vishnu Purana*, I, 8–9"],
    },
    "krishna": {
      names: "O nome quer dizer “escuro”. Também Govinda e Gopala, ligados à vida de pastor.",
      body: [
        "Uma profecia avisou o rei Kamsa de que o oitavo filho de Devaki o mataria. Krishna nasceu na prisão, e na mesma noite o pai o levou para o outro lado do rio, onde foi criado entre pastores. Dali vêm as histórias mais queridas: a manteiga roubada, a flauta, a dança com as pastoras. Já crescido, voltou e cumpriu a profecia.",
        "No *Mahabharata*, ele é outro: príncipe, diplomata e cocheiro do guerreiro Arjuna. Quando Arjuna hesita em lutar contra os próprios parentes, Krishna lhe fala sobre dever, ação e devoção e revela sua forma cósmica. Essa conversa é a *Bhagavad Gita*, um dos textos mais lidos do hinduísmo.",
      ],
      cult: "Em Mathura e Vrindavan, no norte da Índia. O nascimento é festejado à meia-noite no Janmashtami. Várias tradições o adoram como o próprio Deus supremo, e não como um avatar.",
      stories: ["krishna-ergue-o-govardhana"],
      from: ["*Bhagavata Purana*, X", "*Mahabharata* e *Bhagavad Gita*", "*Harivamsa*"],
    },
  },

  japanese: {
    "amaterasu": {
      names: "Amaterasu Ōmikami, “a grande deusa que brilha no céu”.",
      body: [
        "Nascida do olho esquerdo de Izanagi, Amaterasu recebeu o governo da Alta Planície Celeste. Lá cultiva arroz e tece, como faria uma soberana na terra. Quando o irmão Susanoo destrói esse mundo ordenado, ela não luta: fecha-se numa caverna, e tudo escurece.",
        "O mito mostra o que ela representa. Sem o sol, nem os deuses conseguem viver, e para trazê-la de volta é preciso que todos trabalhem juntos, com dança, riso e um espelho. Mais tarde, ela envia o neto Ninigi para governar a terra. É dessa linhagem que a casa imperial japonesa dizia descender.",
      ],
      cult: "No santuário de Ise, onde se guarda o espelho sagrado. Os edifícios são reconstruídos a cada vinte anos, no terreno ao lado, com as mesmas técnicas.",
      stories: ["amaterasu-na-caverna", "o-nascimento-dos-tres-filhos-nobres", "tsukuyomi-e-uke-mochi", "a-descida-de-ninigi", "susanoo-e-yamata-no-orochi"],
      from: ["*Kojiki* (712), livro I", "*Nihon Shoki* (720), livros I e II"],
    },
    "susanoo": {
      names: "Susanoo-no-Mikoto. O nome costuma ser ligado à ideia de ímpeto, de fúria.",
      body: [
        "Susanoo recebeu o mar, mas não quis governá-lo. Chorou até secar rios e murchar montanhas, pedindo para ver a mãe, e foi expulso. No céu, destruiu os arrozais da irmã e provocou a escuridão do mundo. Foi expulso outra vez, sem a barba e sem as unhas.",
        "Na terra, a mesma força muda de sinal. Em Izumo ele salva uma moça da serpente de oito cabeças, casa-se com ela e compõe um poema sobre as nuvens que cercam a nova casa, tido pela tradição como o primeiro em versos japoneses. Mais tarde reaparece como o sogro difícil de Ōkuninushi. Poucos deuses mudam tanto ao longo da própria história.",
      ],
      cult: "Nos santuários de Izumo e no Yasaka, em Quioto. O Gion Matsuri, uma das maiores festas do Japão, nasceu ali como rito contra epidemias.",
      stories: ["susanoo-e-yamata-no-orochi", "amaterasu-na-caverna", "o-nascimento-dos-tres-filhos-nobres", "as-provacoes-de-okuninushi"],
      from: ["*Kojiki* (712), livro I", "*Nihon Shoki* (720), livro I"],
    },
    "tsukuyomi": {
      names: "Tsukuyomi-no-Mikoto. O nome é entendido em geral como “contar as luas”, os meses.",
      body: [
        "Tsukuyomi nasceu do olho direito de Izanagi e recebeu a noite. Depois disso, o *Kojiki* não diz mais nada sobre ele. O silêncio chama a atenção numa obra tão atenta aos dois irmãos.",
        "A única aventura está numa versão do *Nihon Shoki*: ele mata a deusa dos alimentos, Uke Mochi, e Amaterasu se recusa a vê-lo de novo. É uma explicação simples para algo que todos veem, o sol e a lua ocupando o céu em horas diferentes. No *Kojiki*, um episódio muito parecido é atribuído a Susanoo. Até o sexo da divindade é suposto: os textos antigos não o deixam claro.",
      ],
      cult: "Tem santuários discretos, entre eles dois ligados ao grande santuário de Ise. A contagem das luas marcava o calendário e o trabalho no campo.",
      stories: ["tsukuyomi-e-uke-mochi", "o-nascimento-dos-tres-filhos-nobres"],
      from: ["*Nihon Shoki* (720), livro I", "*Kojiki* (712), livro I"],
    },
    "izanagi-e-izanami": {
      names: "“O que convida” e “a que convida”.",
      body: [
        "São o primeiro casal a agir no mundo. Com uma lança, fazem a primeira ilha; com um casamento, todas as outras, e depois os deuses do vento, das árvores e das montanhas. A criação, aqui, é um nascimento, e por isso também traz perigo: Izanami morre ao dar à luz o fogo.",
        "A segunda parte da história separa os dois para sempre. Izanagi vai buscá-la entre os mortos, quebra a promessa de não olhar e foge do que vê. Na fronteira, com uma rocha entre eles, trocam as últimas palavras: ela matará mil pessoas por dia, e ele fará nascer mil e quinhentas. Izanami passa a ser a grande deusa de Yomi, e Izanagi, ao se purificar, gera o sol, a lua e a tempestade.",
      ],
      cult: "No santuário Izanagi, na ilha de Awaji, que a tradição conta como a primeira das ilhas nascidas do casal, e no de Taga, na província de Shiga.",
      stories: ["izanagi-e-izanami-criam-as-ilhas", "a-morte-de-izanami", "izanagi-desce-a-yomi", "o-nascimento-dos-tres-filhos-nobres"],
      from: ["*Kojiki* (712), livro I", "*Nihon Shoki* (720), livro I"],
    },
    "ninigi": {
      names: "Ninigi-no-Mikoto. O nome completo, bem mais longo, evoca a fartura das espigas de arroz.",
      body: [
        "Ninigi não era a primeira escolha. O pai dele deveria descer para governar a terra, mas, enquanto se preparava, nasceu o filho, e a missão passou para o menino. Desceu entre nuvens, com os três tesouros e um cortejo de deuses, e tocou o chão no alto do monte Takachiho.",
        "Suas histórias falam de escolhas apressadas. Prefere a princesa das flores à das rochas, e a vida de seus descendentes fica breve. Quando a esposa engravida em uma noite, ele duvida dela; Konohanasakuya-hime entra numa cabana, ateia fogo e dá à luz entre as chamas, sem se queimar, para provar que os filhos são dele. O bisneto de Ninigi, Jimmu, é o primeiro imperador da tradição.",
      ],
      cult: "No santuário de Kirishima, no sul de Kyushu, perto dos montes onde se diz que ele desceu.",
      stories: ["a-descida-de-ninigi", "umisachi-e-yamasachi"],
      from: ["*Kojiki* (712), livro I", "*Nihon Shoki* (720), livro II"],
    },
  },

  chinese: {
    "pangu": {
      names: "Também grafado P'an-ku.",
      body: [
        "Pangu não reina, não julga e não atende preces: trabalha. Nasce dentro do caos, separa o céu da terra e fica de pé entre os dois por milhares de anos, até ter certeza de que não vão se juntar. Quando enfim morre, o corpo dele vira a paisagem.",
        "Embora conte o começo de tudo, é um mito relativamente tardio. Os clássicos mais antigos não o mencionam, e o primeiro registro conhecido é do século III d.C. Alguns estudiosos procuram sua origem entre povos do sul da China; outros notam a semelhança com histórias indianas. Um texto posterior acrescenta um detalhe pouco lisonjeiro: os seres humanos teriam vindo dos parasitas de seu corpo.",
      ],
      cult: "Há templos dedicados a ele, sobretudo no sul da China, mas o lugar dele é antes o das histórias de origem do que o do culto diário.",
      stories: ["pangu-separa-o-ceu-e-a-terra"],
      from: ["Xu Zheng, *Sanwu Liji* (século III), conhecido por citações posteriores", "Anne Birrell, *Chinese Mythology: An Introduction* (1993)"],
    },
    "nuwa": {
      names: "Também Nügua ou Nü Wa.",
      body: [
        "Nüwa aparece quando o mundo está incompleto ou quebrado. Falta gente, e ela molda a humanidade no barro. O céu racha, e ela derrete pedras de cinco cores para remendá-lo. É uma deusa de mãos ocupadas, mais artesã do que rainha.",
        "Um poema antigo, as *Perguntas ao Céu*, já indagava: se Nüwa fez os corpos de todos, quem fez o dela? Na arte da dinastia Han, ela surge com cauda de serpente entrelaçada à de Fuxi; ela segura o compasso e ele, o esquadro, instrumentos que dão ordem ao céu redondo e à terra quadrada.",
      ],
      cult: "No Palácio da Imperatriz Wa, em Shexian, na província de Hebei, que recebe grandes cerimônias. Casais a procuravam para pedir filhos e um bom casamento.",
      stories: ["nuwa-cria-a-humanidade", "nuwa-repara-o-ceu", "fuxi-e-os-oito-trigramas"],
      from: ["*Huainanzi* (século II a.C.), capítulo 6", "*Perguntas ao Céu* (*Tianwen*), nos *Cantos de Chu*", "*Fengsu Tongyi* (século II), citado em obras posteriores"],
    },
    "fuxi": {
      names: "Também Paoxi. A tradição o coloca entre os Três Soberanos.",
      body: [
        "Fuxi pertence ao tempo em que os homens ainda precisavam aprender tudo. Inventou as redes de caça e de pesca, segundo uma tradição ao observar as aranhas; olhando o céu, os animais e o próprio corpo, desenhou os oito trigramas, capazes de resumir em três linhas qualquer situação do mundo.",
        "Muitas histórias o fazem irmão e marido de Nüwa. Numa delas, os dois são os únicos sobreviventes de uma grande inundação e perguntam ao céu se podem se casar para repovoar a terra. Ele fica entre o deus e o ancestral: tem corpo de serpente, mas as crônicas lhe dão uma capital e um lugar na lista dos reis.",
      ],
      cult: "Em Huaiyang, na província de Henan, onde se mostra seu túmulo e se faz uma grande feira em sua honra no segundo mês lunar.",
      stories: ["fuxi-e-os-oito-trigramas"],
      from: ["*I Ching*, *Grande Comentário* (*Xici*)", "Anne Birrell, *Chinese Mythology: An Introduction* (1993)"],
    },
    "imperador-de-jade": {
      names: "Yùhuáng Dàdì, “Grande Imperador de Jade”. No uso popular, também Avô Celestial.",
      body: [
        "O céu chinês funciona como um império, e o Imperador de Jade está no topo. Abaixo dele há ministros, generais, juízes e deuses locais, que enviam relatórios. O Deus do Fogão, por exemplo, sobe todo fim de ano para contar como cada família se comportou, e muita gente lhe adoça a boca com melado antes da viagem.",
        "O culto cresceu tarde: foi no século XI que o imperador Zhenzong, da dinastia Song, lhe deu honras oficiais. Na literatura, sua corte costuma ser tratada com ironia. Em *Jornada ao Oeste*, ele não consegue controlar um macaco e precisa pedir ajuda ao Buda.",
      ],
      cult: "Seu aniversário é celebrado no nono dia do primeiro mês lunar, com oferendas ao amanhecer, sobretudo em Fujian, em Taiwan e no Sudeste Asiático.",
      stories: ["sun-wukong-desafia-o-ceu"],
      from: ["*Jornada ao Oeste* (século XVI), capítulos 1 a 7", "Lihui Yang e Deming An, *Handbook of Chinese Mythology* (2005)"],
    },
    "hou-yi": {
      names: "Também Yi, o Arqueiro.",
      body: [
        "Hou Yi salva o mundo e é castigado por isso. Derruba nove dos dez sóis que queimavam a terra, mata os monstros que atacavam as pessoas, e, nos recontos mais conhecidos, o pai dos sóis o condena a viver como mortal. O elixir que poderia salvá-lo acaba levando sua esposa, Chang'e, para a lua.",
        "O fim também é amargo. Pang Meng, seu aluno, aprendeu tudo o que ele sabia e percebeu que só havia no mundo um arqueiro melhor. Matou o mestre para ser o primeiro. O filósofo Mêncio discutia o caso no século IV a.C. e concluía que o próprio Yi tinha parte da culpa, por ter escolhido mal o discípulo.",
      ],
      cult: "É lembrado no Festival do Meio do Outono, junto com Chang'e, quando as famílias se reúnem para ver a lua cheia.",
      stories: ["hou-yi-e-os-dez-sois", "change-e-a-lua"],
      from: ["*Huainanzi* (século II a.C.), capítulos 6 e 8", "*Clássico das Montanhas e dos Mares*", "*Mêncio*, 4B.24 (Pang Meng)"],
    },
  },

  celtic: {
    "dagda": {
      names: "In Dagda, “o bom deus”. Também Eochaid Ollathair, “pai de todos”.",
      body: [
        "O Dagda é enorme em tudo. Sua clava mata com uma ponta e devolve a vida com a outra; o caldeirão alimenta quem chegar; a harpa só toca quando ele a chama, com palavras que evocam o verão e o inverno. “Bom”, no nome dele, quer dizer capaz de fazer bem qualquer coisa, e não bondoso.",
        "Os textos medievais também se divertem com ele: túnica curta demais, barriga cheia de mingau, a clava tão pesada que deixa um sulco no chão. Depois da batalha contra os fomorianos, ele recupera a harpa roubada, chama-a pelo nome e toca três melodias: uma faz chorar, outra faz rir e a última adormece os inimigos.",
      ],
      cult: "Não há descrição de seu culto. As histórias o ligam a Brú na Bóinne, o monumento de Newgrange, que ele perde para o filho Aengus por um jogo de palavras.",
      stories: ["o-mingau-do-dagda", "a-segunda-batalha-de-mag-tuired", "o-sonho-de-aengus", "nuada-e-a-mao-de-prata", "a-chegada-dos-tuatha-de-danann"],
      from: ["*Cath Maige Tuired* (*A Segunda Batalha de Mag Tuired*)", "*Mesca Ulad* (a clava)", "*De Gabáil in t-Sída* (a posse do Brú)"],
    },
    "lugh": {
      names: "Samildánach, “hábil em todas as artes”, e Lámfada, “de braço longo”. Aparentado ao Lugus gaulês e ao Lleu galês.",
      body: [
        "Lugh descende dos dois lados da guerra: o pai é dos Tuatha Dé Danann, e a mãe, filha de Balor, o rei fomoriano. Chega a Tara como desconhecido e convence o porteiro com um argumento simples: há mestres em cada arte, mas nenhum que as domine todas.",
        "Sua lança e sua funda são armas de longe, e é com uma pedra certeira que ele vence o avô. A vitória tem um lado prático, porque ele poupa o inimigo Bres em troca do segredo de arar, semear e colher. Séculos depois, no épico do Ulster, aparece para tratar as feridas do filho, Cú Chulainn, e lutar em seu lugar enquanto ele dorme.",
      ],
      cult: "Lughnasadh, a festa do começo da colheita, em 1º de agosto, traz o nome dele. Dizia-se que Lugh a criou em memória de Tailtiu, sua mãe de criação.",
      stories: ["lugh-nos-portoes-de-tara", "a-segunda-batalha-de-mag-tuired", "como-cu-chulainn-ganhou-o-nome", "a-chegada-dos-tuatha-de-danann", "o-mingau-do-dagda"],
      from: ["*Cath Maige Tuired*", "*Táin Bó Cúailnge*", "*Lebor Gabála Érenn* (Tailtiu)"],
    },
    "morrigan": {
      names: "O nome é entendido como “rainha fantasma” ou “grande rainha”.",
      body: [
        "A Morrígan não luta com exércitos: decide o ânimo deles. Grita, profetiza, espalha pavor e pousa como corvo sobre os mortos. Em vários textos é uma de três irmãs, ao lado de Badb e Macha, e os nomes se trocam de uma história para outra.",
        "Oferece ajuda, e recusá-la custa caro. Une-se ao Dagda antes da batalha contra os fomorianos e lhe promete a derrota do inimigo. Cú Chulainn a despreza e passa a tê-la contra si. No fim da guerra, é ela quem anuncia a vitória e, em seguida, recita uma profecia sombria sobre o fim do mundo.",
      ],
      cult: "Não restou descrição de um culto. A tradição a liga à caverna de Oweynagat, em Rathcroghan, vista como uma entrada do Outro Mundo.",
      stories: ["cu-chulainn-e-a-morrigan", "a-segunda-batalha-de-mag-tuired"],
      from: ["*Cath Maige Tuired*", "*Táin Bó Cúailnge*", "*Táin Bó Regamna*"],
    },
    "brigid": {
      names: "Também Bríg e Brígida. O nome vem de uma raiz que significa “elevada”.",
      body: [
        "O *Glossário de Cormac*, escrito por volta do ano 900, descreve três irmãs com o mesmo nome, todas filhas do Dagda: uma protege os poetas, outra os médicos e a terceira os ferreiros. As três artes têm algo em comum: transformam uma coisa em outra, como faz o fogo.",
        "A narrativa mais marcante sobre ela é curta. Casada com Bres para selar a paz com os fomorianos, perde na guerra o filho Ruadán e chora sobre o corpo dele. O texto diz que foi a primeira vez que se ouviu na Irlanda o *keening*, o lamento cantado pelos mortos.",
      ],
      cult: "Imbolc, em 1º de fevereiro, abre a primavera irlandesa e é também o dia de Santa Brígida de Kildare. Até onde a santa herdou traços da deusa é assunto em debate.",
      stories: [],
      from: ["*Sanas Cormaic* (*Glossário de Cormac*)", "*Cath Maige Tuired* (o lamento por Ruadán)"],
    },
    "manannan-mac-lir": {
      names: "“Filho do mar”. Em galês, Manawydan fab Llŷr.",
      body: [
        "Para Manannán, o mar é um campo. No poema da viagem de Bran, ele vem ao encontro do navegante conduzindo um carro sobre as ondas e explica: onde Bran vê água, ele vê uma planície florida; os peixes são bezerros e cordeiros. O Outro Mundo está ali, para quem souber olhar.",
        "É senhor desse mundo ao lado e das passagens até ele. Tem um manto de névoa que esconde ou separa: sacudiu-o entre a esposa, Fand, e Cú Chulainn, para que os dois nunca mais se encontrassem. Seus porcos, mortos e comidos num dia, estão vivos no dia seguinte. É amigo dos outros deuses, mas costuma estar um pouco à parte deles.",
      ],
      cult: "A Ilha de Man guarda seu nome e a lenda de que ele a esconde na neblina. Lá, uma tradição lhe atribui um tributo anual de juncos no meio do verão.",
      stories: [],
      from: ["*Immram Brain* (*A Viagem de Bran*)", "*Serglige Con Culainn* (*A Doença de Cú Chulainn*)", "*Echtra Cormaic* (*A Aventura de Cormac*), sobre os porcos"],
    },
  },

  african: {
    "exu": {
      names: "Èṣù em yorubá; também Elegbara. É Eleguá em Cuba e tem parentesco com Legba, do povo fon.",
      body: [
        "Nada circula sem Exu. Ele leva as oferendas, traz as respostas e está em todo lugar onde há troca: a encruzilhada, o mercado, a porta, a conversa. Come primeiro porque é ele quem abre a comunicação com os outros orixás.",
        "Também desarruma, para mostrar o que estava mal arrumado. Um verso muito citado diz que Exu matou um pássaro ontem com a pedra que atirou hoje. Missionários cristãos o confundiram com o diabo, e essa leitura alimenta até hoje a intolerância contra as religiões de matriz africana. Na tradição yorubá, ele não é um espírito do mal: é o princípio do movimento, cobra e recompensa conforme o que se faz.",
      ],
      cult: "Na África Ocidental, no candomblé e em outras religiões da diáspora, é saudado no começo das cerimônias. No Brasil, a segunda-feira costuma ser seu dia, e a saudação é “Laroiê!”.",
      stories: ["exu-e-o-chapeu-de-duas-cores"],
      from: ["Tradição oral yorubá e afro-brasileira", "Pierre Verger, *Orixás* (1981)", "Reginaldo Prandi, *Mitologia dos Orixás* (2001)"],
    },
    "ogum": {
      names: "Ògún em yorubá; Ogún em Cuba, Ogou no Haiti.",
      body: [
        "Ogum vai na frente. Foi ele quem abriu a mata para os outros orixás, e continua sendo dele tudo o que corta caminho: o facão, o arado, o trilho do trem, o bisturi. Quem trabalha com metal trabalha com algo que lhe pertence.",
        "O mesmo ferro que planta também mata, e as histórias não separam as duas coisas. Em Irê, tomado pela fúria, Ogum atacou a própria gente e nunca deixou de carregar o remorso. Talvez por isso seja também o orixá da palavra dada: em tribunais da Nigéria, é possível jurar sobre um pedaço de ferro.",
      ],
      cult: "Na Nigéria, em cidades como Irê e Ondo. No Brasil, a saudação é “Ogunhê!” e o dia, terça-feira; foi associado a São Jorge no Rio de Janeiro e a Santo Antônio na Bahia.",
      stories: ["ogum-abre-o-caminho", "obaluae-e-o-manto-de-palha", "oia-e-a-pele-de-bufalo", "nana-e-o-barro-da-vida"],
      from: ["Tradição oral yorubá e afro-brasileira", "Sandra T. Barnes (org.), *Africa's Ogun* (1989)", "Pierre Verger, *Orixás* (1981)"],
    },
    "xango": {
      names: "Ṣàngó em yorubá; Changó em Cuba. Também Jakuta, “o que luta com pedras”.",
      body: [
        "Xangô é ao mesmo tempo um rei lembrado e uma força da natureza. A tradição o coloca na lista dos soberanos de Oyó, com um temperamento que lhe custou o trono. Morto o homem, ficou o trovão: quando um raio cai, é ele que mostra que continua reinando.",
        "Sua justiça é rápida e pública. Machados de pedra pré-históricos encontrados no chão eram tidos como as pedras que ele lança do céu e iam para os altares. Gosta de festa, de comida farta e do som do tambor batá. Três esposas o acompanham nas histórias, Oiá, Oxum e Obá, e Oiá é a que vai com ele à guerra.",
      ],
      cult: "Foi o orixá da corte de Oyó. No Brasil, a saudação é “Kaô Kabecilê!” e o dia, quarta-feira; em Pernambuco, “xangô” virou o próprio nome da religião.",
      stories: ["xango-rei-de-oyo", "oia-e-a-pele-de-bufalo"],
      from: ["Tradição oral de Oyó e afro-brasileira", "Samuel Johnson, *The History of the Yorubas* (1921)", "Pierre Verger, *Orixás* (1981)"],
    },
    "oxum": {
      names: "Ọ̀ṣun em yorubá; Ochún em Cuba. É também o nome de um rio da Nigéria.",
      body: [
        "Oxum é a água que faz viver: a do rio, a do ventre, a que falta quando ela se ofende. Os orixás aprenderam isso quando tentaram organizar o mundo sem ela e tudo secou. Ela não discutiu nem ameaçou; foi embora, e a ausência bastou.",
        "O espelho e o ouro com que aparece não significam só vaidade. Falam de riqueza, de conhecimento de si e do poder de atrair em vez de forçar. É também quem cuida das crianças pequenas, e algumas histórias lhe dão a arte de ler os búzios, aprendida de Exu ou de Orunmilá, conforme a versão.",
      ],
      cult: "No bosque sagrado de Osogbo, na Nigéria, com festival anual em agosto. No Brasil, a saudação é “Ora yê yê ô!”, o dia é o sábado e a cor, o amarelo-ouro.",
      stories: ["oxum-e-o-conselho-dos-orixas"],
      from: ["Tradição oral yorubá e afro-brasileira", "Pierre Verger, *Orixás* (1981)", "Joseph M. Murphy e Mei-Mei Sanford (orgs.), *Ọ̀ṣun across the Waters* (2001)"],
    },
    "oxossi": {
      names: "Ọ̀ṣọ́ọ̀sì em yorubá; Ochosi em Cuba. No Brasil também é chamado Odé, “caçador”.",
      body: [
        "Oxóssi tinha uma flecha só e não podia errar. A história resume o que se espera dele: calma, atenção e nenhum desperdício. O caçador conhece a mata, encontra a comida e descobre os lugares onde a aldeia pode se instalar, e por isso também é ligado à fartura e ao conhecimento.",
        "É próximo de Ogum, que em muitos relatos é seu irmão e lhe ensinou a caçar. Na tradição afro-brasileira, une-se a Oxum e com ela tem Logunedé, que vive parte do tempo na mata do pai e parte nas águas da mãe.",
      ],
      cult: "O culto quase desapareceu em Ketu, na África, depois que a cidade foi destruída e muitos de seus habitantes foram escravizados. No Brasil, ele se tornou um dos orixás mais queridos: a saudação é “Okê Arô!” e o dia, quinta-feira.",
      stories: ["oxossi-o-cacador-de-uma-flecha-so"],
      from: ["Tradição oral yorubá e afro-brasileira", "Pierre Verger, *Orixás* (1981)", "Reginaldo Prandi, *Mitologia dos Orixás* (2001)"],
    },
    "iemanja": {
      names: "Yemọja em yorubá, contração de uma frase que quer dizer “mãe cujos filhos são peixes”. Yemayá em Cuba.",
      body: [
        "Na Nigéria, Iemanjá é um rio. Do outro lado do Atlântico, tornou-se o mar. A mudança acompanha a história de quem a trouxe: pessoas escravizadas que cruzaram o oceano e reencontraram nele a mãe que conheciam.",
        "Mãe é a palavra que mais a descreve. Criou Obaluaê quando ele foi abandonado e, em muitas tradições, deu à luz boa parte dos orixás. Acolhe, mas não se diminui: quando o marido zomba de seu corpo, ela parte e vira água. No Brasil, também cuida das cabeças, isto é, do equilíbrio de cada pessoa.",
      ],
      cult: "Em Abeokuta, na Nigéria, junto ao rio Ogun. No Brasil, a saudação é “Odoyá!”; a festa de 2 de fevereiro, no Rio Vermelho, em Salvador, reúne multidões com presentes para o mar.",
      stories: ["iemanja-e-o-rio", "obaluae-e-o-manto-de-palha"],
      from: ["Tradição oral yorubá e afro-brasileira", "Pierre Verger, *Orixás* (1981)", "Reginaldo Prandi, *Mitologia dos Orixás* (2001)"],
    },
  },

  mesoamerican: {
    "quetzalcoatl-kukulkan": {
      names: "Em náuatle, “serpente de penas de quetzal”. Kukulkán em maia iucateque e Gucumatz em k'iche'.",
      body: [
        "Uma serpente rasteja e um pássaro voa: a serpente emplumada junta a terra e o céu. Nos mitos astecas, é Quetzalcóatl quem trabalha pelos homens. Vai ao mundo dos mortos buscar os ossos de que serão feitos, dá o próprio sangue para animá-los e segue uma formiga para lhes trazer o milho.",
        "Como Ehécatl, é o vento que varre o caminho para a chuva. Seu nome também foi usado por um sacerdote-rei de Tula, e as fontes misturam o deus e o homem. A serpente emplumada é bem mais antiga que os astecas: já cobre a fachada de um templo de Teotihuacan do século III.",
      ],
      cult: "Em Cholula, onde ficava seu grande centro de peregrinação. Em Chichén Itzá, perto dos equinócios, um jogo de sombras desenha uma serpente na escadaria da pirâmide de Kukulkán.",
      stories: ["quetzalcoatl-desce-a-mictlan", "quetzalcoatl-e-o-milho", "tlaltecuhtli-e-a-criacao-da-terra", "a-queda-de-quetzalcoatl", "os-cinco-sois"],
      from: ["*Leyenda de los Soles* (1558)", "*Anales de Cuauhtitlan* (século XVI)", "Bernardino de Sahagún, *Códice Florentino*, livros I e III"],
    },
    "tezcatlipoca": {
      names: "Em náuatle, “espelho fumegante”. Também Titlacahuan, “aquele de quem somos escravos”.",
      body: [
        "Tezcatlipoca vê tudo no espelho de obsidiana e não deve explicações a ninguém. Dá riqueza e a tira, eleva um homem e o derruba. As preces astecas guardadas por Sahagún falam dele como de alguém que está em toda parte, invisível como a noite e o vento.",
        "É rival de Quetzalcóatl e também seu parceiro. Juntos fazem a terra do corpo de Tlaltecuhtli; separados, destroem os sóis um do outro. Costuma aparecer sem um dos pés, trocado por um espelho ou por uma serpente. O jaguar, cuja pele manchada lembra o céu noturno, é seu animal.",
      ],
      cult: "Na festa de Toxcatl, um jovem escolhido vivia um ano como a imagem do deus, com honras e flautas, e era sacrificado ao fim. A cerimônia lembrava como a fortuna passa.",
      stories: ["a-queda-de-quetzalcoatl", "tlaltecuhtli-e-a-criacao-da-terra", "os-cinco-sois"],
      from: ["Bernardino de Sahagún, *Códice Florentino*, livros I, II, III e VI", "*Historia de los mexicanos por sus pinturas* (século XVI)"],
    },
    "huitzilopochtli": {
      names: "Em náuatle, o nome reúne “beija-flor” e “esquerda”, o lado que os mexicas ligavam ao sul.",
      body: [
        "Huitzilopochtli é o deus de um povo em particular. Era dos mexicas quando estes ainda vagavam sem terra: falava aos sacerdotes, marcava as paradas e prometia um lugar. Quando Tenochtitlan se tornou poderosa, ele cresceu com ela e passou a dividir o alto do maior templo com Tlaloc.",
        "Nasceu armado, para defender a mãe. O combate no monte Coatepec foi lido como o do sol que vence a noite, e a guerra, como o dever de alimentá-lo. Os guerreiros mortos acompanhavam o sol por quatro anos e depois, dizia-se, viravam aves de penas ricas, que sugavam as flores como os beija-flores.",
      ],
      cult: "No Templo Mayor, no centro da atual Cidade do México. Na festa de Panquetzaliztli, os mexicas encenavam seu nascimento e comiam uma imagem do deus feita de massa de sementes.",
      stories: ["o-nascimento-de-huitzilopochtli", "a-fundacao-de-tenochtitlan"],
      from: ["Bernardino de Sahagún, *Códice Florentino*, livros II e III", "Diego Durán, *Historia de las Indias de Nueva España* (século XVI)"],
    },
    "tlaloc": {
      names: "Aparentado a Chaac, entre os maias, e a Cocijo, entre os zapotecas.",
      body: [
        "Tlaloc é fácil de reconhecer: olhos rodeados por anéis, como óculos, e presas compridas. Vive nas montanhas, onde as nuvens se juntam, e tem ajudantes, os tlaloques, que guardam a água em grandes vasos. Quando batem neles, ouve-se o trovão.",
        "Uma fonte antiga diz que há quatro tipos de água nesses vasos: uma boa, que faz crescer o milho, e outras que trazem mofo, gelo ou seca. É esse o poder dele, dar a chuva ou estragá-la. Quem morria afogado ou atingido por um raio ia para seu paraíso, Tlalocan, um lugar sempre verde onde não faltava comida.",
      ],
      cult: "No Templo Mayor, ao lado de Huitzilopochtli, e no alto do monte Tláloc, a leste da cidade. As fontes e a arqueologia registram também o sacrifício de crianças para pedir chuva.",
      stories: ["os-cinco-sois", "a-viagem-a-mictlan"],
      from: ["*Historia de los mexicanos por sus pinturas* (século XVI)", "Bernardino de Sahagún, *Códice Florentino*, livros I, II e III"],
    },
    "hunahpu-e-xbalanque": {
      names: "Em k'iche'. O sentido dos nomes é discutido; o de Xbalanqué costuma ser ligado ao jaguar e ao sol.",
      body: [
        "Os gêmeos cresceram na casa da avó com dois meios-irmãos invejosos, que acabaram transformados em macacos. Um rato lhes mostrou, escondido no teto, o equipamento de jogar bola do pai. Eles jogaram, fizeram barulho e, como antes acontecera com o pai, foram chamados a Xibalbá.",
        "Não vencem pela força. Mandam um mosquito descobrir os nomes dos senhores da morte, poupam as tochas que deveriam queimar, trocam uma cabeça por uma abóbora. Por fim, entendem que o único modo de derrotar a morte é passar por ela, deixam-se queimar e voltam. Subiram ao céu como o sol e a lua.",
      ],
      cult: "Mais heróis do que deuses de altar. Vasos maias do período clássico, muito anteriores ao texto do *Popol Vuh*, já mostram um par de jovens ligado a cenas parecidas.",
      stories: ["os-gemeos-herois-em-xibalba", "os-gemeos-e-vucub-caquix", "hun-hunahpu-e-a-arvore-de-cabacas"],
      from: ["*Popol Vuh*, na cópia de Francisco Ximénez (início do século XVIII)", "Dennis Tedlock, *Popol Vuh* (1985)"],
    },
  },
};

/* Figuras parecidas em tradições diferentes. Cada par aparece nas duas páginas, com a mesma nota.
   É semelhança de papel ou de história, não prova de origem comum. */
window.MYTHOS_DATA.deityKin = [
  ["greek/zeus", "african/xango", "Os dois castigam com o raio. Zeus sempre foi deus; Xangô foi rei em Oyó antes de se tornar orixá."],
  ["greek/zeus", "mesopotamian/marduk", "Deuses mais jovens que vencem uma guerra e recebem dos outros o direito de reinar."],
  ["greek/zeus", "chinese/imperador-de-jade", "Ambos governam o céu, mas Zeus reina sobre uma família briguenta e o Imperador de Jade, sobre uma burocracia."],
  ["norse/thor", "african/xango", "Senhores do trovão com uma arma que é sua marca: o martelo Mjölnir e o oxé, o machado de duas lâminas."],
  ["norse/thor", "japanese/susanoo", "Deuses de temperamento tempestuoso que enfrentam uma serpente gigantesca. Susanoo mata a sua; Thor só acaba com a dele no Ragnarök, e morre."],
  ["norse/thor", "mesoamerican/tlaloc", "O trovão também anuncia a chuva: Adão de Bremen escreveu que Thor governava o tempo e as colheitas, como Tlaloc."],
  ["norse/thor", "celtic/dagda", "Fortes, comilões e um tanto cômicos, com uma arma pesada que também devolve a vida: a clava do Dagda e o martelo que ressuscita os bodes de Thor."],
  ["greek/atena", "celtic/brigid", "Protegem quem sabe fazer bem alguma coisa: Atena, tecelãs e artesãos; Brigid, poetas, médicos e ferreiros."],
  ["greek/atena", "celtic/morrigan", "Deusas da guerra que se aproximam de um herói e às vezes tomam forma de ave. Atena ampara o seu; a Morrígan, recusada, persegue o dela."],
  ["greek/poseidon", "celtic/manannan-mac-lir", "Ambos cruzam as ondas num carro. O mar de Poseidon é ameaça; o de Manannán é passagem para o Outro Mundo."],
  ["greek/poseidon", "african/iemanja", "O mar com dois rostos: a força que sacode a terra e a mãe que acolhe."],
  ["greek/apolo", "hindu/krishna", "A música faz parte do poder dos dois: a lira de Apolo e a flauta de Krishna."],
  ["greek/apolo", "mesopotamian/utu-shamash", "Utu é o próprio sol e tudo vê; Apolo só mais tarde foi identificado com ele."],
  ["greek/hermes", "african/exu", "Mensageiros que vivem nos caminhos e nas passagens, e que se divertem pregando peças."],
  ["greek/hermes", "norse/odin", "Guias de mortos e viajantes disfarçados. Os romanos viram Mercúrio no deus germânico, e por isso o dia de Mercúrio virou o dia de Woden."],
  ["greek/hermes", "celtic/lugh", "César escreveu que os gauleses honravam sobretudo Mercúrio, inventor de todas as artes. Muitos estudiosos veem ali Lugus, parente de Lugh."],
  ["mesopotamian/anu", "chinese/imperador-de-jade", "Autoridade máxima do céu, a quem se apela, mas que raramente resolve as coisas em pessoa."],
  ["mesopotamian/enki-ea", "hindu/vishnu", "Avisam um homem justo de que o dilúvio vem e o mandam construir um barco."],
  ["mesopotamian/enki-ea", "chinese/nuwa", "Criam a humanidade a partir do barro."],
  ["mesopotamian/enki-ea", "mesoamerican/quetzalcoatl-kukulkan", "Ficam do lado dos humanos: ajudam a criá-los e depois a sobreviver."],
  ["mesopotamian/inanna-ishtar", "norse/freyja", "Amor e guerra na mesma deusa, sem contradição."],
  ["mesopotamian/inanna-ishtar", "celtic/morrigan", "Oferecem amor a um herói, são rejeitadas e se vingam: Ishtar de Gilgamesh, a Morrígan de Cú Chulainn."],
  ["mesopotamian/utu-shamash", "egyptian/ma-at", "Justiça e luz andam juntas: Shamash julga porque vê tudo, e Ma'at viaja na barca do sol."],
  ["mesopotamian/marduk", "chinese/pangu", "O mundo é feito de um corpo. Marduk usa o da inimiga; Pangu dá o próprio."],
  ["norse/odin", "egyptian/horus", "Deuses de um olho perdido. O de Hórus é curado e vira amuleto; o de Odin fica para sempre na fonte."],
  ["norse/odin", "chinese/fuxi", "Descobrem sinais que explicam o mundo: as runas e os trigramas."],
  ["norse/odin", "hindu/shiva", "Buscam poder na privação, à margem dos outros deuses: um pendurado na árvore, o outro em meditação na montanha."],
  ["norse/loki", "african/exu", "Perturbam a ordem pela astúcia. A diferença importa: Exu é cultuado e mantém o mundo em movimento; Loki acaba por levá-lo ao fim."],
  ["norse/loki", "mesoamerican/tezcatlipoca", "Provocam a queda de um rival luminoso, Baldur ou Quetzalcóatl, sem levantar a arma eles mesmos."],
  ["norse/freyja", "egyptian/isis", "Mestras da magia, saem pelo mundo à procura do marido ausente."],
  ["norse/freyja", "hindu/lakshmi", "O ouro as acompanha: Freyja chora lágrimas de ouro, e moedas caem das mãos de Lakshmi."],
  ["norse/tyr", "egyptian/ma-at", "Ligados à justiça e à palavra dada. Ma'at é a ordem que não se quebra; Tyr perde a mão por tê-la quebrado."],
  ["egyptian/ra", "japanese/amaterasu", "O sol como soberano e antepassado dos reis. Quando se afastam, o mundo sofre."],
  ["egyptian/ra", "mesoamerican/huitzilopochtli", "O sol precisa vencer a noite todos os dias, e os homens ajudam com ritos."],
  ["egyptian/ra", "hindu/brahma", "Surgem das águas do começo e dão início à criação."],
  ["egyptian/osiris", "japanese/izanagi-e-izanami", "Osíris e Izanami morrem e passam a reinar entre os mortos. Nos dois casos, quem ficou vai atrás: Ísis consegue recompor o marido; Izanagi foge."],
  ["egyptian/osiris", "mesoamerican/hunahpu-e-xbalanque", "Passam pela morte e a transformam: Osíris reina sobre ela, os gêmeos a derrotam."],
  ["egyptian/isis", "african/iemanja", "Mães protetoras ligadas às águas. No mundo romano, Ísis também cuidava dos navegantes."],
  ["egyptian/horus", "japanese/ninigi", "Fazem a ponte entre os deuses e o trono: o faraó é Hórus vivo, e o imperador descende de Ninigi."],
  ["hindu/brahma", "chinese/pangu", "Nos dois mitos há um ovo no começo: as *Leis de Manu* dizem que Brahma nasceu de um ovo de ouro, e Pangu despertou dentro do seu."],
  ["hindu/shiva", "mesoamerican/tezcatlipoca", "Destruir faz parte de criar: os dois participam do fim de um mundo e do começo de outro."],
  ["hindu/lakshmi", "african/oxum", "Beleza, ouro e fertilidade. Quando vão embora, a prosperidade vai junto."],
  ["japanese/tsukuyomi", "mesoamerican/hunahpu-e-xbalanque", "Irmãos no céu: Tsukuyomi e Amaterasu são a lua e o sol, como os gêmeos no fim de sua história."],
  ["japanese/izanagi-e-izanami", "chinese/fuxi", "Casais do começo do mundo, muitas vezes entendidos como irmãos. Fuxi faz par com Nüwa."],
  ["chinese/fuxi", "mesoamerican/quetzalcoatl-kukulkan", "Metade serpente, metade mestre: ensinam aos homens as artes de viver."],
  ["chinese/hou-yi", "african/oxossi", "Arqueiros que salvam o povo de uma ameaça vinda do céu: nove sóis e um pássaro gigante."],
  ["celtic/brigid", "african/ogum", "A forja é deles: o fogo e o metal como saber que transforma."],
  ["african/oxum", "mesoamerican/tlaloc", "Dão ou retiram a água. Quando são esquecidos, a chuva para."],
];
