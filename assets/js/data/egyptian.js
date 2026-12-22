/* Egípcia — textos originais escritos a partir de pesquisa factual. */
window.MYTHOS_DATA.mythologies.egyptian = {
  code: "EG", name: "Egípcia", region: "Egito Antigo", era: "c. 3100 a.C. – 30 a.C.",
  color: "var(--c-egypt)", lat: 30.0, lon: 31.2,
  complete: true,
  tagline: "Ordem cósmica sob o olhar do sol",
  supreme: { name: "Rá (Atum-Rá, depois Amon-Rá)", note: "deus do sol, criador e rei dos deuses, que atravessa o céu de dia e o mundo inferior à noite" },
  creationTheme: "Das águas escuras de Nun emerge a primeira colina; sobre ela, o deus criador dá origem a todos os outros.",
  afterlife: "O morto atravessa o Duat e tem o coração pesado contra a pena de Ma'at; os justos seguem para o Campo de Juncos.",
  summary: "Por mais de três mil anos, à margem do Nilo, os egípcios imaginaram o mundo como uma ordem frágil — Ma'at — cercada por um caos que nunca desaparece por completo. O sol morre e renasce todos os dias, o rio sobe e desce em ciclos, e os deuses, muitos deles com cabeça de animal, lutam para manter esse equilíbrio. No centro dos mitos está a família de Osíris: um rei assassinado pelo irmão, ressuscitado pela esposa e vingado pelo filho — a história que dava sentido à realeza do faraó e à esperança de vida após a morte.",
  deities: [
    { name: "Rá", role: "deus do sol, viaja pelo céu em sua barca solar" },
    { name: "Osíris", role: "senhor dos mortos e do renascimento" },
    { name: "Ísis", role: "deusa da magia e da maternidade" },
  ],
  genealogy: [
    { parents: "Atum (Rá-Atum)", children: ["Shu", "Tefnut"] },
    { parents: "Shu & Tefnut", children: ["Geb", "Nut"] },
    { parents: "Geb & Nut", children: ["Osíris", "Ísis", "Set", "Néftis", "Hórus, o Velho"] },
    { parents: "Osíris & Ísis", children: ["Hórus"] },
    { parents: "Osíris & Néftis", children: ["Anúbis"] },
    { parents: "Rá", children: ["Hathor", "Sekhmet", "Ma'at"] },
    { parents: "Ptah & Sekhmet", children: ["Nefertum"] },
    { parents: "Amon & Mut", children: ["Khonsu"] },
  ],
  stories: [
    {
      slug: "a-colina-primordial", title: "A Colina Primordial",
      hook: "No princípio havia apenas água escura e imóvel — até que uma colina rompeu a superfície.",
      tags: ["Criação", "Cosmogonia"],
      body: [
        "Antes de existir céu ou terra, havia somente Nun: um oceano infinito, escuro e sem movimento, que continha em potência tudo o que viria a ser. Segundo os sacerdotes de Heliópolis, dessas águas ergueu-se um monte de terra, o benben, e sobre ele surgiu Atum, o deus que criou a si mesmo.",
        "Sozinho, Atum gerou o primeiro casal divino: Shu, o ar seco, e Tefnut, a umidade — em algumas versões espirrando e cuspindo, em outras por um ato solitário de criação. Shu e Tefnut se uniram e geraram Geb, a terra, e Nut, o céu, que viviam tão abraçados que nada podia existir entre eles, até que Shu se colocou no meio e ergueu Nut ao alto.",
        "Conta-se que, certa vez, Shu e Tefnut se perderam nas águas de Nun, e Atum enviou seu Olho para procurá-los. Quando os filhos voltaram, o deus chorou de alegria, e de suas lágrimas (remet) nasceram os seres humanos (remetch) — um jogo de palavras que os egípcios levavam muito a sério.",
      ],
    },
    {
      slug: "ptah-cria-pela-palavra", title: "Ptah Cria pela Palavra",
      hook: "Em Mênfis, o mundo não nasceu de um ato físico, mas de um pensamento pronunciado em voz alta.",
      tags: ["Criação", "Palavra", "Sabedoria"],
      body: [
        "Os sacerdotes de Mênfis, capital do Egito unificado, tinham sua própria versão da origem do mundo, preservada numa laje de pedra escura conhecida como Pedra de Shabaka. Nela, o criador é Ptah, deus dos artesãos e dos construtores, que existia antes mesmo de Atum.",
        "Ptah concebeu cada coisa em seu coração — que, para os egípcios, era a sede do pensamento — e então a pronunciou com a língua. Bastava nomear para que a coisa passasse a existir: deuses, cidades, templos, alimentos e oferendas surgiram dessa forma, um a um.",
        "Assim, os próprios deuses de Heliópolis eram, para Mênfis, criações de Ptah. A ideia de um mundo criado pela palavra de um deus é uma das mais antigas registradas por escrito — e mostra como cada grande cidade egípcia disputava a honra de ter sido o berço da criação.",
      ],
    },
    {
      slug: "khnum-e-o-torno-de-oleiro", title: "Khnum e o Torno de Oleiro",
      hook: "O deus com cabeça de carneiro modela cada criança no barro antes que ela nasça.",
      tags: ["Criação da Humanidade", "Nascimento"],
      body: [
        "Khnum, deus com cabeça de carneiro venerado em Elefantina, junto à primeira catarata do Nilo, era imaginado como um oleiro divino. Sentado diante de seu torno, ele moldava do barro do rio os corpos dos seres humanos — e também o seu ka, a força vital que acompanha cada pessoa.",
        "Depois de moldada a figura, a deusa Heqet, com cabeça de rã, soprava-lhe a vida, e a criança era colocada no ventre da mãe. Por isso Khnum e Heqet eram invocados nos partos, e cenas de templos mostram o deus modelando faraós ainda antes do nascimento.",
        "Khnum também guardava as cavernas de onde, se acreditava, brotavam as águas da cheia anual do Nilo. Numa inscrição tardia, a Estela da Fome, conta-se que, depois de sete anos sem cheia, Khnum apareceu em sonho ao faraó Djoser, queixou-se de seus templos abandonados e prometeu soltar as águas. Ao acordar, o rei concedeu terras e rendas ao templo do deus.",
      ],
    },
    {
      slug: "os-cinco-dias-roubados", title: "Os Cinco Dias Roubados",
      hook: "Proibida de dar à luz em qualquer dia do ano, a deusa do céu recebe ajuda de uma aposta com a Lua.",
      tags: ["Astúcia", "Tempo", "Nascimento"],
      body: [
        "Segundo o relato preservado por Plutarco, o deus Sol descobriu que Nut, a deusa do céu, havia se unido em segredo a Geb e, furioso, amaldiçoou-a: ela não poderia dar à luz em nenhum dia de nenhum mês do ano. O ano tinha então 360 dias, e todos estavam proibidos.",
        "Thoth, o deus da sabedoria, que amava Nut, encontrou uma saída: desafiou a Lua (Selene, em Plutarco; associada a Khonsu em recontos modernos) para uma partida de tabuleiro e, rodada após rodada, ganhou pequenas porções de sua luz. Somadas, elas formaram cinco dias novos, que não pertenciam a nenhum mês e, portanto, escapavam ao decreto de Rá.",
        "Em cada um desses dias nasceu um filho de Nut: Osíris, Hórus, o Velho, Set, Ísis e Néftis. Os egípcios mantinham esses cinco dias epagômenos ao fim do calendário como festas de aniversário dos deuses. Em recontos posteriores, acrescenta-se que, desde então, a Lua já não brilha inteira todas as noites.",
      ],
    },
    {
      slug: "o-assassinato-de-osiris", title: "O Assassinato de Osíris",
      hook: "Um banquete, um baú sob medida e um irmão disposto a tudo pelo trono.",
      tags: ["Traição", "Morte", "Realeza"],
      body: [
        "Osíris reinou sobre o Egito como um rei sábio: ensinou aos homens a agricultura, deu-lhes leis e o culto aos deuses. Seu irmão Set, senhor do deserto e das tempestades, ardia de inveja e tramou sua morte com outros conspiradores.",
        "Set mandou construir um baú magnífico, feito exatamente nas medidas do corpo de Osíris, e o apresentou num banquete, prometendo-o a quem coubesse perfeitamente dentro dele. Os convidados tentaram, um a um, sem sucesso — até que Osíris se deitou no baú. No mesmo instante, os conspiradores fecharam a tampa, selaram-na com chumbo derretido e lançaram o baú no Nilo.",
        "A correnteza levou o baú até o mar e, dali, até Biblos, na costa do Líbano, onde uma árvore cresceu ao seu redor e o encerrou dentro do tronco. O rei local, impressionado com a beleza da árvore, mandou cortá-la para servir de coluna em seu palácio — sem saber que guardava ali o corpo de um deus.",
      ],
    },
    {
      slug: "isis-reune-osiris", title: "Ísis Reúne Osíris",
      hook: "Despedaçado pelo irmão e espalhado pelo Egito, o rei morto é recomposto pelo amor da esposa.",
      tags: ["Amor", "Ressurreição", "Magia"],
      body: [
        "Ísis percorreu o mundo em luto até descobrir a coluna em Biblos. Revelou-se à rainha local, recuperou o baú e o trouxe de volta ao Egito, escondendo-o nos pântanos do Delta. Mas Set, caçando à luz da lua, encontrou o corpo e, furioso, o retalhou em catorze pedaços, que espalhou por todo o país.",
        "Ísis percorreu os pântanos num barco de papiro, recolhendo cada parte; em cada lugar onde encontravam um fragmento, ergueu-se mais tarde um santuário de Osíris. Nos textos egípcios, ela e a irmã Néftis choram o morto na forma de duas aves de rapina. Com a ajuda de Anúbis, que envolveu o corpo em faixas de linho, elas o recompuseram — e assim nasceu a primeira múmia.",
        "Com sua magia, Ísis devolveu a Osíris o sopro da vida por tempo suficiente para conceber um filho, Hórus. Mas Osíris não voltou a reinar entre os vivos: tornou-se o senhor do Duat, o mundo dos mortos, onde passou a acolher e julgar todos os que chegam depois dele.",
      ],
    },
    {
      slug: "isis-e-os-sete-escorpioes", title: "Ísis e os Sete Escorpiões",
      hook: "Fugindo de Set com o filho recém-nascido, a deusa recebe uma porta fechada na cara — e uma lição sobre compaixão.",
      tags: ["Maternidade", "Cura", "Hospitalidade"],
      body: [
        "Set mantinha Ísis presa, mas, a conselho de Thoth, ela fugiu ao anoitecer para esconder o pequeno Hórus nos pântanos de papiro do Delta. Sete escorpiões a escoltavam: três à frente, dois aos lados e dois atrás. No caminho, ela procurou abrigo na casa de uma mulher rica, que, vendo uma andarilha cercada de escorpiões, bateu-lhe a porta.",
        "Uma pobre camponesa acolheu a deusa em sua casa humilde. Mas os escorpiões, ofendidos, juntaram seus venenos no ferrão de Tefen, que entrou por baixo da porta da mulher rica e picou seu filho. A casa pegou fogo e a mãe saiu correndo pelas ruas, gritando por socorro, sem que ninguém a ajudasse.",
        "Ísis, que não podia ver uma criança sofrer, impôs as mãos sobre o menino e chamou, um a um, os venenos pelo nome, ordenando que saíssem. A criança se salvou, e a mulher rica, arrependida, entregou seus bens à camponesa. Esse feitiço era gravado em estelas de cura, usadas por séculos contra picadas de escorpião e de serpente.",
      ],
    },
    {
      slug: "horus-contra-set", title: "Hórus contra Set",
      hook: "Oitenta anos de disputa diante do tribunal dos deuses para decidir quem herda o trono do Egito.",
      tags: ["Realeza", "Justiça", "Rivalidade"],
      body: [
        "Já adulto, Hórus reivindicou o trono de seu pai, mas Set, mais velho e mais forte, alegava ter direito à coroa. Os deuses se reuniram em tribunal, e o caso se arrastou por oitenta anos — Rá favorecia Set, outros deuses apoiavam Hórus, e Ísis usava toda sua astúcia para defender o filho.",
        "Os dois rivais se enfrentaram em várias provas: transformaram-se em hipopótamos para ver quem aguentava mais tempo submerso, disputaram uma corrida em que os barcos deveriam ser de pedra e lutaram corpo a corpo. Numa dessas lutas, Set arrancou os olhos de Hórus — mas a deusa Hathor os curou, e o olho restaurado, o wedjat, tornou-se o amuleto de proteção mais popular do Egito.",
        "Por fim, os deuses escreveram a Osíris, no mundo dos mortos, que respondeu lembrando-lhes quem fazia crescer os grãos que os alimentavam. Hórus foi coroado rei do Egito, e Set recebeu outro papel: tornou-se o defensor da barca de Rá. Desde então, cada faraó governava como a encarnação viva de Hórus.",
      ],
    },
    {
      slug: "o-nome-secreto-de-ra", title: "O Nome Secreto de Rá",
      hook: "Para conquistar o poder supremo, Ísis cria uma serpente com a própria saliva do deus do sol.",
      tags: ["Magia", "Astúcia", "Poder"],
      body: [
        "Rá tinha muitos nomes, mas um deles — o verdadeiro — era secreto, e quem o conhecesse teria poder sobre ele. Ísis, a mais hábil das feiticeiras, desejava esse conhecimento. Rá já estava velho, e a baba escorria de sua boca enquanto caminhava pelo céu.",
        "Ísis recolheu a saliva caída na terra, misturou-a com barro e modelou uma serpente, que deixou no caminho percorrido diariamente pelo deus. A serpente o picou, e como fora feita de sua própria substância, nenhum deus conseguia neutralizar o veneno. Rá ardia em febre e tremia, sem saber o que o atingira.",
        "Ísis ofereceu-se para curá-lo, mas exigiu que ele lhe dissesse seu verdadeiro nome. Rá tentou enganá-la recitando títulos — 'Khepri pela manhã, Rá ao meio-dia, Atum à tarde' — mas o veneno só piorava. Por fim, ele transmitiu o nome diretamente ao coração dela. Ísis expulsou o veneno, e desde então nenhuma magia superou a sua.",
      ],
    },
    {
      slug: "sekhmet-e-a-cerveja-vermelha", title: "Sekhmet e a Cerveja Vermelha",
      hook: "Para punir a humanidade rebelde, Rá liberta uma leoa sedenta de sangue — e depois precisa enganá-la.",
      tags: ["Punição", "Destruição", "Astúcia"],
      body: [
        "Quando Rá envelheceu, os seres humanos começaram a conspirar contra ele. O deus convocou o conselho divino e, a conselho deles, enviou seu Olho para castigá-los, na forma da deusa Hathor. Ao chegar à terra, porém, ela se transformou em Sekhmet, uma leoa feroz, e passou a massacrar os homens sem parar.",
        "Rá viu que, se nada fosse feito, não restaria ninguém. Mandou então buscar ocre vermelho em Elefantina, mandou misturá-lo a sete mil jarros de cerveja e espalhou a bebida pelos campos durante a noite, até que a terra parecesse inundada de sangue.",
        "Ao amanhecer, Sekhmet viu o líquido vermelho, achou que era sangue e bebeu até se embriagar e já não reconheceu os homens que vinha matar. A humanidade foi salva, mas Rá, cansado, retirou-se para o céu nas costas de Nut, transformada em vaca. O episódio era lembrado numa festa anual com muita cerveja.",
      ],
    },
    {
      slug: "a-deusa-distante", title: "A Deusa Distante",
      hook: "Ofendida, a filha de Rá foge para o deserto como leoa — e só a lábia de Thoth a traz de volta.",
      tags: ["Reconciliação", "Persuasão", "Ciclo Natural"],
      body: [
        "Em outro relato sobre o Olho de Rá, a deusa — chamada de Tefnut ou Hathor, conforme a versão — brigou com o pai e partiu para os desertos da Núbia, ao sul. Lá, vivia como uma leoa selvagem, cuspindo fogo e caçando, enquanto o Egito, sem ela, perdia sua alegria e sua proteção.",
        "Rá, sentindo sua falta, enviou Thoth, disfarçado de babuíno, e em algumas versões também Shu, para convencê-la a voltar. Thoth usou de toda sua eloquência: contou fábulas, elogiou-a, descreveu as delícias do Egito e as festas que a aguardavam, até que a leoa aceitou acompanhá-lo.",
        "No caminho de volta, a deusa banhou-se nas águas do Nilo e se acalmou, transformando-se numa mulher bela e serena — ou numa gata, como Bastet. Seu retorno coincidia, para os egípcios, com a chegada da cheia anual, e era celebrado com música, dança e embriaguez nos templos.",
      ],
    },
    {
      slug: "a-viagem-noturna-de-ra", title: "A Viagem Noturna de Rá",
      hook: "Toda noite, o sol morre e atravessa o mundo dos mortos, enfrentando a serpente do caos.",
      tags: ["Ciclo Solar", "Submundo", "Caos"],
      body: [
        "Durante o dia, Rá navega pelo céu em sua barca. Ao pôr do sol, envelhecido, ele entra no Duat, o mundo inferior, a bordo da barca noturna, para uma travessia de doze horas — cada hora uma região diferente, com portões vigiados, rios de fogo e multidões de mortos que despertam à sua passagem.",
        "O maior perigo é Apófis (Apep), uma serpente gigantesca, encarnação do caos, que tenta toda noite engolir o sol ou encalhar a barca bebendo as águas do rio. Set, de pé na proa, a fere com sua lança, enquanto outros deuses a amarram e retalham. Os sacerdotes ajudavam recitando feitiços e queimando figuras de Apófis.",
        "Na hora mais profunda da noite, o deus solar se une a Osíris e se regenera. Ao amanhecer, renasce no horizonte oriental na forma de Khepri, o escaravelho que empurra o disco do sol. Os eclipses e as tempestades eram vistos como momentos em que Apófis quase vencia — e a ordem do mundo precisava ser defendida de novo.",
      ],
    },
    {
      slug: "a-pesagem-do-coracao", title: "A Pesagem do Coração",
      hook: "Diante de Osíris, o coração do morto é colocado numa balança contra uma única pena.",
      tags: ["Julgamento", "Vida após a Morte", "Justiça"],
      body: [
        "Depois de atravessar os perigos do Duat, o morto chegava à Sala das Duas Verdades, onde Osíris presidia o julgamento ao lado de quarenta e dois juízes. Diante de cada um, o morto recitava a chamada 'confissão negativa': não roubei, não matei, não menti, não sujei a água do rio, não fiz ninguém chorar.",
        "Em seguida, Anúbis colocava o coração do morto — onde estavam gravadas todas as suas ações — num dos pratos de uma balança; no outro, a pena de Ma'at, símbolo da verdade e da ordem. Thoth, com sua paleta de escriba, registrava o resultado. Ao lado da balança aguardava Ammit, monstro com cabeça de crocodilo, corpo de leão e traseiro de hipopótamo.",
        "Se o coração fosse tão leve quanto a pena, o morto era declarado 'justo de voz' e seguia para o Campo de Juncos, uma versão eterna e fértil do Egito. Se pesasse mais, Ammit o devorava, e a pessoa deixava de existir para sempre. Por isso os egípcios colocavam nas múmias um escaravelho com um feitiço pedindo ao coração que não testemunhasse contra o dono.",
      ],
    },
    {
      slug: "o-conto-do-naufrago", title: "O Conto do Náufrago",
      hook: "Único sobrevivente de um naufrágio, um marinheiro desperta numa ilha governada por uma serpente gigante.",
      tags: ["Aventura", "Destino", "Consolo"],
      body: [
        "Esta história do Império Médio, escrita há quase quatro mil anos, é contada por um marinheiro a um superior que voltava desanimado de uma missão. Ele relata que, certa vez, viajava para as minas do faraó num grande navio quando uma tempestade o afundou. Agarrado a um pedaço de madeira, foi o único a sobreviver e chegou a uma ilha cheia de frutas e peixes.",
        "Depois de três dias, ouviu um estrondo: diante dele surgiu uma serpente de trinta côvados, com escamas de ouro e sobrancelhas de lápis-lazúli. Ela o levou na boca até sua morada, sem feri-lo, e contou que também conhecera a dor: uma estrela caíra sobre a ilha e matara toda a sua família de setenta e cinco serpentes.",
        "A serpente consolou o marinheiro e profetizou que um navio viria buscá-lo em quatro meses — o que aconteceu. Ao partir, ele recebeu presentes de mirra, incenso e marfim, e a ilha afundou no mar para nunca mais ser vista. O marinheiro quer animar o ouvinte com a lição: quem mantém a coragem na desgraça volta a ver sua casa. Mas o superior não se convence, e a história termina com sua resposta amarga: quem dá água, de madrugada, a uma ave que vai ser morta pela manhã?",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Duat", myth: "egyptian", def: "O mundo inferior egípcio, atravessado pelo sol a cada noite e pelos mortos a caminho do julgamento de Osíris." },
  { term: "Ka", myth: "egyptian", def: "A força vital de cada pessoa, que nasce com ela e continua a existir após a morte, alimentada pelas oferendas." },
  { term: "Ba", myth: "egyptian", def: "Aspecto da personalidade do morto, representado como um pássaro com cabeça humana, que pode deixar o túmulo durante o dia." },
  { term: "Enéade", myth: "egyptian", def: "Grupo dos nove deuses de Heliópolis: Atum, Shu, Tefnut, Geb, Nut, Osíris, Ísis, Set e Néftis." },
  { term: "Benben", myth: "egyptian", def: "A colina primordial que emergiu das águas de Nun no momento da criação, evocada pela ponta das pirâmides e dos obeliscos." },
  { term: "Nun", myth: "egyptian", def: "O oceano primordial escuro e infinito que existia antes da criação e que continua a cercar o mundo ordenado." },
  { term: "Wedjat (Olho de Hórus)", myth: "egyptian", def: "O olho de Hórus restaurado após a luta contra Set, usado como amuleto de proteção, cura e integridade." },
  { term: "Ammit", myth: "egyptian", def: "A 'devoradora dos mortos', criatura com cabeça de crocodilo que engolia os corações reprovados no julgamento." },
  { term: "Campo de Juncos (Aaru)", myth: "egyptian", def: "O paraíso egípcio, uma versão eterna e fértil das margens do Nilo reservada aos mortos considerados justos." },
);
