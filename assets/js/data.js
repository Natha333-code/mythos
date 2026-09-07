/* Conteúdo do site MYTHOS — textos originais escritos a partir de pesquisa factual. */
window.MYTHOS_DATA = {

  order: ["greek", "mesopotamian", "norse", "egyptian", "celtic", "hindu", "japanese", "chinese", "african", "mesoamerican"],

  mythologies: {

    // ======================================================================
    // GRECO-ROMANA — completa
    // ======================================================================
    greek: {
      code: "GR", name: "Greco-Romana", region: "Grécia e Roma Antigas",
      era: "c. 1200 a.C. – 400 d.C.", color: "var(--c-greek)",
      lat: 37.98, lon: 23.73,
      complete: true,
      tagline: "Deuses do Olimpo e os heróis que desafiaram o destino",
      supreme: { name: "Zeus (Júpiter)", note: "rei dos deuses, senhor do céu e do trovão" },
      creationTheme: "Ordem nascida do caos, em gerações sucessivas: Titãs, depois Olímpicos.",
      afterlife: "Submundo governado por Hades, com os Campos Elísios reservados aos virtuosos.",
      summary: "Do Monte Olimpo aos confins do submundo, os mitos greco-romanos narram a ascensão de Zeus contra os Titãs, os amores e ciúmes dos deuses, e as jornadas de heróis mortais que ousaram desafiar seu destino. Séculos depois, Roma adotaria o mesmo panteão sob novos nomes — Júpiter, Vênus, Marte — mas manteria intactas suas paixões e tragédias.",
      genealogy: [
        { parents: "Cronos & Reia", children: ["Zeus", "Hera", "Poseidon", "Hades", "Deméter", "Héstia"] },
        { parents: "Jápeto & Clímene", children: ["Atlas", "Prometeu", "Epimeteu", "Menécio"] },
        { parents: "Hipérion & Teia", children: ["Hélio", "Selene", "Eos"] },
        { parents: "Zeus & Hera", children: ["Ares", "Hefesto", "Hebe"] },
        { parents: "Zeus & Leto", children: ["Apolo", "Ártemis"] },
        { parents: "Zeus & Maia", children: ["Hermes"] },
        { parents: "Zeus & Sêmele", children: ["Dioniso"] },
        { parents: "Zeus & Deméter", children: ["Perséfone"] },
        { parents: "Zeus & Mnemósine", children: ["As Nove Musas"] },
      ],
      stories: [
        {
          slug: "caixa-de-pandora", title: "A Caixa de Pandora",
          hook: "O primeiro presente dos deuses aos homens trazia, escondido, todo o mal do mundo.",
          tags: ["Criação", "Punição", "Curiosidade"],
          body: [
            "Como vingança por Prometeu ter roubado o fogo para entregá-lo à humanidade, Zeus ordenou que Hefesto moldasse da terra e da água a primeira mulher: Pandora. Cada deus lhe deu um dom — Atena a vestiu e ensinou a tecer, Afrodite deu-lhe beleza irresistível, Hermes lhe deu astúcia e o dom da persuasão.",
            "Os deuses a enviaram para se casar com Epimeteu, irmão de Prometeu, entregando-lhe um jarro selado com a ordem expressa de jamais abri-lo. Mas a curiosidade também era um dom divino, e um dia Pandora não resistiu: ergueu a tampa.",
            "Do jarro escaparam a doença, a fome, a guerra e toda sorte de males, espalhando-se pelo mundo antes que ela conseguisse fechá-lo de novo. Apenas uma coisa permaneceu presa lá dentro: a esperança. Desde então, dizem os gregos, os homens vivem cercados de sofrimento — mas nunca completamente sem esperança.",
          ],
        },
        {
          slug: "voo-de-icaro", title: "O Voo de Ícaro",
          hook: "Um pai e um filho fogem do labirinto de Creta com asas de pena e cera — mas a liberdade tem um preço.",
          tags: ["Hybris", "Tragédia", "Voo"],
          body: [
            "Dédalo, o engenhoso arquiteto que construíra o Labirinto de Creta para aprisionar o Minotauro, acabou preso na própria criação junto com seu filho Ícaro, por ordem do rei Minos. Para escapar pelos ares, construiu duas pares de asas com penas presas por cera de abelha.",
            "Antes de alçar voo, avisou o filho: não voasse baixo demais, pois a umidade do mar pesaria as penas; nem alto demais, pois o calor do sol derreteria a cera. Ícaro, tomado pela euforia inédita de voar, esqueceu o aviso.",
            "Subiu cada vez mais alto, até que o sol amoleceu a cera e as penas se desprenderam uma a uma. Caiu no mar que, desde então, os gregos chamam de Mar Icário — lembrança eterna de que a liberdade recém-conquistada exige limites.",
          ],
        },
        {
          slug: "rapto-de-persefone", title: "O Rapto de Perséfone",
          hook: "Quando Hades leva Perséfone ao submundo, sua mãe Deméter faz a terra inteira definhar de luto.",
          tags: ["Rapto", "Ciclo Natural", "Submundo"],
          body: [
            "Perséfone, filha de Zeus e Deméter, colhia flores num campo quando a terra se abriu e Hades, senhor do submundo, a arrebatou para seu reino — com o consentimento silencioso do próprio Zeus. Deméter, deusa das colheitas, vagou pelo mundo à procura da filha, e onde ela passava a terra secava e as plantações murchavam.",
            "A primeira grande fome do mundo ameaçou apagar a humanidade e, com ela, as oferendas que sustentavam os próprios deuses. Zeus enviou Hermes ao submundo para negociar o retorno de Perséfone — mas Hades, antes de deixá-la partir, ofereceu-lhe algumas sementes de romã.",
            "Bastou que ela as comesse para se ligar magicamente àquele lugar: quem prova o alimento dos mortos não pode deixá-los por completo. Firmou-se então um acordo: Perséfone passaria parte do ano no submundo, como sua rainha, e o restante ao lado da mãe. Enquanto está na superfície, a terra floresce; quando desce, o mundo esfria e emudece — a origem mítica das estações.",
          ],
        },
        {
          slug: "prometeu-rouba-o-fogo", title: "Prometeu Rouba o Fogo",
          hook: "O titã que desafiou Zeus para dar aos mortais a chama da civilização.",
          tags: ["Criação", "Rebeldia"],
          body: [
            "Prometeu, filho do titã Jápeto, lutara ao lado dos Olímpicos na guerra contra os outros titãs — mas nunca deixou de simpatizar com os mortais, que ele próprio teria moldado a partir do barro. Quando Zeus, irritado com uma trapaça de Prometeu na divisão de um sacrifício, retirou o fogo da humanidade, condenando-a ao frio e à escuridão, o titã decidiu agir.",
            "Escondeu uma centelha dentro do caule oco de uma erva-férula e a contrabandeou do Olimpo até a Terra, devolvendo aos homens a chama que os tornaria capazes de cozinhar, forjar metais e erguer cidades — o início da civilização.",
            "Zeus não perdoou a afronta. Como punição a Prometeu, reservou um castigo sem fim (narrado à parte); como punição à humanidade, ordenou a criação de Pandora e do mal que ela traria ao mundo.",
          ],
        },
        {
          slug: "prometeu-acorrentado", title: "Prometeu Acorrentado",
          hook: "Trinta mil anos de tortura por um único ato de compaixão.",
          tags: ["Punição", "Sofrimento Eterno"],
          body: [
            "Por ter roubado o fogo dos deuses, Prometeu foi condenado por Zeus a um castigo pensado para durar para sempre: acorrentado a uma rocha nas montanhas do Cáucaso, exposto ao vento e à chuva, sem qualquer esperança de fuga.",
            "Todos os dias, uma águia — enviada pelo próprio Zeus — descia para devorar seu fígado. E todas as noites, por ser imortal, o órgão se regenerava por completo, apenas para ser devorado de novo na manhã seguinte. Um ciclo de dor concebido para nunca ter fim.",
            "A libertação só viria muitas gerações depois, quando Héracles, cumprindo um de seus próprios trabalhos, atravessou o Cáucaso e matou a águia com uma única flecha, rompendo finalmente as correntes do titã.",
          ],
        },
        {
          slug: "perseu-e-medusa", title: "Perseu e Medusa",
          hook: "O herói que decapitou a Górgona usando um reflexo em vez de olhar diretamente para ela.",
          tags: ["Heroísmo", "Monstro", "Astúcia"],
          body: [
            "Um oráculo previra que o neto do rei Acrísio um dia o mataria; por isso, ao saber que sua filha Dânae dera à luz Perseu (concebido por Zeus em forma de chuva dourada), Acrísio lançou mãe e filho ao mar dentro de um baú fechado. Ambos sobreviveram e Perseu cresceu longe de Argos.",
            "Anos depois, o rei Polidectes, querendo se livrar dele, enviou-o numa missão que parecia impossível: trazer a cabeça de Medusa, uma Górgona cujo olhar transformava em pedra qualquer um que o encontrasse. Com um escudo polido como espelho, uma foice emprestada e sandálias aladas, Perseu conseguiu decapitá-la sem jamais olhar diretamente para ela.",
            "Do sangue derramado no pescoço cortado nasceram o cavalo alado Pégaso e o gigante Crisaor. Na volta, Perseu ainda resgatou a princesa Andrômeda de um monstro marinho e, por fim, cumpriu a profecia: um disco lançado por ele em um jogo desviou-se e atingiu Acrísio, matando-o por acidente.",
          ],
        },
        {
          slug: "teseu-e-o-minotauro", title: "Teseu e o Minotauro",
          hook: "O fio de Ariadne guiou o herói para fora do labirinto — mas não conseguiu evitar a tragédia que viria depois.",
          tags: ["Heroísmo", "Labirinto", "Tragédia"],
          body: [
            "A cada nove anos, Atenas era obrigada a enviar sete rapazes e sete moças a Creta, como tributo ao Minotauro — um monstro com corpo de homem e cabeça de touro, mantido preso no Labirinto construído pelo arquiteto Dédalo. Teseu, príncipe ateniense, se ofereceu como um dos tributos, decidido a acabar com o horror.",
            "Em Creta, Ariadne, filha do rei Minos, apaixonou-se por ele e lhe deu um novelo de fio para marcar o caminho de volta pelos corredores do labirinto. Teseu enfrentou o Minotauro, matou-o e conseguiu escapar seguindo o fio até a saída.",
            "No caminho de casa, porém, esqueceu de trocar as velas negras do navio pelas brancas — sinal combinado com seu pai, o rei Egeu, para anunciar que sobrevivera. Vendo as velas negras ao longe, Egeu, certo de ter perdido o filho, atirou-se ao mar que, desde então, carrega seu nome.",
          ],
        },
        {
          slug: "orfeu-e-euridice", title: "Orfeu e Eurídice",
          hook: "A música capaz de comover a própria Morte — quase.",
          tags: ["Amor", "Tragédia", "Submundo"],
          body: [
            "Orfeu, músico e poeta de talento sobre-humano, tocava sua lira com tal beleza que animais, árvores e pedras se curvavam para ouvi-lo. Sua esposa, a ninfa Eurídice, morreu picada por uma serpente pouco depois do casamento, e sua alma desceu ao reino de Hades.",
            "Inconsolável, Orfeu desceu ao submundo e, com sua música, comoveu até Hades e Perséfone, que concordaram em devolver-lhe Eurídice sob uma única condição: ele deveria caminhar à frente dela até a superfície, sem nunca olhar para trás antes de ambos alcançarem a luz do dia.",
            "Quase no fim do caminho, tomado pela dúvida e pela saudade, Orfeu não resistiu e virou-se para verificar se ela ainda o seguia. Nesse instante, Eurídice foi arrastada de volta às sombras, desta vez para sempre.",
          ],
        },
        {
          slug: "aquiles-e-a-guerra-de-troia", title: "Aquiles e o Calcanhar Fatal",
          hook: "O maior guerreiro grego era invulnerável em todo o corpo, menos num único ponto.",
          tags: ["Heroísmo", "Guerra", "Destino"],
          body: [
            "Filho do rei mortal Peleu com a nereida Tétis, Aquiles foi mergulhado pela mãe nas águas do rio Estige quando ainda bebê, tornando cada parte de seu corpo invulnerável — exceto o calcanhar, por onde ela o segurava, que jamais tocou a água mágica.",
            "Tornou-se o maior guerreiro grego na Guerra de Troia, decisivo em incontáveis combates. Após seu amigo Pátroclo ser morto pelo príncipe troiano Heitor, Aquiles voltou à batalha tomado de fúria e matou Heitor em duelo, arrastando seu corpo pelas muralhas de Troia.",
            "Sua própria morte viria pouco depois: uma flecha disparada por Páris — irmão de Heitor, guiada, segundo alguns relatos, pela mão do próprio deus Apolo — encontrou o único ponto vulnerável de seu corpo, encerrando a vida do herói mais temido da guerra.",
          ],
        },
        {
          slug: "edipo", title: "Édipo e a Esfinge",
          hook: "Uma profecia que se cumpriu justamente por causa da tentativa de evitá-la.",
          tags: ["Tragédia", "Destino", "Profecia"],
          body: [
            "Um oráculo anunciara que o filho do rei Laio de Tebas cresceria para matar o próprio pai e desposar a própria mãe. Para escapar do destino, Laio ordenou que o recém-nascido Édipo fosse abandonado numa montanha — mas a criança sobreviveu, foi criada em outro reino e cresceu sem jamais saber sua verdadeira origem.",
            "Já adulto, Édipo matou um estranho numa discussão de estrada — sem saber que se tratava de Laio, seu pai biológico. Pouco depois, livrou Tebas do terror da Esfinge, monstro que devorava quem não decifrasse seu enigma, respondendo corretamente: 'o ser humano', que engatinha quando bebê, anda ereto na vida adulta e usa bengala na velhice.",
            "Como recompensa, tornou-se rei de Tebas e se casou com a rainha viúva Jocasta — sua própria mãe, sem que nenhum dos dois soubesse. Anos depois, ao descobrir a verdade, Édipo, em desespero, furou os próprios olhos.",
          ],
        },
        {
          slug: "hercules-e-os-12-trabalhos", title: "Héracles e os Doze Trabalhos",
          hook: "Doze tarefas impossíveis para expiar uma tragédia causada por loucura induzida pelos deuses.",
          tags: ["Heroísmo", "Expiação", "Provação"],
          body: [
            "Enlouquecido pela deusa Hera, que o perseguia desde o berço por ser filho de Zeus com uma mortal, Héracles matou, num acesso de fúria, sua própria esposa e filhos. Para se redimir, submeteu-se a doze trabalhos impostos pelo rei Euristeu.",
            "Entre eles: derrotar o Leão de Nemeia, cuja pele era impenetrável a qualquer arma; vencer a Hidra de Lerna, serpente que fazia brotar duas cabeças novas para cada uma cortada; capturar viva a Corça de Cerínia, sagrada à deusa Ártemis; e desviar o curso de um rio inteiro para limpar em um único dia os estábulos do rei Áugias.",
            "Os últimos trabalhos o levaram ainda mais longe: roubar o cinturão da rainha das Amazonas, trazer o gado do gigante Gerião do extremo ocidente, colher as maçãs douradas do jardim das Hespérides e, por fim, arrastar para a luz do dia Cérbero, o cão de três cabeças que guardava as portas do submundo.",
          ],
        },
        {
          slug: "narciso-e-eco", title: "Narciso e Eco",
          hook: "O jovem tão belo que se apaixonou pelo próprio reflexo.",
          tags: ["Hybris", "Amor não correspondido", "Metamorfose"],
          body: [
            "A ninfa Eco fora amaldiçoada por Hera a repetir apenas as últimas palavras que ouvisse, incapaz de iniciar qualquer conversa por conta própria. Apaixonou-se profundamente por Narciso, um jovem de beleza extraordinária, mas foi rejeitada — e definhou de tristeza até restar dela apenas a voz.",
            "Um vidente havia profetizado que Narciso viveria até a velhice, desde que jamais 'se conhecesse'. Certo dia, debruçado sobre um lago cristalino, ele viu seu próprio reflexo e, sem perceber que era a si mesmo que contemplava, apaixonou-se perdidamente pela imagem.",
            "Incapaz de se afastar e incapaz de possuir aquilo que via, definhou junto à água até morrer. No lugar onde caiu, nasceu a flor que até hoje leva seu nome.",
          ],
        },
        {
          slug: "sisifo", title: "Sísifo e a Pedra Eterna",
          hook: "O rei tão astuto que enganou a própria Morte — e pagou por isso para sempre.",
          tags: ["Punição", "Hybris", "Castigo Eterno"],
          body: [
            "Sísifo, rei fundador de Corinto, era célebre por sua inteligência e por trapacear tanto deuses quanto mortais. Certa vez, chegou a acorrentar Tânatos, a personificação da Morte, impedindo que qualquer criatura no mundo morresse até que os outros deuses o forçassem a soltá-lo.",
            "Mais tarde, ao ser finalmente levado ao submundo, enganou também Perséfone para conseguir retornar temporariamente ao mundo dos vivos, sob um pretexto falso — e simplesmente não voltou, vivendo mais alguns anos antes de ser trazido de volta à força.",
            "Por desafiar repetidamente a ordem divina, Zeus lhe impôs um castigo sem fim: empurrar uma imensa pedra morro acima por toda a eternidade. Toda vez que Sísifo se aproxima do topo, a pedra escapa e rola de volta ao ponto de partida, obrigando-o a recomeçar — para sempre.",
          ],
        },
        {
          slug: "midas-e-o-toque-de-ouro", title: "Midas e o Toque de Ouro",
          hook: "O desejo de riqueza infinita que se tornou uma maldição.",
          tags: ["Ganância", "Punição", "Metamorfose"],
          body: [
            "O rei Midas, da Frígia, encontrou certa vez o sátiro Sileno, companheiro do deus Dioniso, perdido e embriagado em suas terras, e o tratou com dez dias de hospitalidade antes de devolvê-lo ao deus. Em agradecimento, Dioniso ofereceu a Midas a realização de um único desejo.",
            "Sem hesitar, o rei pediu que tudo que tocasse se transformasse em ouro. A princípio extasiado, percebeu o problema já na primeira refeição: comida e bebida viravam metal antes de chegarem à boca.",
            "Desesperado, implorou a Dioniso para desfazer o dom. O deus o instruiu a se banhar nas águas do rio Pactolo — que, segundo a lenda, carregam depósitos de ouro até hoje, como lembrança da ganância de um rei que quase morreu de fome cercado de riqueza.",
          ],
        },
        {
          slug: "pigmaliao", title: "Pigmalião e a Estátua",
          hook: "O escultor que se apaixonou pela própria criação e a viu ganhar vida.",
          tags: ["Amor", "Criação", "Transformação"],
          body: [
            "Pigmalião, rei e escultor talentoso de Chipre, desiludido com as mulheres ao seu redor, esculpiu em marfim a estátua de uma mulher perfeita. Tratava-a como se estivesse viva — vestia-a, adornava-a, falava com ela — e acabou se apaixonando pela própria obra.",
            "Durante um festival em honra a Afrodite, pediu à deusa, em silêncio, uma esposa semelhante à sua criação. Comovida pela sinceridade daquele amor, Afrodite deu vida à estátua.",
            "Ao voltar para casa e beijar o marfim, Pigmalião sentiu-o quente e macio sob os lábios: a estátua havia se tornado mulher. Os dois se casaram, e seu filho teria dado nome a uma cidade de Chipre.",
          ],
        },
      ],
    },

    // ======================================================================
    // SUMÉRIA E MESOPOTÂMICA — completa
    // ======================================================================
    mesopotamian: {
      code: "ME", name: "Suméria e Mesopotâmica", region: "Suméria, Babilônia e Acádia",
      era: "c. 3500 a.C. – 500 a.C.", color: "var(--c-meso)",
      lat: 33.3, lon: 44.4,
      complete: true,
      tagline: "Os primeiros deuses e o dilúvio que inspirou o mundo",
      supreme: { name: "Marduk", note: "chefe supremo do panteão babilônico após vencer Tiamat" },
      creationTheme: "O mundo nasce do corpo de Tiamat, partido ao meio por Marduk após a guerra cósmica.",
      afterlife: "Kur/Irkalla, reino sombrio subterrâneo onde todos os mortos comem poeira, sem julgamento moral.",
      summary: "Entre os rios Tigre e Eufrates nasceu a mais antiga civilização urbana conhecida — e com ela, os primeiros mitos escritos da humanidade. Deuses caprichosos governam as forças da natureza, reis semidivinos buscam a imortalidade, e um dilúvio ordenado pelos céus ecoaria, séculos depois, em outras tradições religiosas.",
      genealogy: [
        { parents: "Apsu & Tiamat", children: ["Lahmu & Lahamu", "(1ª geração divina)"] },
        { parents: "Anshar & Kishar", children: ["Anu"] },
        { parents: "Anu", children: ["Enlil", "Ereshkigal", "Inanna / Ishtar"] },
        { parents: "Enlil & Ninlil", children: ["Nanna / Sin", "Ninurta", "Nergal"] },
        { parents: "Nanna / Sin", children: ["Utu / Shamash", "Inanna / Ishtar"] },
        { parents: "Ea / Enki & Damkina", children: ["Marduk"] },
        { parents: "Inanna & Dumuzi", children: ["Casamento sagrado"] },
        { parents: "Ereshkigal & Nergal", children: ["Co-regentes do submundo"] },
      ],
      stories: [
        {
          slug: "o-diluvio", title: "O Dilúvio",
          hook: "Irritados com o barulho da humanidade, os deuses decidem exterminá-la — mas um deus trai o segredo a um único homem.",
          tags: ["Dilúvio", "Sabedoria"],
          body: [
            "Segundo a Epopeia de Atrahasis, os primeiros humanos foram criados para libertar os deuses menores do trabalho pesado de escavar canais e cultivar a terra. Mas os homens se multiplicaram tanto, e fizeram tanto barulho, que perturbaram o sono do grande deus Enlil.",
            "Enlil enviou peste, depois seca, depois fome — e, como nada bastasse para conter a humanidade, decretou por fim um dilúvio total que a apagaria da face da Terra. Enki, deus da sabedoria, discordou da sentença no conselho divino, mas foi voto vencido.",
            "Ainda assim, avisou secretamente o sábio Utnapishtim (Atrahasis, em outra versão), instruindo-o a construir um grande barco e nele embarcar sua família e animais de toda espécie. Quando as águas finalmente baixaram, os próprios deuses — arrependidos por terem perdido quem lhes oferecia sacrifícios — recompensaram Utnapishtim e sua esposa com a imortalidade, um privilégio jamais repetido para qualquer outro mortal.",
          ],
        },
        {
          slug: "epopeia-de-gilgamesh", title: "Gilgamesh e Enkidu",
          hook: "Um rei tirano e um homem selvagem criado pelos deuses tornam-se os melhores amigos depois de lutarem até um empate.",
          tags: ["Herói", "Amizade"],
          body: [
            "Gilgamesh, rei de Uruk, dois terços deus e um terço humano, oprimia seu povo com uma arrogância sem limites. Para equilibrá-lo, os deuses pediram à deusa Aruru que criasse, a partir da argila, um rival à sua altura: Enkidu, um homem selvagem que vivia entre os animais da estepe.",
            "Civilizado pelo contato com o mundo humano, Enkidu seguiu até Uruk para desafiar Gilgamesh. Os dois travaram um combate tremendo que abalou a cidade — e que terminou em empate, com um reconhecendo no outro um igual.",
            "A partir daquele dia, tornaram-se inseparáveis, como irmãos. Juntos, embarcariam nas maiores aventuras já narradas na literatura mesopotâmica, registradas em tabuletas de argila que sobreviveriam por milênios.",
          ],
        },
        {
          slug: "floresta-de-cedros", title: "A Floresta de Cedros",
          hook: "Em busca de fama eterna, dois heróis desafiam um monstro posto pelos próprios deuses para proteger uma floresta sagrada.",
          tags: ["Herói", "Poder"],
          body: [
            "Movido pelo desejo de deixar um nome que sobrevivesse à morte, Gilgamesh convenceu Enkidu a acompanhá-lo numa expedição à distante Floresta de Cedros, guardada por Humbaba, um monstro colocado ali pelo próprio deus Enlil para proteger aquele lugar sagrado.",
            "Com a ajuda de ventos poderosos enviados pelo deus-sol Shamash, os dois heróis conseguiram encurralar Humbaba, que passou a implorar por sua vida. Por conselho de Enkidu, Gilgamesh não teve piedade e o decapitou.",
            "O feito lhes rendeu fama e madeira preciosa — mas também a ira de Enlil, cujo guardião fora morto sem sua permissão. Aquele ato, aparentemente heroico, plantaria a semente da tragédia que se abateria sobre os dois amigos.",
          ],
        },
        {
          slug: "a-morte-de-enkidu", title: "A Morte de Enkidu",
          hook: "Um sonho revela que os deuses exigem uma vida em troca da glória conquistada pelos dois heróis.",
          tags: ["Morte", "Herói"],
          body: [
            "Depois de matarem Humbaba e, em seguida, o Touro do Céu — enviado por Ishtar como vingança por Gilgamesh ter rejeitado seu cortejo —, os grandes deuses se reuniram em conselho. Alguém precisava pagar pelas duas mortes, e a sentença recaiu sobre Enkidu.",
            "Em sonhos, ele viu sua própria descida ao submundo: um lugar de poeira e trevas, onde os mortos se alimentam de argila. Pouco depois, adoeceu, e sua condição piorou dia após dia diante dos olhos impotentes de Gilgamesh.",
            "A morte do amigo mergulhou o rei em desespero — e, pela primeira vez, no medo concreto de sua própria mortalidade. Foi esse pavor que o lançaria na busca desesperada pela vida eterna, narrada a seguir.",
          ],
        },
        {
          slug: "planta-da-imortalidade", title: "A Planta da Imortalidade",
          hook: "Depois de atravessar o mundo em busca da vida eterna, o herói perde sua conquista para uma serpente num piscar de olhos.",
          tags: ["Sabedoria", "Morte"],
          body: [
            "Devastado pela perda de Enkidu, Gilgamesh atravessou desertos e montanhas até encontrar Utnapishtim, o único ser humano a quem os deuses concederam a imortalidade após o grande dilúvio. Desafiado a vencer o próprio sono por seis dias e seis noites como prova de que mereceria o mesmo dom, Gilgamesh falhou quase de imediato.",
            "Como consolação, Utnapishtim revelou-lhe a existência de uma planta espinhosa no fundo do mar, capaz de devolver a juventude a quem a comesse. Gilgamesh amarrou pedras aos pés, mergulhou e conseguiu arrancá-la.",
            "No caminho de volta a Uruk, porém, parou para descansar junto a uma fonte de água fresca. Enquanto se banhava, uma serpente farejou o perfume da planta, devorou-a e trocou de pele ali mesmo, rejuvenescendo. Gilgamesh voltou para casa de mãos vazias — mas, segundo a epopeia, finalmente em paz com sua condição mortal.",
          ],
        },
        {
          slug: "enuma-elish", title: "Enuma Elish — Marduk contra Tiamat",
          hook: "Da batalha entre um deus jovem e a serpente do caos primordial nasce o próprio céu e a própria terra.",
          tags: ["Criação", "Poder"],
          body: [
            "No princípio existiam apenas Apsu, as águas doces, e Tiamat, o mar salgado primordial, cuja união gerou a primeira geração de deuses. Incomodado com o barulho de seus próprios descendentes, Apsu planejou destruí-los — mas foi morto primeiro pelo astuto Ea.",
            "Para vingar o marido, Tiamat criou um exército de monstros e partiu para a guerra contra os deuses mais jovens. Apenas um se dispôs a enfrentá-la: Marduk, filho de Ea, que exigiu como condição se tornar o chefe supremo de todo o panteão.",
            "Marduk derrotou Tiamat em combate e partiu seu corpo imenso em duas metades, moldando com elas o céu e a terra. Com o sangue de Kingu, general derrotado de Tiamat, criou por fim a humanidade — destinada a servir os deuses e libertá-los do trabalho pesado.",
          ],
        },
        {
          slug: "descida-de-inanna", title: "A Descida de Inanna ao Mundo Inferior",
          hook: "Para conquistar o reino da morte, a deusa do amor precisa primeiro morrer ela mesma.",
          tags: ["Morte", "Poder"],
          body: [
            "Inanna, deusa do amor e da guerra, decidiu descer ao domínio sombrio de sua irmã mais velha, Ereshkigal, rainha do submundo. Antes de partir, instruiu sua fiel serva Ninshubur a buscar ajuda entre os deuses caso não retornasse.",
            "Em cada um dos sete portões do submundo, um guardião a obrigou a entregar uma peça de suas vestes e insígnias sagradas, até que Inanna chegasse nua e despojada de todo poder diante de Ereshkigal — que a transformou imediatamente num cadáver pendurado num gancho.",
            "Após três dias, Ninshubur apelou aos deuses; Enki criou duas criaturas capazes de se compadecer de Ereshkigal e reanimar Inanna. Mas ninguém deixa o submundo sem indicar um substituto — e, ao retornar, Inanna escolheu seu próprio marido, Dumuzi, que não parecia ter sentido sua falta.",
          ],
        },
        {
          slug: "inanna-e-dumuzi", title: "Inanna e Dumuzi — O Casamento Sagrado",
          hook: "A união entre a deusa do amor e um pastor mortal virou ritual de legitimação para reis mesopotâmicos.",
          tags: ["Amor", "Poder"],
          body: [
            "Inanna cortejou e desposou Dumuzi, um pastor-rei posteriormente elevado à condição divina. A união, celebrada em poemas de amor sumérios de rara intensidade, deu origem ao ritual do 'Casamento Sagrado': reis históricos encenavam simbolicamente o papel de Dumuzi ao lado de uma sacerdotisa que representava Inanna.",
            "O ritual não era apenas romântico — legitimava o direito de governar e garantia, acreditava-se, a fertilidade da terra durante o reinado. Por gerações, essa cerimônia marcou a entronização de reis sumérios e babilônicos.",
            "A história do casal, porém, terminaria em tragédia: ao retornar do submundo, Inanna entregaria o próprio Dumuzi como seu substituto, encerrando abruptamente aquilo que havia começado como celebração.",
          ],
        },
        {
          slug: "a-morte-de-dumuzi", title: "A Morte de Dumuzi",
          hook: "Perseguido por demônios enviados pela própria esposa, o deus-pastor se torna símbolo do ciclo eterno das estações.",
          tags: ["Morte", "Amor"],
          body: [
            "Escolhido por Inanna como seu substituto no submundo, Dumuzi foi perseguido por demônios (os galla) que vasculharam a terra até encontrá-lo escondido entre rebanhos e campos. Por mais que tentasse fugir, acabou capturado e arrastado para as sombras.",
            "Sua irmã Geshtinanna, inconsolável, ofereceu-se para dividir seu destino: cada um passaria metade do ano no submundo, revezando-se para que o outro pudesse retornar à superfície.",
            "Os mesopotâmicos entendiam esse mito como explicação do próprio ciclo agrícola — a morte e o reflorescimento sazonal da vegetação — e dele nasceram rituais anuais de lamentação, ecoados séculos mais tarde em referências ao culto de Tamuz em outras tradições do Oriente Próximo.",
          ],
        },
        {
          slug: "adapa-e-o-pao-da-vida", title: "Adapa e o Pão da Vida",
          hook: "Um sábio criado para ser quase perfeito perde a imortalidade por seguir um conselho bem-intencionado, porém enganoso.",
          tags: ["Sabedoria", "Morte"],
          body: [
            "Adapa, sábio da cidade de Eridu criado por Enki com inteligência excepcional — mas não com imortalidade —, quebrou acidentalmente a asa do Vento Sul durante uma tempestade em alto-mar. Convocado ao céu por Anu para se explicar pelo ato, foi orientado por Enki a recusar qualquer comida ou bebida que lhe oferecessem lá em cima, pois seriam 'alimentos da morte'.",
            "Impressionado com sua sabedoria, porém, Anu decidiu oferecer a Adapa exatamente o oposto: o pão e a água da vida eterna. Fiel à instrução recebida, Adapa recusou educadamente — sem saber que, dessa vez, estava recusando a própria imortalidade.",
            "Surpreso, Anu mandou-o de volta à Terra, agora definitivamente mortal como todos os homens. O mito explicava, para os mesopotâmicos, por que mesmo os mais sábios entre os humanos permanecem sujeitos à morte.",
          ],
        },
        {
          slug: "etana-e-a-aguia", title: "Etana e a Águia",
          hook: "Um rei sem herdeiro salva uma águia caída e, em troca, ganha uma carona até os portões do céu.",
          tags: ["Herói", "Poder"],
          body: [
            "Os deuses escolheram Etana para ser rei da cidade de Kish, mas nenhum herdeiro vinha para garantir sua linhagem. Uma águia, antes amiga de uma serpente, traiu o pacto entre as duas ao devorar os filhotes dela e, como punição, ficou presa no fundo de um poço, incapaz de voar.",
            "Etana a encontrou e, por compaixão, resgatou-a. Em gratidão, a águia se ofereceu para carregá-lo em voo até o céu, onde ele poderia buscar a lendária Planta do Nascimento, capaz de lhe garantir finalmente um filho.",
            "Guiado pelo deus-sol Shamash, Etana subiu cada vez mais alto nas costas da águia, numa das primeiras narrativas de voo da literatura humana — um mito sobre a continuidade dinástica e a reciprocidade entre humanos e natureza.",
          ],
        },
        {
          slug: "nergal-e-ereshkigal", title: "Nergal e Ereshkigal",
          hook: "Um insulto num banquete divino termina em guerra — e depois em casamento — entre a Morte e o deus da peste.",
          tags: ["Poder", "Amor"],
          body: [
            "Durante um banquete no céu, os deuses convidaram Ereshkigal — que, como rainha do submundo, não podia subir até eles — a enviar um representante para buscar sua porção. Nergal, deus da guerra e da peste, insultou a mensageira dela ao recusar-se a levantar em respeito.",
            "Furiosa, Ereshkigal exigiu que Nergal descesse ao submundo para ser executado por sua ofensa. Lá, porém, os dois se envolveram e passaram várias noites juntos antes que Nergal fugisse de volta à superfície sem se despedir.",
            "Humilhada, Ereshkigal ameaçou libertar os mortos sobre os vivos caso não o tivesse de volta. Nergal retornou — desta vez à frente de um exército de demônios — mas, em vez de destruí-la, tomou-a pela mão. Os dois selaram um casamento e passaram a reinar juntos sobre o submundo.",
          ],
        },
        {
          slug: "criacao-da-humanidade", title: "A Criação da Humanidade a partir da Argila",
          hook: "Cansados do trabalho pesado, os deuses menores exigem substitutos — e nascem os primeiros humanos, feitos de barro e sangue divino.",
          tags: ["Criação", "Sabedoria"],
          body: [
            "Segundo o mito sumério de Enki e Ninmah, os deuses menores, exaustos de escavar canais e cultivar a terra, reclamaram à deusa primordial Nammu. Ela pediu então a Enki, deus da sabedoria, que criasse um substituto para aliviar o fardo divino.",
            "Enki moldou os primeiros humanos a partir do barro do Abzu, as águas subterrâneas, com a ajuda de Ninmah (também chamada Ninhursag) e de oito deusas parteiras — cada uma responsável por uma etapa da criação.",
            "Em versões posteriores, acádias e babilônicas, o barro é misturado ao sangue de um deus sacrificado — Kingu, no Enuma Elish — reforçando a ideia de que a humanidade carrega uma centelha divina, ainda que tenha sido criada unicamente para servir aos deuses.",
          ],
        },
        {
          slug: "o-zigurate", title: "O Zigurate — Elo entre Céu e Terra",
          hook: "Torres de tijolos de barro erguidas para que os deuses tivessem onde pousar ao visitar os humanos.",
          tags: ["Criação", "Poder"],
          body: [
            "No centro de cada grande cidade mesopotâmica erguia-se um zigurate: uma estrutura piramidal e escalonada de tijolos de barro, dedicada ao deus patrono local. No topo, um pequeno santuário era considerado a morada terrena da divindade, onde sacerdotes depositavam oferendas de comida e vinho.",
            "Mais que arquitetura, o zigurate era um símbolo — uma montanha sagrada artificial que unia o plano humano ao divino, permitindo, segundo a crença popular, que os deuses descessem para habitar entre os mortais.",
            "O mais famoso deles, o Etemenanki, erguido em Babilônia em honra a Marduk, é apontado por muitos estudiosos como possível inspiração para a narrativa bíblica da Torre de Babel — testemunho de como esses mitos atravessaram fronteiras e séculos.",
          ],
        },
        {
          slug: "sargao-de-acadia", title: "Sargão de Acádia",
          hook: "Um rei que fundaria o primeiro grande império do mundo teria começado a vida abandonado num cesto de junco, boiando num rio.",
          tags: ["Poder", "Herói"],
          body: [
            "Segundo uma lenda registrada séculos depois de sua morte, a mãe de Sargão — uma sacerdotisa que não podia revelar publicamente a gravidez — colocou o recém-nascido dentro de um cesto de junco vedado com betume e o lançou nas águas do rio Eufrates.",
            "A criança foi encontrada e criada por Akki, um simples jardineiro a serviço do rei de Kish. Anos mais tarde, favorecido pela deusa Ishtar, Sargão ascenderia ao poder e fundaria o Império Acádio, unificando pela primeira vez boa parte da Mesopotâmia sob um único governo.",
            "A história guarda paralelos notáveis com narrativas de nascimento de outros líderes lendários em tradições posteriores — um lembrete de como certos mitos fundadores se repetem, com variações, através das civilizações.",
          ],
        },
      ],
    },

    // ======================================================================
    // NÓRDICA — completa (placeholder inicial, expandido após pesquisa)
    // ======================================================================
    norse: {
      code: "NO", name: "Nórdica", region: "Escandinávia",
      era: "Registrada c. 1200–1300 d.C.", color: "var(--c-norse)",
      lat: 61.0, lon: 8.0,
      complete: true,
      tagline: "O crepúsculo dos deuses e o destino inevitável",
      supreme: { name: "Odin", note: "o Pai de Todos, deus da sabedoria e da guerra" },
      creationTheme: "O mundo nasce do corpo do gigante primordial Ymir, moldado por Odin e seus irmãos.",
      afterlife: "Valhalla para guerreiros caídos escolhidos pelas valquírias; Helheim para os demais.",
      summary: "Sob o gelo e a névoa da Escandinávia, os deuses nórdicos sabem desde o início como o mundo vai terminar — e mesmo assim marcham rumo ao Ragnarök. Entre astúcia, sacrifício e guerra, Odin, Thor e Loki protagonizam mitos que moldaram para sempre a imaginação do norte da Europa.",
      genealogy: [
        { parents: "Ymir (corpo)", children: ["Midgard", "Céu", "Mares (criação do mundo)"] },
        { parents: "Odin & Frigg", children: ["Baldur", "Höðr"] },
        { parents: "Odin & Jörð", children: ["Thor"] },
        { parents: "Loki & Angrboða", children: ["Fenrir", "Jörmungandr", "Hel"] },
        { parents: "Loki (fêmea, disfarçado)", children: ["Sleipnir"] },
        { parents: "Njord & (giganta)", children: ["Freyr", "Freyja"] },
        { parents: "Bragi & Idun", children: ["Guarda das maçãs da juventude"] },
        { parents: "Njord & Skadi", children: ["Casamento fracassado entre mar e montanha"] },
      ],
      stories: [
        {
          slug: "criacao-do-mundo", title: "A Criação do Mundo a partir de Ymir",
          hook: "O primeiro ser vivo do universo vira matéria-prima para tudo o que existe.",
          tags: ["Criação"],
          body: [
            "No princípio havia apenas o vazio de Ginnungagap, entre o fogo de Muspelheim e o gelo de Niflheim. Do encontro entre calor e frio nasceu Ymir, o primeiro gigante, e a vaca primordial Audhumla, que o alimentou com seu leite.",
            "Enquanto lambia blocos de gelo salgado em busca de nutrientes, Audhumla revelou aos poucos o corpo de Buri, avô de Odin. Odin e seus irmãos acabariam por matar Ymir, e do seu corpo imenso moldaram o mundo: a carne virou terra, o sangue formou os mares, os ossos as montanhas e o crânio a abóbada do céu.",
            "Assim nasceu Midgard, o mundo dos homens, erguido literalmente sobre os restos do primeiro gigante — um lembrete constante, para os nórdicos, de que criação e destruição andam sempre lado a lado.",
          ],
        },
        {
          slug: "yggdrasil-e-os-nove-mundos", title: "Yggdrasil e os Nove Mundos",
          hook: "Uma única árvore gigantesca sustenta todo o cosmos nórdico.",
          tags: ["Criação", "Sabedoria"],
          body: [
            "No centro do universo nórdico ergue-se Yggdrasil, uma freixo colossal cujos galhos e raízes conectam nove mundos distintos: Asgard, lar dos deuses Æsir; Vanaheim, dos deuses Vanir; Midgard, dos humanos; Jötunheim, dos gigantes; e outros reinos de elfos, anões, fogo, gelo e dos mortos.",
            "Uma águia habita seu topo, uma serpente (Nídhogg) rói suas raízes, e um esquilo corre entre as duas trocando insultos. Junto às raízes ficam os três poços sagrados, entre eles o poço de Mimir, guardião do conhecimento, e o poço das Nornas, que regam a árvore diariamente para mantê-la viva.",
            "Yggdrasil é ao mesmo tempo eixo do mundo e relógio de seu fim: sabe-se que, no Ragnarök, ela tremerá até as raízes, mas também que sobreviverá para abrigar dois humanos que repovoarão a Terra depois do fim de tudo.",
          ],
        },
        {
          slug: "odin-e-o-olho-na-fonte-de-mimir", title: "O Olho de Odin na Fonte de Mimir",
          hook: "Para obter sabedoria absoluta, o rei dos deuses aceita perder metade da própria visão.",
          tags: ["Sacrifício", "Sabedoria"],
          body: [
            "Junto a uma das raízes de Yggdrasil fica a fonte de Mimir, cujas águas concedem conhecimento e sabedoria a quem bebe delas. Mimir, seu guardião, exigia um preço alto por esse privilégio.",
            "Odin, decidido a obter a sabedoria suprema, arrancou o próprio olho e o deixou cair no fundo da fonte como oferenda. Só então lhe foi permitido beber.",
            "Desde então, Odin percorre os nove mundos com apenas um olho — cicatriz visível de uma escolha que o tornou o mais sábio entre os deuses, mas também o mais disposto a pagar qualquer preço por conhecimento.",
          ],
        },
        {
          slug: "odin-se-enforca-por-runas", title: "Odin se Enforca por Runas",
          hook: "Nove noites pendurado na própria árvore do mundo, sem comida nem água, em busca de um segredo que nenhum deus possuía.",
          tags: ["Sacrifício", "Sabedoria"],
          body: [
            "Não satisfeito com a sabedoria da fonte de Mimir, Odin decidiu conquistar o conhecimento das runas — símbolos de poder mágico que regiam o destino e a linguagem do universo. Ninguém, nem deus nem gigante, as possuía ainda.",
            "Para obtê-las, perfurou o próprio corpo com sua lança e se enforcou em um galho de Yggdrasil, oferecendo-se a si mesmo como sacrifício a si mesmo. Permaneceu ali por nove noites inteiras, sem comida, sem água e sem ajuda de ninguém.",
            "No limiar da morte, as runas finalmente se revelaram a ele, gravadas em sua mente. Odin as trouxe de volta ao mundo dos vivos, tornando-se para sempre o deus da magia, da poesia e do conhecimento oculto.",
          ],
        },
        {
          slug: "a-morte-de-baldur", title: "A Morte de Baldur",
          hook: "O deus mais amado do panteão cai morto por causa da única planta que ninguém pensou em proteger.",
          tags: ["Morte", "Vingança", "Astúcia"],
          body: [
            "Baldur, filho de Odin e Frigg, era tão amado que sua mãe fez com que todas as coisas do mundo — animais, plantas, pedras, doenças — jurassem nunca feri-lo. Considerando-o então invulnerável, os deuses passaram a se divertir atirando objetos contra ele, que ricocheteavam sem causar dano algum.",
            "Loki, com inveja e malícia, descobriu que Frigg havia deixado passar uma única planta pequena demais para se importar: o visco. Moldou dela um dardo e o entregou ao deus cego Höðr, irmão de Baldur, guiando sua mão durante a brincadeira.",
            "O dardo de visco atravessou Baldur, matando-o instantaneamente. Nem mesmo uma missão desesperada ao submundo, negociando com Hel a possibilidade de trazê-lo de volta caso todas as criaturas do mundo chorassem por ele, foi suficiente: uma única giganta (o próprio Loki disfarçado) se recusou a chorar, selando o destino de Baldur — e adiantando, segundo a profecia, a chegada do Ragnarök.",
          ],
        },
        {
          slug: "acorrentamento-de-fenrir", title: "O Acorrentamento de Fenrir",
          hook: "Para prender o lobo que ameaça destruir os deuses, alguém precisa perder uma mão.",
          tags: ["Sacrifício", "Destino"],
          body: [
            "Fenrir, o lobo monstruoso filho de Loki, crescia tão rápido e com tanta força que os deuses, temendo uma profecia que dizia que ele mataria o próprio Odin no fim dos tempos, decidiram acorrentá-lo antes que fosse tarde demais.",
            "As duas primeiras correntes, por mais robustas que parecessem, foram rompidas pelo lobo sem esforço. Os deuses então encomendaram aos anões uma fita mágica chamada Gleipnir, fina como seda, mas feita de ingredientes impossíveis — o som dos passos de um gato, a barba de uma mulher, as raízes de uma montanha.",
            "Desconfiado da fita fina demais para parecer perigosa, Fenrir só aceitou ser amarrado se um dos deuses colocasse a mão em sua boca como garantia de boa-fé. Apenas Tyr teve coragem de fazê-lo. Quando o lobo percebeu que não conseguia se soltar, fechou as mandíbulas — e Tyr perdeu a mão, mas os deuses ganharam um pouco mais de tempo antes do fim inevitável.",
          ],
        },
        {
          slug: "thor-pesca-a-serpente-de-midgard", title: "Thor Pesca a Serpente de Midgard",
          hook: "Usando a cabeça de um boi como isca, o deus do trovão quase puxa o fim do mundo para dentro do barco.",
          tags: ["Astúcia", "Guerra"],
          body: [
            "Disfarçado de jovem aprendiz, Thor embarcou num barco de pesca com o gigante Hymir, decidido a fisgar a maior presa possível: Jörmungandr, a serpente tão gigantesca que circundava todo o mundo mordendo a própria cauda.",
            "Usando a cabeça de um boi como isca, Thor conseguiu fisgar a serpente nas profundezas do oceano. A batalha entre os dois sacudiu os mares; Thor puxou com tanta força que seus pés atravessaram o casco do barco.",
            "No momento em que ergueu seu martelo Mjölnir para desferir o golpe final, o aterrorizado Hymir cortou a linha, deixando a serpente escapar de volta às profundezas — adiando, mas não evitando, o duelo final entre os dois, reservado para o Ragnarök.",
          ],
        },
        {
          slug: "thor-disfarcado-de-noiva", title: "Thor Disfarçado de Noiva",
          hook: "Para recuperar seu martelo roubado, o deus mais viril do panteão precisa se vestir de noiva.",
          tags: ["Astúcia", "Humor"],
          body: [
            "Certa manhã, Thor acordou para descobrir que seu martelo Mjölnir, sua principal arma contra os gigantes, havia sido roubado. O ladrão, o gigante Thrym, exigiu a deusa Freyja como noiva em troca de devolvê-lo.",
            "Freyja recusou-se veementemente, e coube a Loki propor um plano ousado: disfarçar o próprio Thor de noiva, com véu, joias e vestido, para que ele fosse entregue a Thrym no lugar dela. Loki o acompanharia disfarçado de dama de companhia.",
            "Durante o banquete de casamento, Thrym estranhou o apetite voraz e o olhar fulminante da 'noiva', mas Loki inventava desculpas a cada pergunta. Quando finalmente trouxeram Mjölnir para abençoar a união, conforme o costume, Thor o agarrou e massacrou todos os gigantes presentes — recuperando sua arma através do disfarce menos esperado de toda a mitologia nórdica.",
          ],
        },
        {
          slug: "o-mead-da-poesia", title: "O Mead da Poesia",
          hook: "Odin rouba a bebida que concede o dom da poesia — transformado em águia para escapar.",
          tags: ["Astúcia", "Sabedoria"],
          body: [
            "O hidromel da poesia foi criado a partir do sangue de Kvasir, o ser mais sábio já existente, misturado a mel por dois anões traiçoeiros. Quem bebesse dele ganharia o dom da eloquência e da poesia perfeita. Após passar por mãos de gigantes, a bebida acabou guardada dentro de uma montanha, vigiada dia e noite pela giganta Gunnlöd.",
            "Odin, disfarçado, seduziu Gunnlöd e conseguiu passar três noites com ela, ganhando permissão para beber três goles do hidromel — mas esvaziou os três potes inteiros de uma só vez.",
            "Transformando-se em águia, fugiu voando de volta a Asgard, perseguido pelo gigante dono original da bebida (também em forma de águia). Ao entrar em Asgard, cuspiu o hidromel em recipientes preparados pelos deuses — presente que, desde então, inspira poetas e sábios em todo o mundo.",
          ],
        },
        {
          slug: "loki-e-a-muralha-de-asgard", title: "Loki e a Muralha de Asgard",
          hook: "Uma aposta arriscada com um construtor misterioso termina com o nascimento do cavalo de oito patas de Odin.",
          tags: ["Astúcia", "Criação"],
          body: [
            "Um construtor desconhecido ofereceu-se para erguer, sozinho, uma muralha capaz de proteger Asgard de invasores, em troca do sol, da lua e da deusa Freyja como esposa — desde que concluísse a obra em apenas um inverno. Confiantes de que seria impossível, os deuses aceitaram o trato, sob conselho de Loki.",
            "Só que o construtor tinha um cavalo extraordinário, Svaðilfari, capaz de carregar pedras a uma velocidade sobre-humana, e a muralha se aproximava perigosamente da conclusão dentro do prazo. Em pânico, os deuses culparam Loki pelo mau conselho e exigiram que ele impedisse a vitória do construtor.",
            "Loki transformou-se então numa égua e seduziu Svaðilfari para longe do trabalho, atrasando a construção o suficiente para que o prazo se esgotasse. Meses depois, Loki deu à luz Sleipnir, um cavalo cinza de oito patas — que se tornaria a montaria pessoal de Odin.",
          ],
        },
        {
          slug: "ragnarok", title: "Ragnarök — O Crepúsculo dos Deuses",
          hook: "Os deuses sabem exatamente como e quando o mundo vai acabar — e marcham para a batalha final mesmo assim.",
          tags: ["Fim do Mundo", "Destino"],
          body: [
            "Segundo as profecias das Nornas, chegará um inverno de três anos sem verão entre eles — o Fimbulwinter —, seguido pela libertação de Fenrir e Jörmungandr de suas prisões. Um navio feito de unhas de mortos, o Naglfar, zarpará carregando um exército de gigantes rumo a Asgard.",
            "Na batalha final, Odin enfrentará Fenrir e será devorado por ele; Thor matará Jörmungandr, mas morrerá em seguida envenenado por seu bafo mortal; Tyr e o cão Garm se matarão mutuamente; Loki e Heimdall se enfrentarão até a morte de ambos. O próprio Yggdrasil tremerá até as raízes, e o mundo será engolido pelo fogo e afundará no mar.",
            "Mas o Ragnarök não é apenas um fim: das águas emergirá uma nova terra, verde e fértil; os poucos deuses sobreviventes (entre eles filhos de Thor e de Odin) se reencontrarão, e dois humanos que se esconderam dentro do próprio Yggdrasil durante a catástrofe emergirão para repovoar o mundo — um ciclo de destruição e renascimento no coração da cosmologia nórdica.",
          ],
        },
        {
          slug: "freyja-e-o-brisingamen", title: "Freyja e o Colar Brísingamen",
          hook: "Para possuir o colar mais belo já forjado, a deusa do amor paga um preço que prefere manter em segredo.",
          tags: ["Amor", "Astúcia"],
          body: [
            "Freyja, deusa do amor, da fertilidade e também da guerra, avistou certa vez quatro anões forjando um colar de beleza sobrenatural, o Brísingamen. Determinada a possuí-lo, ofereceu ouro e prata, mas os anões recusaram: só aceitariam trocá-lo se ela passasse uma noite com cada um deles.",
            "Freyja aceitou a barganha e obteve o colar, embora a história tenha corrido entre os deuses e chegado aos ouvidos de Loki, que a usaria mais tarde para chantageá-la.",
            "O Brísingamen se tornaria a posse mais famosa de Freyja, tão associado a ela que, em algumas lendas nórdicas posteriores, chega a ser roubado por Loki disfarçado de mosca — episódio que reforça sua fama de bem valiosíssimo, digno de disputas entre deuses.",
          ],
        },
        {
          slug: "tyr-perde-a-mao", title: "Tyr Perde a Mão",
          hook: "O deus da justiça sacrifica a própria mão para manter a palavra dada a um lobo.",
          tags: ["Sacrifício", "Justiça"],
          body: [
            "Entre todos os deuses nórdicos, Tyr era o único associado diretamente à justiça, às leis e aos juramentos solenes. Foi por isso que, quando os deuses precisaram convencer o lobo Fenrir a se deixar amarrar pela fita mágica Gleipnir, coube a Tyr provar que não havia traição em jogo.",
            "Ele colocou a própria mão dentro da boca do lobo como garantia. Quando Fenrir descobriu que estava preso e não conseguia se soltar, fechou as mandíbulas com toda a força.",
            "Tyr perdeu a mão, mas manteve sua reputação de deus que cumpre a palavra mesmo ao custo do próprio corpo — um sacrifício que os nórdicos entendiam como o preço legítimo da justiça verdadeira, e uma ironia amarga: o deus dos pactos precisou violar a confiança de Fenrir para proteger todos os outros.",
          ],
        },
        {
          slug: "a-punicao-de-loki", title: "A Punição de Loki",
          hook: "Depois de causar a morte de Baldur, o trapaceiro paga um preço eterno numa caverna escura.",
          tags: ["Vingança", "Destino"],
          body: [
            "Responsabilizado pela morte de Baldur e por zombar impunemente de todos os deuses num banquete, Loki foi finalmente caçado e capturado por Asgard. Como castigo, os deuses o amarraram a três rochas usando as entranhas de um dos próprios filhos, transformadas em correntes.",
            "Sobre seu rosto foi posta uma serpente venenosa, presa ali para pingar veneno continuamente sobre ele. Sigyn, sua esposa, permaneceu ao seu lado segurando uma tigela para aparar o veneno — mas sempre que precisa esvaziá-la, algumas gotas caem sobre Loki, provocando convulsões tão violentas que os nórdicos as usavam para explicar a origem dos terremotos.",
            "Assim Loki permanecerá, preso e em agonia, até o dia em que conseguirá se libertar sozinho para lutar ao lado dos gigantes no Ragnarök — o fim que ele próprio ajudou a precipitar.",
          ],
        },
        {
          slug: "skadi-e-njord", title: "Skadi e Njord",
          hook: "Uma giganta guerreira escolhe marido pelos pés — e descobre tarde demais que amor entre mundos diferentes nem sempre funciona.",
          tags: ["Destino", "Vingança"],
          body: [
            "Depois que os deuses mataram seu pai, o gigante Thiazi, a guerreira Skadi marchou até Asgard armada, exigindo compensação pela morte. Como parte do acordo de paz, os deuses lhe ofereceram escolher um marido entre eles — mas vendo apenas seus pés, escondidos atrás de uma cortina.",
            "Skadi esperava escolher os pés mais bonitos, certa de que pertenceriam a Baldur. Acabou escolhendo os de Njord, deus do mar, o que gerou risos entre os deuses — mas o casamento estava selado.",
            "A união não durou: Njord vivia à beira-mar, no salão de Noatun, enquanto Skadi só se sentia em casa entre as montanhas geladas de Thrymheim. Tentaram revezar-se, algumas noites em cada lugar, mas nenhum dos dois suportava o ambiente do outro por muito tempo, e acabaram se separando — um mito nórdico sobre como nem toda reconciliação divina resulta em final feliz.",
          ],
        },
      ],
    },

    // ======================================================================
    // "EM BREVE" — fichas básicas
    // ======================================================================
    egyptian: {
      code: "EG", name: "Egípcia", region: "Egito Antigo", era: "c. 3100 a.C. – 30 a.C.",
      color: "var(--c-egypt)", lat: 30.0, lon: 31.2, complete: false,
      tagline: "Ordem cósmica sob o olhar do sol",
      supreme: { name: "Rá", note: "deus do sol, viaja pelo céu em sua barca solar" },
      creationTheme: "O mundo emerge das águas primordiais de Nun, com o surgimento da primeira colina.",
      afterlife: "Julgamento perante Osíris: o coração é pesado contra a pena de Ma'at.",
      summary: "Ao longo do Nilo, deuses com cabeça de animal mantêm o equilíbrio entre a ordem (Ma'at) e o caos, enquanto os faraós governam como intermediários entre os mundos dos vivos, dos deuses e dos mortos.",
      deities: [
        { name: "Rá", role: "deus do sol, viaja pelo céu em sua barca solar" },
        { name: "Osíris", role: "senhor dos mortos e do renascimento" },
        { name: "Ísis", role: "deusa da magia e da maternidade" },
      ],
    },
    celtic: {
      code: "CE", name: "Celta", region: "Irlanda, Escócia, Gales e Bretanha", era: "Tradição oral, registrada a partir do séc. VIII d.C.",
      color: "var(--c-celtic)", lat: 53.3, lon: -7.9, complete: false,
      tagline: "Espíritos da floresta e heróis de outro mundo",
      supreme: { name: "Dagda", note: "pai-deus, senhor da abundância" },
      creationTheme: "Sucessivas ondas de povos míticos (Tuatha Dé Danann) chegam e disputam a Irlanda.",
      afterlife: "O Outro Mundo — reino paralelo de juventude eterna, acessível por montes e névoa.",
      summary: "Um mundo povoado por deuses da natureza, heróis semidivinos e o Outro Mundo — reino paralelo acessível através de montes, lagos e névoa.",
      deities: [
        { name: "Dagda", role: "pai-deus, senhor da abundância e da sabedoria" },
        { name: "Morrígan", role: "deusa da guerra, do destino e da soberania" },
        { name: "Lugh", role: "deus multifacetado, mestre de todas as artes" },
      ],
    },
    hindu: {
      code: "HI", name: "Hindu / Védica", region: "Subcontinente Indiano", era: "c. 1500 a.C. até hoje",
      color: "var(--c-hindu)", lat: 22.0, lon: 79.0, complete: false,
      tagline: "O ciclo eterno de criação, preservação e destruição",
      supreme: { name: "Brahma, Vishnu e Shiva", note: "a Trimurti — criação, preservação e destruição" },
      creationTheme: "O universo se expande e se recolhe em ciclos cósmicos infinitos (kalpas).",
      afterlife: "Samsara — o ciclo de nascimento, morte e renascimento, até a libertação (moksha).",
      summary: "Dos hinos védicos aos grandes épicos, uma cosmologia vastíssima onde deuses, avatares e forças cósmicas giram em ciclos infinitos de tempo.",
      deities: [
        { name: "Brahma", role: "o criador do universo" },
        { name: "Vishnu", role: "o preservador, encarna-se em avatares como Rama e Krishna" },
        { name: "Shiva", role: "o destruidor e transformador" },
      ],
    },
    japanese: {
      code: "JA", name: "Japonesa", region: "Japão", era: "Registrada no Kojiki e Nihon Shoki, 712–720 d.C.",
      color: "var(--c-japan)", lat: 36.2, lon: 138.3, complete: false,
      tagline: "Espíritos que habitam cada pedra, rio e floresta",
      supreme: { name: "Amaterasu", note: "deusa do sol, ancestral da linhagem imperial" },
      creationTheme: "Izanagi e Izanami criam as ilhas do Japão mexendo o oceano primordial com uma lança.",
      afterlife: "Yomi, o reino sombrio subterrâneo dos mortos.",
      summary: "A tradição xintoísta povoa o mundo de kami — espíritos e divindades presentes na natureza — enquanto mitos de origem explicam o nascimento das ilhas japonesas.",
      deities: [
        { name: "Amaterasu", role: "deusa do sol, ancestral da linhagem imperial" },
        { name: "Susanoo", role: "deus das tempestades e do mar" },
        { name: "Izanagi e Izanami", role: "casal criador das ilhas do Japão" },
      ],
    },
    chinese: {
      code: "CH", name: "Chinesa", region: "China", era: "Mitos transmitidos desde c. 1600 a.C.",
      color: "var(--c-china)", lat: 35.0, lon: 103.0, complete: false,
      tagline: "Do caos primordial ao equilíbrio entre céu e terra",
      supreme: { name: "Imperador de Jade", note: "governante supremo da corte celestial" },
      creationTheme: "Pangu separa o céu da terra; de seu corpo morto nasce o mundo material.",
      afterlife: "Diyu, um submundo com múltiplas cortes de julgamento conforme as ações em vida.",
      summary: "Gigantes primordiais moldam o mundo, imperadores lendários ensinam as artes da civilização, e o equilíbrio entre yin e yang rege todas as coisas.",
      deities: [
        { name: "Pangu", role: "gigante primordial cujo corpo formou o mundo" },
        { name: "Nüwa", role: "criadora da humanidade, reparadora do céu" },
        { name: "Imperador de Jade", role: "governante supremo da corte celestial" },
      ],
    },
    african: {
      code: "AF", name: "Africana (Yorubá)", region: "África Ocidental", era: "Tradição oral, praticada até hoje",
      color: "var(--c-africa)", lat: 9.0, lon: 8.0, complete: false,
      tagline: "Orixás que guiam o destino entre o céu e a terra",
      supreme: { name: "Olodumare", note: "ser supremo, origem distante de toda a criação" },
      creationTheme: "Obatalá recebe de Olodumare a missão de criar a terra firme sobre as águas primordiais.",
      afterlife: "Reencontro com os ancestrais e possível reencarnação, mediados pelos orixás.",
      summary: "Um panteão vívido de orixás — forças da natureza e da experiência humana — medeia entre os seres humanos e Olodumare, a fonte suprema e distante de toda a criação.",
      deities: [
        { name: "Olodumare", role: "ser supremo, origem de tudo o que existe" },
        { name: "Xangô", role: "orixá do trovão, do fogo e da justiça" },
        { name: "Oxum", role: "orixá dos rios, da beleza e do amor" },
      ],
    },
    mesoamerican: {
      code: "MA", name: "Mesoamericana", region: "Povos Maia e Asteca", era: "c. 2000 a.C. – 1521 d.C.",
      color: "var(--c-mesoam)", lat: 19.4, lon: -99.1, complete: false,
      tagline: "Sóis que nascem e morrem para sustentar o mundo",
      supreme: { name: "Quetzalcóatl / Kukulkán", note: "a serpente emplumada, associada à criação e ao saber" },
      creationTheme: "O mundo atual é a era do 'Quinto Sol', erguida após a destruição de quatro eras anteriores.",
      afterlife: "O destino da alma depende do tipo de morte, não da conduta em vida.",
      summary: "Civilizações que acreditavam viver na era de um 'quinto sol', mantido em movimento por rituais e sacrifícios, sob deuses-serpente emplumados e senhores da noite.",
      deities: [
        { name: "Quetzalcóatl / Kukulkán", role: "a serpente emplumada, deus do vento e do saber" },
        { name: "Tezcatlipoca", role: "o espelho fumegante, senhor do destino e da noite" },
        { name: "Huitzilopochtli", role: "deus asteca da guerra e do sol" },
      ],
    },
  },

  glossary: [
    { term: "Titã", myth: "greek", def: "Divindade da geração anterior aos Olímpicos, filhos de Urano e Gaia, associados a forças primordiais." },
    { term: "Panteão", myth: null, def: "Conjunto de todos os deuses reconhecidos por uma cultura ou religião específica." },
    { term: "Ambrosia", myth: "greek", def: "Alimento dos deuses gregos, capaz de conferir longevidade ou imortalidade a quem o consumisse." },
    { term: "Oráculo", myth: "greek", def: "Local, sacerdote(isa) ou profecia através da qual os deuses gregos comunicavam sua vontade aos mortais." },
    { term: "Hybris", myth: "greek", def: "Orgulho ou arrogância excessivos que levam alguém a desafiar os deuses — quase sempre seguido de punição divina." },
    { term: "Ninfa", myth: "greek", def: "Espírito feminino divino associado à natureza: águas, árvores, montanhas e florestas." },
    { term: "Nêmesis", myth: "greek", def: "Divindade grega da retribuição, personificação do castigo contra a hybris." },
    { term: "Caos primordial", myth: "greek", def: "No relato de Hesíodo, o vazio original de onde surgiram as primeiras entidades divinas." },
    { term: "Elísios (Campos Elísios)", myth: "greek", def: "Paraíso e local de descanso eterno reservado a heróis e almas virtuosas na tradição grega." },
    { term: "Titanomaquia", myth: "greek", def: "A guerra entre os Titãs e os deuses Olímpicos pelo controle do cosmos, vencida por estes últimos." },
    { term: "Zigurate", myth: "mesopotamian", def: "Templo-torre escalonado de tijolos de barro, elo simbólico entre céu e terra na Mesopotâmia." },
    { term: "Ereshkigal", myth: "mesopotamian", def: "Deusa e rainha do submundo mesopotâmico, irmã mais velha de Inanna." },
    { term: "Cuneiforme", myth: "mesopotamian", def: "Sistema de escrita em cunha criado pelos sumérios por volta de 3400 a.C., a mais antiga forma de escrita conhecida." },
    { term: "Apsu (Abzu)", myth: "mesopotamian", def: "As águas doces primordiais, personificadas como deus e também como o domínio cósmico de Enki." },
    { term: "Me", myth: "mesopotamian", def: "Conjunto de decretos e poderes divinos que regem os fundamentos da civilização mesopotâmica." },
    { term: "Anunnaki", myth: "mesopotamian", def: "Termo genérico para as grandes divindades mesopotâmicas mais antigas, associadas ao céu e à autoridade." },
    { term: "Igigi", myth: "mesopotamian", def: "Na mitologia acádia, os deuses menores responsáveis pelo trabalho pesado antes da criação da humanidade." },
    { term: "Tábua dos Destinos", myth: "mesopotamian", def: "Objeto mítico que conferia autoridade suprema sobre o universo a quem o possuísse." },
    { term: "Kur / Irkalla", myth: "mesopotamian", def: "Nomes sumério e acádio para o submundo mesopotâmico, a 'terra sem retorno' governada por Ereshkigal." },
    { term: "Ragnarök", myth: "norse", def: "O cataclismo final da mitologia nórdica, quando os deuses caem em batalha e o mundo é refeito." },
    { term: "Valquíria", myth: "norse", def: "Guerreira nórdica que escolhe, entre os mortos em batalha, os dignos de entrar em Valhalla." },
    { term: "Yggdrasil", myth: "norse", def: "A árvore colossal que sustenta e conecta os nove mundos do cosmos nórdico." },
    { term: "Æsir", myth: "norse", def: "Uma das duas principais famílias de deuses nórdicos, associada à guerra e ao poder — inclui Odin e Thor." },
    { term: "Vanir", myth: "norse", def: "A segunda família de deuses nórdicos, associada à fertilidade, à natureza e à magia — inclui Freyja e Freyr." },
    { term: "Jötnar", myth: "norse", def: "Os gigantes da mitologia nórdica, forças da natureza frequentemente em conflito com os deuses." },
    { term: "Midgard", myth: "norse", def: "O mundo dos humanos na cosmologia nórdica, conectado aos demais reinos por Yggdrasil." },
    { term: "Bifröst", myth: "norse", def: "A ponte arco-íris flamejante que liga Asgard, reino dos deuses, a Midgard." },
    { term: "Mjölnir", myth: "norse", def: "O martelo mágico de Thor, capaz de nivelar montanhas e sempre retornar às suas mãos." },
    { term: "Ginnungagap", myth: "norse", def: "O vazio primordial entre o fogo e o gelo de onde nasceu o universo nórdico." },
    { term: "Ma'at", myth: "egyptian", def: "Conceito egípcio de ordem cósmica, verdade e equilíbrio, personificado também como deusa." },
  ],
};
