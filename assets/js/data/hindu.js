/* Hindu / Védica — textos originais escritos a partir de pesquisa factual. */
window.MYTHOS_DATA.mythologies.hindu = {
  code: "HI", name: "Hindu / Védica", region: "Subcontinente Indiano", era: "c. 1500 a.C. até hoje",
  color: "var(--c-hindu)", lat: 22.0, lon: 79.0,
  complete: true,
  tagline: "O ciclo eterno de criação, preservação e destruição",
  supreme: { name: "Brahma, Vishnu e Shiva", note: "a Trimurti — criação, preservação e destruição, faces de uma mesma realidade suprema" },
  creationTheme: "O universo se expande e se recolhe em ciclos cósmicos infinitos; Brahma renasce a cada novo ciclo de um lótus que brota do umbigo de Vishnu.",
  afterlife: "Samsara — o ciclo de nascimento, morte e renascimento regido pelo karma, até a libertação final (moksha).",
  summary: "Dos hinos do Rig Veda, compostos há mais de três mil anos, aos grandes épicos Ramayana e Mahabharata e às coleções dos Puranas, a tradição hindu construiu uma das cosmologias mais vastas da humanidade. O tempo é medido em eras de milhões de anos que se repetem sem fim; deuses e asuras disputam o equilíbrio do mundo; e Vishnu desce à terra em diferentes formas — os avatares — sempre que o dharma, a ordem justa, está ameaçado. Muitas dessas histórias continuam vivas hoje em templos, festivais e lares de mais de um bilhão de pessoas.",
  deities: [
    { name: "Brahma", role: "o criador do universo" },
    { name: "Vishnu", role: "o preservador, encarna-se em avatares como Rama e Krishna" },
    { name: "Shiva", role: "o destruidor e transformador" },
  ],
  genealogy: [
    { parents: "Brahman (a realidade suprema)", children: ["Brahma", "Vishnu", "Shiva"] },
    { parents: "Brahma", children: ["Os Prajapatis", "Manu Svayambhuva", "Daksha"] },
    { parents: "Kashyapa & Aditi", children: ["Indra", "Surya", "Varuna", "Mitra", "Vamana"] },
    { parents: "Kashyapa & Diti", children: ["Hiranyakashipu", "Hiranyaksha"] },
    { parents: "Daksha", children: ["Sati", "Aditi", "Diti"] },
    { parents: "Himavat & Mena", children: ["Parvati", "Ganga"] },
    { parents: "Shiva & Parvati", children: ["Ganesha", "Kartikeya (Skanda)"] },
    { parents: "Vishnu — avatares", children: ["Matsya", "Kurma", "Varaha", "Narasimha", "Vamana", "Parashurama", "Rama", "Krishna", "Buda", "Kalki"] },
    { parents: "Devi (a Deusa)", children: ["Durga", "Kali", "Lakshmi", "Saraswati"] },
  ],
  stories: [
    {
      slug: "o-sacrificio-de-purusha", title: "O Sacrifício de Purusha",
      hook: "Um ser cósmico de mil cabeças é oferecido em sacrifício — e de seu corpo nasce o mundo inteiro.",
      tags: ["Criação", "Sacrifício", "Védico"],
      body: [
        "Um dos hinos mais célebres do Rig Veda, o Purusha Sukta, descreve a criação a partir de Purusha, um ser primordial de mil cabeças, mil olhos e mil pés, que envolvia a terra por todos os lados e ainda a ultrapassava. Tudo o que existiu, existe e existirá era Purusha.",
        "Os deuses realizaram um grande sacrifício, e o próprio Purusha foi a oferenda. De sua mente nasceu a lua; de seus olhos, o sol; de sua boca, Indra e Agni, o fogo; de seu sopro, o vento. Do umbigo surgiu o espaço intermediário, da cabeça o céu, dos pés a terra.",
        "O mesmo hino diz que de partes de seu corpo surgiram também os grupos da sociedade védica — uma passagem muito discutida até hoje. Para os sacerdotes, o mito ensinava que o sacrifício ritual não apenas honrava os deuses, mas renovava, a cada vez, a própria ordem do cosmos.",
      ],
    },
    {
      slug: "o-lotus-do-umbigo-de-vishnu", title: "O Lótus do Umbigo de Vishnu",
      hook: "Entre um universo e outro, Vishnu dorme sobre uma serpente — e de seu sonho nasce o criador.",
      tags: ["Criação", "Ciclos Cósmicos"],
      body: [
        "Nos Puranas, o universo não é criado uma única vez: ele surge, dura bilhões de anos e se dissolve, apenas para surgir de novo. Nos intervalos entre os ciclos, tudo volta a ser um oceano sem forma, e Vishnu repousa sobre as espirais de Shesha, a serpente de mil cabeças, flutuando nas águas.",
        "Quando chega a hora de um novo ciclo, um lótus brota do umbigo do deus adormecido, e sobre suas pétalas aparece Brahma, de quatro faces voltadas para os quatro pontos cardeais. Sem saber de onde veio, Brahma medita longamente até compreender sua tarefa: dar forma ao mundo e aos seres.",
        "Um 'dia de Brahma', chamado kalpa, dura 4,32 bilhões de anos humanos; ao fim dele, o mundo se recolhe, e o ciclo recomeça. Essa escala de tempo, impressionantemente vasta, fez do pensamento indiano um dos poucos da Antiguidade a imaginar o universo com idades medidas em bilhões de anos.",
      ],
    },
    {
      slug: "indra-e-vritra", title: "Indra e Vritra",
      hook: "Uma serpente gigante aprisiona todas as águas do mundo — e o rei dos deuses vai libertá-las com seu raio.",
      tags: ["Heroísmo", "Monstro", "Védico"],
      body: [
        "Nos tempos védicos, Indra era o mais celebrado dos deuses: guerreiro, senhor do trovão e bebedor do soma, a bebida sagrada que lhe dava força. Seu maior feito, cantado em dezenas de hinos, foi a vitória sobre Vritra, um dragão-serpente cujo nome significa 'aquele que obstrui'.",
        "Vritra havia se enroscado nas montanhas e retido dentro delas todas as águas do mundo, deixando a terra seca e os homens à beira da morte. Fortalecido por três taças de soma e armado com o vajra, o raio forjado pelo artesão divino Tvashtr, Indra enfrentou o monstro.",
        "Com um golpe, Indra rachou o corpo de Vritra e abriu as montanhas, e as águas correram 'como vacas mugindo' em direção ao mar. O mito celebrava a chegada das chuvas das monções, e fez de Indra o modelo do rei guerreiro — embora, nos séculos seguintes, ele fosse ofuscado por Vishnu e Shiva.",
      ],
    },
    {
      slug: "matsya-e-o-diluvio-de-manu", title: "Matsya e o Dilúvio de Manu",
      hook: "Um peixinho pede proteção a um rei — e acaba salvando o mundo de um dilúvio universal.",
      tags: ["Dilúvio", "Avatar", "Salvação"],
      body: [
        "Certa manhã, enquanto Manu, o primeiro homem e rei da humanidade, lavava as mãos num rio, um peixe minúsculo nadou até suas palmas e pediu que o protegesse dos peixes maiores. Manu o colocou num jarro, mas o peixe cresceu; passou-o para um lago, e o peixe cresceu de novo; por fim, levou-o ao oceano.",
        "O peixe então se revelou como Matsya, a primeira encarnação de Vishnu, e avisou: em breve um grande dilúvio cobriria toda a terra. Manu deveria construir um barco e embarcar nele os sete sábios, as sementes de todas as plantas e casais de todos os seres vivos.",
        "Quando as águas subiram, Matsya apareceu com um enorme chifre na cabeça; Manu amarrou o barco a ele com a serpente Vasuki como corda, e o peixe o rebocou até o alto das montanhas do Himalaia. Passado o dilúvio, Manu repovoou a terra. A semelhança com outros relatos de dilúvio, como os da Mesopotâmia e da Bíblia, intriga estudiosos até hoje.",
      ],
    },
    {
      slug: "o-batimento-do-oceano-de-leite", title: "O Batimento do Oceano de Leite",
      hook: "Deuses e demônios se unem para extrair do mar o néctar da imortalidade — usando uma montanha como batedor.",
      tags: ["Imortalidade", "Cooperação", "Avatar"],
      body: [
        "Enfraquecidos por uma maldição, os devas, os deuses, procuraram Vishnu, que lhes aconselhou bater o Oceano de Leite para obter o amrita, o néctar da imortalidade. Como a tarefa era grande demais, eles fizeram uma trégua com seus rivais, os asuras, prometendo dividir o néctar.",
        "Usaram o monte Mandara como pá de bater e a serpente Vasuki como corda: os asuras puxavam de um lado, os devas do outro. Quando a montanha começou a afundar, Vishnu assumiu a forma de Kurma, uma tartaruga gigante, e a sustentou no casco. Do oceano agitado surgiu primeiro um veneno terrível, o halahala, que ameaçava destruir tudo — e Shiva o bebeu, retendo-o na garganta, que ficou azul. Por isso ele é chamado Nilakantha, 'o de garganta azul'.",
        "Depois vieram maravilhas: a vaca dos desejos, a deusa Lakshmi e, por fim, Dhanvantari, o médico dos deuses, trazendo o pote de amrita. Os asuras o tomaram, mas Vishnu se transformou em Mohini, uma mulher deslumbrante, que os distraiu e entregou todo o néctar aos devas, garantindo sua imortalidade.",
      ],
    },
    {
      slug: "narasimha-e-prahlada", title: "Narasimha e Prahlada",
      hook: "Um rei que não podia ser morto por homem nem animal, de dia nem de noite, encontra uma brecha divina.",
      tags: ["Avatar", "Devoção", "Astúcia"],
      body: [
        "O rei asura Hiranyakashipu obteve de Brahma uma bênção que parecia torná-lo invencível: não poderia ser morto por homem nem animal, nem de dia nem de noite, nem dentro nem fora de casa, nem na terra nem no céu, por nenhuma arma. Embriagado de poder, proibiu que qualquer um adorasse Vishnu, a quem odiava.",
        "Seu próprio filho, Prahlada, porém, era um devoto fervoroso de Vishnu. O rei tentou de tudo para dobrá-lo — e, depois, para matá-lo: mandou lançá-lo de um penhasco, pisoteá-lo por elefantes e queimá-lo numa fogueira. Em cada tentativa, o menino saiu ileso, repetindo o nome de Vishnu.",
        "Furioso, Hiranyakashipu perguntou se Vishnu estava também naquela coluna do palácio, e a golpeou. Dela saiu Narasimha, metade homem e metade leão, ao entardecer, que levou o rei até a soleira da porta, deitou-o sobre os próprios joelhos e o despedaçou com as garras — sem violar nenhuma das condições da bênção.",
      ],
    },
    {
      slug: "vamana-e-os-tres-passos", title: "Vamana e os Três Passos",
      hook: "Um anão pede a um rei generoso apenas o espaço de três passos — e mede o universo inteiro.",
      tags: ["Avatar", "Astúcia", "Generosidade"],
      body: [
        "Bali, um rei asura neto de Prahlada, era tão virtuoso e poderoso que conquistou os três mundos e expulsou os deuses do céu. Aditi, mãe dos deuses, pediu ajuda a Vishnu, que nasceu como seu filho na forma de Vamana, um jovem brâmane anão.",
        "Vamana foi até um grande sacrifício realizado por Bali, conhecido por nunca recusar um pedido. Pediu-lhe apenas o espaço que pudesse cobrir com três passos. O mestre de Bali percebeu o truque e o advertiu, mas o rei, fiel à sua palavra, concedeu o pedido.",
        "Vamana cresceu até tornar-se imenso: com o primeiro passo cobriu a terra, com o segundo, os céus. Não havendo lugar para o terceiro, Bali ofereceu a própria cabeça, e Vishnu o empurrou para o mundo inferior — mas, comovido por sua honestidade, fez dele rei desse reino. Em Kerala, o festival de Onam celebra a visita anual de Bali a seu antigo povo.",
      ],
    },
    {
      slug: "sati-e-o-sacrificio-de-daksha", title: "Sati e o Sacrifício de Daksha",
      hook: "Humilhada pelo pai, a esposa de Shiva se lança ao fogo — e a fúria do marido abala o universo.",
      tags: ["Amor", "Tragédia", "Fúria"],
      body: [
        "Sati, filha do poderoso Daksha, casou-se com Shiva contra a vontade do pai, que desprezava o deus asceta coberto de cinzas e cercado de espíritos. Quando Daksha organizou um grandioso sacrifício e convidou todos os deuses, deixou de fora apenas Shiva.",
        "Sati foi assim mesmo à cerimônia, onde o pai insultou seu marido diante de todos. Incapaz de suportar a humilhação, ela invocou o fogo de sua própria energia e se deixou consumir pelas chamas. Ao saber, Shiva, em fúria, arrancou um tufo de cabelo e dele criou Virabhadra, um guerreiro terrível que destruiu o sacrifício e decapitou Daksha.",
        "Depois, desolado, Shiva vagou pelo mundo carregando o corpo de Sati, numa dança de dor que ameaçava destruir o cosmos. Para detê-lo, Vishnu cortou o corpo em pedaços com seu disco; os lugares onde caíram tornaram-se santuários da Deusa, os Shakti Peethas. Sati renasceria depois como Parvati, e voltaria a se unir a Shiva.",
      ],
    },
    {
      slug: "ganesha-e-a-cabeca-de-elefante", title: "Ganesha e a Cabeça de Elefante",
      hook: "Um filho fiel defende a porta da mãe contra o próprio pai — e ganha uma nova cabeça.",
      tags: ["Família", "Lealdade", "Origem"],
      body: [
        "Querendo um guardião só seu, Parvati moldou um menino a partir da pasta perfumada com que se banhava e lhe deu vida. Pediu-lhe que vigiasse a entrada enquanto ela tomava banho e não deixasse ninguém passar.",
        "Shiva, que estava longe havia muito tempo, voltou para casa e encontrou um desconhecido barrando-lhe o caminho. O menino se recusou a deixá-lo entrar, e Shiva, enfurecido, cortou-lhe a cabeça. Quando Parvati viu o filho morto, sua dor e sua raiva ameaçaram destruir a criação.",
        "Para acalmá-la, Shiva ordenou que trouxessem a cabeça do primeiro ser vivo que encontrassem — e os mensageiros voltaram com a de um elefante. Shiva a colocou no corpo do menino, devolveu-lhe a vida e o nomeou chefe de seus seguidores (ganas). Ganesha tornou-se o removedor de obstáculos, invocado no início de qualquer empreendimento.",
      ],
    },
    {
      slug: "a-descida-do-ganges", title: "A Descida do Ganges",
      hook: "Para salvar as almas dos ancestrais, um rei convence o rio celeste a descer à terra.",
      tags: ["Rio Sagrado", "Devoção", "Ancestrais"],
      body: [
        "Os sessenta mil filhos do rei Sagara foram reduzidos a cinzas pela ira do sábio Kapila, a quem tinham ofendido injustamente. Suas almas só encontrariam paz se fossem banhadas pelas águas do Ganga, o rio sagrado que corria apenas no céu.",
        "Gerações se passaram até que Bhagiratha, descendente de Sagara, dedicou-se a anos de penitência rigorosa. Brahma concordou em enviar o rio, mas havia um problema: a força da queda de Ganga partiria a terra ao meio. Bhagiratha então pediu ajuda a Shiva.",
        "Shiva aceitou receber o rio sobre sua cabeça. Ganga despencou do céu com toda a sua fúria, mas perdeu-se nos cabelos emaranhados do deus e, domada, desceu em correntes mansas até a terra. Bhagiratha a guiou até as cinzas dos ancestrais, que finalmente foram libertos. Até hoje, banhar-se no Ganges é considerado um ato de purificação.",
      ],
    },
    {
      slug: "durga-e-mahishasura", title: "Durga e Mahishasura",
      hook: "Nenhum deus conseguia vencer o demônio-búfalo — então todos uniram seus poderes numa só deusa.",
      tags: ["Heroísmo", "Deusa", "Vitória do Bem"],
      body: [
        "Mahishasura, um asura capaz de assumir a forma de búfalo, recebera a bênção de não poder ser morto por nenhum homem ou deus. Confiante, derrotou os devas e tomou o céu. Os deuses, humilhados, reuniram-se diante de Brahma, Vishnu e Shiva, e de sua indignação coletiva brotou uma luz imensa.",
        "Dessa luz nasceu Durga, uma deusa radiante de muitos braços. Cada deus lhe deu sua arma: o tridente de Shiva, o disco de Vishnu, o raio de Indra; o Himalaia lhe deu um leão como montaria. Durga partiu para a batalha e destruiu os exércitos de Mahishasura.",
        "Por nove dias e nove noites, o demônio mudou de forma — búfalo, leão, elefante, homem — mas Durga o acompanhou em cada transformação. No décimo dia, quando ele tentava sair do corpo de búfalo, ela o decapitou. A vitória é celebrada no festival de Navaratri e Durga Puja, um dos maiores da Índia.",
      ],
    },
    {
      slug: "rama-e-o-resgate-de-sita", title: "Rama e o Resgate de Sita",
      hook: "Um príncipe exilado atravessa a Índia e o oceano para resgatar a esposa raptada por um rei-demônio.",
      tags: ["Épico", "Avatar", "Lealdade"],
      body: [
        "O Ramayana, épico atribuído ao sábio Valmiki, narra a vida de Rama, príncipe de Ayodhya e sétimo avatar de Vishnu. Por uma intriga palaciana, ele é exilado por catorze anos na floresta, acompanhado de sua esposa Sita e de seu irmão Lakshmana.",
        "Na floresta, Ravana, o rei-demônio de dez cabeças que governava a ilha de Lanka, raptou Sita com um ardil e a levou em sua carruagem voadora. Rama procurou-a desesperadamente e encontrou aliados entre os vanaras, um povo de macacos. O mais fiel deles, Hanuman, saltou sobre o oceano até Lanka, encontrou Sita e incendiou a cidade com a própria cauda.",
        "Os vanaras construíram uma ponte de pedras flutuantes até a ilha, e na grande batalha Rama matou Ravana com uma flecha divina. O retorno de Rama a Ayodhya, iluminado por fileiras de lamparinas, é lembrado no Diwali, o festival das luzes. O épico se espalhou por todo o Sudeste Asiático, em versões que vão da Tailândia à Indonésia.",
      ],
    },
    {
      slug: "krishna-ergue-o-govardhana", title: "Krishna Ergue o Monte Govardhana",
      hook: "Para proteger sua aldeia da ira de Indra, um jovem pastor levanta uma montanha com um único dedo.",
      tags: ["Avatar", "Proteção", "Devoção"],
      body: [
        "Krishna, oitavo avatar de Vishnu, passou a infância entre pastores de vacas na aldeia de Vrindavan, famoso por suas travessuras — como roubar manteiga das vizinhas. Todo ano, os aldeões faziam grandes oferendas a Indra, deus das chuvas, mas Krishna os convenceu a honrar, em vez disso, o monte Govardhana, que alimentava seu gado.",
        "Ofendido, Indra desencadeou uma tempestade colossal sobre Vrindavan: chuvas torrenciais caíram por dias, ameaçando afogar pessoas e animais. Os aldeões correram até Krishna, desesperados.",
        "Calmamente, o menino ergueu o monte Govardhana inteiro com o dedo mínimo da mão esquerda e o manteve no alto como um guarda-chuva gigante durante sete dias, abrigando toda a aldeia. Indra reconheceu sua derrota e veio se curvar diante de Krishna. O episódio é celebrado até hoje no festival de Govardhan Puja, no dia seguinte ao Diwali.",
      ],
    },
    {
      slug: "savitri-e-yama", title: "Savitri e Yama",
      hook: "Uma princesa segue o deus da morte e, com inteligência, arranca dele a vida do marido.",
      tags: ["Amor", "Morte", "Astúcia"],
      body: [
        "Narrada no Mahabharata, a história conta que a princesa Savitri escolheu como marido Satyavan, um jovem nobre que vivia exilado na floresta com o pai cego. Um sábio a avisou: Satyavan morreria exatamente um ano após o casamento. Savitri casou-se mesmo assim.",
        "No dia previsto, Satyavan desmaiou na floresta, e Yama, o deus da morte, veio buscar sua alma com um laço. Savitri o seguiu. Yama tentou dissuadi-la, mas, impressionado com suas palavras sobre o dharma e a virtude, ofereceu-lhe qualquer bênção, exceto a vida do marido.",
        "Savitri pediu a visão e o reino de volta para o sogro; depois, filhos para o próprio pai. Yama concedeu tudo. Por fim, ela pediu ter cem filhos com Satyavan. Ao concordar, Yama percebeu que só poderia cumprir a promessa devolvendo-lhe o marido — e, vencido pela sabedoria dela, libertou a alma de Satyavan. Mulheres casadas ainda celebram Savitri no ritual de Vat Savitri.",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Dharma", myth: "hindu", def: "A ordem justa do cosmos e da sociedade, e o dever de cada ser de agir de acordo com ela." },
  { term: "Karma", myth: "hindu", def: "A lei de causa e efeito moral: cada ação gera consequências que moldam as vidas futuras." },
  { term: "Samsara", myth: "hindu", def: "O ciclo contínuo de nascimento, morte e renascimento ao qual os seres estão presos." },
  { term: "Moksha", myth: "hindu", def: "A libertação definitiva do samsara, objetivo último da vida espiritual em muitas escolas hindus." },
  { term: "Avatar", myth: "hindu", def: "A descida de um deus à terra em forma física, sobretudo as encarnações de Vishnu para restaurar o dharma." },
  { term: "Trimurti", myth: "hindu", def: "A tríade Brahma, Vishnu e Shiva, que representa a criação, a preservação e a destruição do universo." },
  { term: "Vedas", myth: "hindu", def: "Os textos sagrados mais antigos do hinduísmo, compostos em sânscrito; o Rig Veda é o mais antigo deles." },
  { term: "Devas e Asuras", myth: "hindu", def: "Duas classes de seres divinos em disputa constante: os devas, deuses da ordem, e os asuras, seus rivais." },
  { term: "Amrita", myth: "hindu", def: "O néctar da imortalidade obtido pelo batimento do Oceano de Leite." },
  { term: "Yuga", myth: "hindu", def: "Cada uma das quatro eras que compõem um ciclo cósmico; a atual, Kali Yuga, é a mais sombria." },
);
