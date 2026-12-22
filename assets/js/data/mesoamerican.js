/* Mesoamericana — textos originais escritos a partir de pesquisa factual.
   Cada história indica se a tradição é asteca (mexica) ou maia. */
window.MYTHOS_DATA.mythologies.mesoamerican = {
  code: "MA", name: "Mesoamericana", region: "Povos Maia e Asteca", era: "c. 2000 a.C. – 1521 d.C.",
  color: "var(--c-mesoam)", lat: 19.4, lon: -99.1,
  complete: true,
  tagline: "Sóis que nascem e morrem para sustentar o mundo",
  supreme: { name: "Quetzalcóatl / Kukulkán", note: "a serpente emplumada, associada à criação, ao vento e ao saber, cultuada por astecas e maias" },
  creationTheme: "Astecas: o mundo atual é o 'Quinto Sol', erguido após a destruição de quatro eras. Maias: os deuses criam a terra pela palavra e só acertam os humanos na quarta tentativa, com massa de milho.",
  afterlife: "O destino da alma depende do tipo de morte, não da conduta em vida: guerreiros acompanham o sol, afogados vão ao paraíso de Tlaloc, e a maioria enfrenta a longa jornada a Mictlán (astecas) ou Xibalbá (maias).",
  summary: "A Mesoamérica — do centro do México à Guatemala e Honduras — abrigou civilizações como os olmecas, os maias, os toltecas e os astecas (mexicas), que compartilhavam calendários, o jogo de bola e muitos deuses com nomes diferentes. Seus mitos falam de um universo instável, destruído e refeito várias vezes, em que os deuses se sacrificaram para pôr o sol em movimento e os humanos retribuem com oferendas. Os mitos astecas chegaram até nós por códices e cronistas do século XVI; os maias, sobretudo pelo Popol Vuh, o livro sagrado dos k'iche' da Guatemala. Os povos maias e nahuas continuam vivos, e muitas dessas tradições também.",
  deities: [
    { name: "Quetzalcóatl / Kukulkán", role: "a serpente emplumada, deus do vento e do saber" },
    { name: "Tezcatlipoca", role: "o espelho fumegante, senhor do destino e da noite" },
    { name: "Huitzilopochtli", role: "deus asteca da guerra e do sol" },
  ],
  genealogy: [
    { parents: "Ometecuhtli & Omecihuatl (Ometeotl, asteca)", children: ["Xipe Totec", "Tezcatlipoca", "Quetzalcóatl", "Huitzilopochtli"] },
    { parents: "Coatlicue (asteca)", children: ["Huitzilopochtli", "Coyolxauhqui", "Os Centzon Huitznahua"] },
    { parents: "Xpiyacoc & Xmucane (maia k'iche')", children: ["Hun Hunahpú", "Vucub Hunahpú"] },
    { parents: "Hun Hunahpú & Xquic", children: ["Hunahpú", "Xbalanqué"] },
    { parents: "Hun Hunahpú & Xbaquiyaló", children: ["Hun Batz", "Hun Chouen"] },
    { parents: "Vucub Caquix & Chimalmat (maia k'iche')", children: ["Zipacná", "Cabracán"] },
  ],
  stories: [
    {
      slug: "os-cinco-sois", title: "Os Cinco Sóis",
      hook: "Quatro mundos foram criados e destruídos antes do nosso — e este também tem data para acabar.",
      tags: ["Asteca", "Criação", "Ciclos Cósmicos"],
      body: [
        "Para os astecas, o universo já passou por quatro eras, cada uma governada por um sol diferente e encerrada por uma catástrofe. No primeiro sol, regido por Tezcatlipoca, viviam gigantes, que foram devorados por jaguares. No segundo, de Quetzalcóatl, um furacão varreu tudo, e os sobreviventes viraram macacos.",
        "No terceiro sol, de Tlaloc, deus da chuva, o mundo terminou numa chuva de fogo, e as pessoas se tornaram aves. No quarto, de Chalchiuhtlicue, deusa das águas, um dilúvio cobriu a terra, e os humanos se transformaram em peixes. A cada fim, os deuses disputavam entre si quem governaria a próxima era.",
        "A era atual é o Quinto Sol, Nahui Ollin, 'Quatro Movimento', e, segundo a profecia, terminará em terremotos. A famosa Pedra do Sol, monólito asteca hoje no Museu Nacional de Antropologia do México, mostra no centro o rosto do sol atual cercado pelos símbolos das quatro eras anteriores.",
      ],
    },
    {
      slug: "nanahuatzin-e-tecciztecatl", title: "Nanahuatzin e Tecciztécatl",
      hook: "Para criar um novo sol, um deus precisa saltar numa fogueira. O mais humilde vai primeiro.",
      tags: ["Asteca", "Sacrifício", "Sol e Lua"],
      body: [
        "Depois da destruição do quarto sol, o mundo estava escuro. Os deuses se reuniram em Teotihuacan e decidiram que um deles deveria se lançar numa grande fogueira para se transformar no novo sol. Tecciztécatl, rico e orgulhoso, ofereceu-se de imediato; os deuses escolheram também Nanahuatzin, pobre e coberto de feridas.",
        "Durante quatro dias, os dois fizeram penitência. Tecciztécatl ofereceu penas preciosas, bolas de ouro e espinhos de pedras preciosas e coral; Nanahuatzin, apenas juncos, espinhos de agave sujos do próprio sangue e cascas de feridas. Na hora do sacrifício, Tecciztécatl tentou saltar quatro vezes e recuou diante do calor. Nanahuatzin, sem hesitar, lançou-se nas chamas.",
        "Envergonhado, Tecciztécatl saltou em seguida. Os dois surgiram no céu igualmente brilhantes, até que um deus atirou um coelho no rosto de Tecciztécatl, apagando seu brilho: ele virou a lua, e o coelho ainda pode ser visto nela. Mas o sol não se movia — e os deuses perceberam que também teriam de se sacrificar para pô-lo em movimento.",
      ],
    },
    {
      slug: "quetzalcoatl-desce-a-mictlan", title: "Quetzalcóatl Desce a Mictlán",
      hook: "Para criar a nova humanidade, a serpente emplumada vai roubar os ossos dos mortos no submundo.",
      tags: ["Asteca", "Criação da Humanidade", "Submundo"],
      body: [
        "No Quinto Sol, os deuses precisavam de novos seres humanos. Quetzalcóatl desceu a Mictlán, o mundo dos mortos, para buscar os ossos preciosos das gerações anteriores. Mictlantecuhtli, o senhor do submundo, concordou em entregá-los se Quetzalcóatl desse quatro voltas ao redor de seu reino tocando uma concha — mas a concha não tinha furos.",
        "Quetzalcóatl chamou vermes para perfurá-la e abelhas para entrar nela e fazê-la soar. Mictlantecuhtli deixou-o levar os ossos, mas logo mudou de ideia e mandou cavar um buraco no caminho. Assustado por codornizes, Quetzalcóatl tropeçou, caiu e os ossos se partiram e foram bicados pelas aves.",
        "Ele recolheu os fragmentos e os levou a Tamoanchan, onde a deusa Cihuacóatl os moeu. Quetzalcóatl derramou sobre o pó o sangue de seu próprio corpo, e os outros deuses fizeram o mesmo. Assim nasceram os humanos. Numa versão registrada pelo frade Mendieta, os ossos se quebraram em pedaços desiguais, e por isso as pessoas têm alturas diferentes. Desde então, elas têm uma dívida de sangue com os deuses.",
      ],
    },
    {
      slug: "quetzalcoatl-e-o-milho", title: "Quetzalcóatl e o Milho",
      hook: "Os novos humanos precisam comer — e o único lugar com milho está dentro de uma montanha.",
      tags: ["Asteca", "Alimento", "Astúcia"],
      body: [
        "Recém-criados, os seres humanos precisavam de alimento. Quetzalcóatl viu uma formiga vermelha carregando um grão de milho e perguntou-lhe de onde vinha. Depois de muita insistência, ela revelou: do Tonacatépetl, a 'Montanha do Sustento', onde todos os grãos estavam guardados.",
        "Quetzalcóatl transformou-se numa formiga negra e seguiu a formiga vermelha pelos túneis estreitos até o interior da montanha. Lá, pegou alguns grãos de milho, levou-os a Tamoanchan, e os deuses os mastigaram e os colocaram na boca dos humanos, que se fortaleceram.",
        "Para obter o resto do alimento, Quetzalcóatl amarrou a montanha com cordas e tentou carregá-la, sem sucesso. Os adivinhos Oxomoco e Cipactónal tiraram a sorte e disseram que só Nanahuatzin conseguiria abri-la. Ele a golpeou até soltar os grãos, mas os deuses da chuva, os tlaloques, arrebataram tudo: o milho branco, preto, amarelo e vermelho, o feijão e as outras sementes. Desde então, os tlaloques podem dar ou negar as colheitas.",
      ],
    },
    {
      slug: "tlaltecuhtli-e-a-criacao-da-terra", title: "Tlaltecuhtli e a Criação da Terra",
      hook: "Dois deuses rivais se unem para despedaçar um monstro — e do corpo dele fazem o mundo.",
      tags: ["Asteca", "Criação", "Sacrifício"],
      body: [
        "Antes de existir a terra firme, havia apenas água, sobre a qual nadava Tlaltecuhtli, um monstro gigantesco com olhos e bocas em todas as articulações, que mordiam como feras. Quetzalcóatl e Tezcatlipoca, rivais eternos, decidiram se unir para dar forma ao mundo.",
        "Os dois se transformaram em grandes serpentes, agarraram o monstro pelas mãos e pelos pés e o apertaram até parti-lo ao meio. Uma metade foi erguida para formar o céu; a outra virou a terra. Em algumas versões, Tezcatlipoca perdeu o pé nessa luta, ao usá-lo como isca.",
        "Os outros deuses, com pena de Tlaltecuhtli, determinaram que de seu corpo saísse tudo o que os humanos precisam: de seus cabelos, árvores e flores; da pele, ervas; dos olhos, fontes e poços; da boca, rios e cavernas; do nariz, vales e montanhas. Mas a terra às vezes chorava à noite, querendo comer corações humanos, e só dava frutos quando era regada com sangue.",
      ],
    },
    {
      slug: "o-nascimento-de-huitzilopochtli", title: "O Nascimento de Huitzilopochtli",
      hook: "Quatrocentos irmãos decidem matar a mãe grávida — mas o bebê nasce já armado para a guerra.",
      tags: ["Asteca", "Guerra", "Sol"],
      body: [
        "Coatlicue, 'a da saia de serpentes', varria o templo no monte Coatepec quando uma bola de penas caiu do céu. Ela a guardou junto ao ventre e engravidou. Sua filha Coyolxauhqui e seus quatrocentos filhos, os Centzon Huitznahua, sentiram-se desonrados e decidiram matá-la.",
        "Quando os irmãos subiam a montanha, armados para a guerra, Huitzilopochtli nasceu do ventre de Coatlicue já adulto, vestido de guerreiro e empunhando a Xiuhcóatl, a serpente de fogo. Com ela, decapitou Coyolxauhqui e atirou seu corpo montanha abaixo, onde ele se despedaçou. Depois, perseguiu e destruiu os quatrocentos irmãos.",
        "O mito era lido como o sol (Huitzilopochtli) vencendo a lua (Coyolxauhqui) e as estrelas (os quatrocentos) a cada amanhecer. Em 1978, operários da Cidade do México encontraram um enorme disco de pedra com o corpo desmembrado de Coyolxauhqui, ao pé do Templo Mayor — que representava justamente o monte Coatepec.",
      ],
    },
    {
      slug: "a-fundacao-de-tenochtitlan", title: "A Fundação de Tenochtitlan",
      hook: "Um povo errante procura por gerações um sinal: uma águia pousada num cacto, no meio de um lago.",
      tags: ["Asteca", "Profecia", "Origem"],
      body: [
        "Os mexicas contavam que vieram de Aztlán, uma terra ao norte cercada de água, de onde partiram guiados por Huitzilopochtli. O deus lhes prometera uma terra onde se tornariam grandes, e deu-lhes um sinal para reconhecê-la: uma águia pousada sobre um nopal, um cacto, em meio a um lago.",
        "A peregrinação durou gerações. Os mexicas eram tratados como intrusos pelos povos que já viviam no Vale do México, e foram expulsos de vários lugares. Segundo a tradição, a águia surgiu numa pequena ilha pantanosa do lago Texcoco — em muitas versões, devorando uma serpente.",
        "Ali, por volta de 1325, fundaram Tenochtitlan. Sobre o pântano, construíram chinampas, canteiros de cultivo erguidos com lama e plantas dentro da água rasa, e a cidade cresceu até se tornar uma das maiores do mundo, com talvez mais de 200 mil habitantes quando os espanhóis chegaram. A águia sobre o cacto está hoje no centro da bandeira do México.",
      ],
    },
    {
      slug: "a-queda-de-quetzalcoatl", title: "A Queda de Quetzalcóatl",
      hook: "O sábio rei de Tula é enganado por um espelho e uma bebida — e parte de sua cidade rumo ao oriente.",
      tags: ["Asteca", "Tolteca", "Exílio"],
      body: [
        "Em Tollan (Tula), a lendária capital dos toltecas, reinava o sacerdote-rei Quetzalcóatl, que ensinara ao povo a escrita, o calendário, as artes e a agricultura, e se opunha aos sacrifícios humanos, oferecendo apenas serpentes, pássaros e borboletas. Tezcatlipoca, seu rival, decidiu derrubá-lo.",
        "Tezcatlipoca mostrou a Quetzalcóatl um espelho, no qual o rei viu o próprio rosto inchado e deformado e ficou aterrorizado. Depois, os aliados de Tezcatlipoca lhe levaram pulque, a bebida fermentada do agave. Quetzalcóatl recusou, provou uma gota e acabou por beber até se embriagar e, esquecendo seus votos, passou a noite com sua irmã, Quetzalpétlatl.",
        "Envergonhado ao acordar, Quetzalcóatl abandonou Tula e partiu para o leste. Em uma versão, chegou à beira do mar, ateou fogo a si mesmo e seu coração tornou-se a estrela da manhã; em outra, partiu numa jangada de serpentes. No século XVI dizia-se que ele voltaria, e fontes espanholas ligaram essa espera à chegada de Cortés, mas muitos historiadores hoje consideram essa associação uma criação do período colonial.",
      ],
    },
    {
      slug: "a-viagem-a-mictlan", title: "A Viagem a Mictlán",
      hook: "Quatro anos de caminhada, nove regiões perigosas e um cão fiel para atravessar o último rio.",
      tags: ["Asteca", "Submundo", "Vida após a Morte"],
      body: [
        "Para os astecas, o destino depois da morte não dependia das ações em vida, mas da forma como se morria. Guerreiros mortos em combate ou no sacrifício e mulheres mortas no parto acompanhavam o sol em sua jornada diária. Os afogados e os atingidos por raios iam para Tlalocan, o paraíso verdejante de Tlaloc.",
        "Todos os outros — a maioria — partiam numa jornada de quatro anos até Mictlán, o reino mais profundo, governado por Mictlantecuhtli e Mictecacihuatl. No caminho, a alma atravessava nove regiões: montanhas que se chocavam, um deserto de ventos cortantes como lâminas de obsidiana, rios, serpentes e um lugar onde uma fera devorava corações.",
        "Para atravessar o último rio, o morto precisava da ajuda de um cão, por isso às vezes um cachorro era enterrado junto com o dono. Ao fim, chegava diante dos senhores de Mictlán e lhes entregava oferendas. Muitas dessas ideias se misturaram ao catolicismo e ecoam no Dia dos Mortos mexicano.",
      ],
    },
    {
      slug: "a-criacao-no-popol-vuh", title: "A Criação no Popol Vuh",
      hook: "No silêncio do céu e do mar, os deuses dizem 'Terra!' — e as montanhas surgem.",
      tags: ["Maia", "Criação", "Palavra"],
      body: [
        "O Popol Vuh, o 'Livro do Conselho' dos maias k'iche' da Guatemala, foi escrito em k'iche' com letras latinas no século XVI, para preservar a tradição antiga. Ele começa descrevendo um tempo em que nada existia: apenas o céu vazio e o mar em repouso, sem pessoas, animais, árvores ou pedras.",
        "Nas águas, cobertos de penas verdes e azuis, estavam os criadores Tepeu e Gucumatz (a serpente emplumada); no céu, o Coração do Céu, também chamado Huracán. Eles conversaram, pensaram e se puseram de acordo, e então decidiram que haveria luz e vida.",
        "Disseram 'Terra!', e a terra surgiu de imediato, como uma névoa que se forma. As montanhas emergiram das águas, os vales se abriram e os ciprestes e pinheiros se espalharam. Depois criaram os animais — veados, pássaros, pumas, jaguares e serpentes —, mas, quando pediram que os louvassem, os animais só sabiam guinchar e rugir. Era preciso criar outros seres.",
      ],
    },
    {
      slug: "os-homens-de-barro-de-madeira-e-de-milho", title: "Os Homens de Barro, de Madeira e de Milho",
      hook: "Os deuses tentam criar a humanidade duas vezes e falham — até descobrirem o material certo.",
      tags: ["Maia", "Criação da Humanidade", "Dilúvio"],
      body: [
        "Na primeira tentativa, segundo o Popol Vuh, os deuses fizeram um ser de barro. Mas ele se desfazia, não conseguia virar a cabeça, falava sem sentido e se dissolvia na água. Os criadores o desmancharam.",
        "Na segunda, fizeram pessoas de madeira. Elas andavam, falavam e se multiplicavam, mas não tinham alma nem memória de seus criadores, e não os honravam. Os deuses enviaram um dilúvio e uma chuva de resina, e até os utensílios domésticos e os animais se voltaram contra elas. Os poucos sobreviventes fugiram para as árvores e se tornaram os macacos.",
        "Por fim, com a ajuda de animais que mostraram onde crescia o milho amarelo e branco, a avó Xmucane moeu as espigas e, da massa, os deuses moldaram os primeiros quatro homens verdadeiros. Eles eram tão sábios que enxergavam tudo, até os confins do mundo; os deuses, preocupados, embaçaram sua visão. Para os maias, os seres humanos são, literalmente, gente de milho.",
      ],
    },
    {
      slug: "os-gemeos-e-vucub-caquix", title: "Os Gêmeos e Vucub Caquix",
      hook: "Uma arara gigante finge ser o sol — até que dois jovens a derrubam com uma zarabatana.",
      tags: ["Maia", "Heroísmo", "Orgulho"],
      body: [
        "Antes do surgimento do verdadeiro sol, um ser orgulhoso chamado Vucub Caquix, 'Sete Arara', proclamava ser o sol e a lua do mundo. Seus dentes e olhos eram de pedras preciosas e brilhavam, e ele se vangloriava de ser grandioso. Os gêmeos Hunahpú e Xbalanqué decidiram acabar com sua arrogância.",
        "Esperaram por ele junto à árvore de nance onde ele vinha comer frutas e o atingiram na mandíbula com um tiro de zarabatana. Ferido e com dor de dente terrível, Vucub Caquix procurou dois curandeiros — na verdade, dois anciãos que os gêmeos tinham convencido a ajudá-los.",
        "Os falsos curandeiros disseram que era preciso arrancar os dentes doentes e os trocaram por grãos de milho branco. Também retiraram o brilho de seus olhos. Sem o que o fazia reluzir, Vucub Caquix perdeu a majestade e morreu. Os gêmeos venceram também seus filhos: Zipacná, que erguia montanhas, e Cabracán, que as derrubava com terremotos.",
      ],
    },
    {
      slug: "hun-hunahpu-e-a-arvore-de-cabacas", title: "Hun Hunahpú e a Árvore de Cabaças",
      hook: "Os senhores do submundo decapitam um jogador de bola — e sua cabeça, pendurada numa árvore, engravida uma princesa.",
      tags: ["Maia", "Submundo", "Nascimento"],
      body: [
        "Os irmãos Hun Hunahpú e Vucub Hunahpú jogavam bola com tanto barulho que incomodaram os senhores de Xibalbá, o mundo subterrâneo. Os senhores os convocaram e os submeteram a provas e armadilhas. Derrotados, os irmãos foram sacrificados, e a cabeça de Hun Hunahpú foi pendurada numa árvore que, até então, nunca dera frutos.",
        "No mesmo instante, a árvore se cobriu de cabaças, e a cabeça se confundiu com elas. Os senhores de Xibalbá proibiram que alguém se aproximasse. Mas Xquic, filha de um deles, foi até a árvore, curiosa. A cabeça falou com ela e cuspiu na palma de sua mão — e Xquic ficou grávida.",
        "Descoberta pelo pai, ela foi condenada à morte, mas convenceu os mensageiros encarregados de executá-la a levar ao conselho uma seiva vermelha de árvore no lugar de seu coração. Fugiu para a superfície e foi morar com Xmucane, a mãe de Hun Hunahpú, onde deu à luz os gêmeos Hunahpú e Xbalanqué.",
      ],
    },
    {
      slug: "os-gemeos-herois-em-xibalba", title: "Os Gêmeos Heróis em Xibalbá",
      hook: "Desafiados pelos senhores da morte, dois irmãos vencem cada armadilha — e acabam no céu como o sol e a lua.",
      tags: ["Maia", "Submundo", "Astúcia"],
      body: [
        "Assim como o pai, Hunahpú e Xbalanqué se tornaram grandes jogadores de bola, e os senhores de Xibalbá os convocaram. Mas os gêmeos foram mais espertos: enviaram um mosquito à frente para picar os senhores e descobrir seus nomes, e sobreviveram às casas de provas — a da escuridão, a das lâminas, a do frio, a dos jaguares e a do fogo.",
        "Na Casa dos Morcegos, um morcego decapitou Hunahpú, e os senhores usaram sua cabeça como bola no jogo seguinte. Xbalanqué esculpiu uma cabeça falsa a partir de uma abóbora, trocou-as no meio da partida e restaurou o irmão. Sabendo que os senhores queriam matá-los, os gêmeos se deixaram queimar num forno e tiveram os ossos moídos e jogados no rio — de onde renasceram.",
        "Disfarçados de mágicos andarilhos, fizeram prodígios diante dos senhores de Xibalbá: sacrificavam um ao outro e se ressuscitavam. Fascinados, os dois senhores supremos pediram para ser sacrificados também — e os gêmeos os mataram de verdade, sem trazê-los de volta. Xibalbá perdeu seu poder, e os irmãos subiram ao céu, tornando-se o sol e a lua.",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Mictlán", myth: "mesoamerican", def: "O mundo dos mortos asteca, com nove regiões, governado por Mictlantecuhtli e Mictecacihuatl." },
  { term: "Xibalbá", myth: "mesoamerican", def: "O 'lugar do medo', o mundo subterrâneo dos maias k'iche', governado pelos senhores da morte." },
  { term: "Popol Vuh", myth: "mesoamerican", def: "O 'Livro do Conselho', narrativa sagrada dos maias k'iche' sobre a criação e os Gêmeos Heróis." },
  { term: "Tlalocan", myth: "mesoamerican", def: "Paraíso verdejante de Tlaloc, destino dos que morriam afogados, atingidos por raios ou por doenças ligadas à água." },
  { term: "Jogo de bola", myth: "mesoamerican", def: "Jogo ritual praticado com uma pesada bola de borracha numa quadra em forma de I, de profundo significado religioso." },
  { term: "Nahual", myth: "mesoamerican", def: "Animal companheiro ou forma animal em que certos deuses e feiticeiros podiam se transformar." },
  { term: "Tonalpohualli (Tzolk'in)", myth: "mesoamerican", def: "O calendário ritual de 260 dias, usado por astecas (tonalpohualli) e maias (tzolk'in) para adivinhação." },
  { term: "Pulque", myth: "mesoamerican", def: "Bebida fermentada da seiva do agave, de uso ritual, ligada à queda de Quetzalcóatl em Tula." },
  { term: "Quinto Sol", myth: "mesoamerican", def: "A era atual do mundo segundo os astecas, iniciada pelo sacrifício de Nanahuatzin e destinada a acabar em terremotos." },
);
