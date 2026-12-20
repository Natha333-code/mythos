/* Africana (Yorubá) — textos originais escritos a partir de pesquisa factual.
   Tradição viva: as narrativas (itãs) variam entre a Nigéria, o Benin, o Brasil e Cuba. */
window.MYTHOS_DATA.mythologies.african = {
  code: "AF", name: "Africana (Yorubá)", region: "África Ocidental", era: "Tradição oral, praticada até hoje",
  color: "var(--c-africa)", lat: 9.0, lon: 8.0,
  complete: true,
  tagline: "Orixás que guiam o destino entre o céu e a terra",
  supreme: { name: "Olodumare (Olorum)", note: "ser supremo, origem distante de toda a criação, que age no mundo por meio dos orixás" },
  creationTheme: "Por ordem de Olodumare, os orixás descem do céu por uma corrente e espalham terra sobre as águas primordiais; o primeiro chão firme é Ilé-Ifé.",
  afterlife: "O espírito retorna ao Orun, o mundo espiritual, e se junta aos ancestrais; pode renascer na mesma família.",
  summary: "Para o povo yorubá, da atual Nigéria e do Benin, o universo se divide entre o Aiyê, o mundo visível, e o Orun, o mundo espiritual. Entre os dois circulam os orixás — divindades ligadas a forças da natureza e da experiência humana, como o trovão, os rios, o ferro e a cura. Suas histórias, os itãs, são transmitidas oralmente e pelo sistema de adivinhação de Ifá. Trazidas pelos africanos escravizados, essas tradições sobreviveram e floresceram no Candomblé brasileiro, na Santería cubana e em outras religiões das Américas, onde continuam vivas e praticadas por milhões de pessoas. Os itãs variam de um lugar para outro; aqui seguimos algumas das versões mais difundidas.",
  deities: [
    { name: "Olodumare", role: "ser supremo, origem de tudo o que existe" },
    { name: "Xangô", role: "orixá do trovão, do fogo e da justiça" },
    { name: "Oxum", role: "orixá dos rios, da beleza e do amor" },
  ],
  genealogy: [
    { parents: "Olodumare", children: ["Obatalá (Oxalá)", "Odudua", "Orunmilá", "Exu"] },
    { parents: "Olokun (em algumas tradições)", children: ["Iemanjá"] },
    { parents: "Iemanjá (mãe dos orixás, em muitas tradições)", children: ["Ogum", "Oxóssi", "Xangô"] },
    { parents: "Nanã", children: ["Obaluaê (Omolu)", "Oxumarê"] },
    { parents: "Odudua", children: ["Oraniã, fundador de Oyó"] },
    { parents: "Oraniã", children: ["Xangô, terceiro alafim de Oyó"] },
    { parents: "Xangô — esposas", children: ["Oiá (Iansã)", "Oxum", "Obá"] },
    { parents: "Oxum & Oxóssi (tradição afro-brasileira)", children: ["Logunedé"] },
  ],
  stories: [
    {
      slug: "a-criacao-da-terra-em-ife", title: "A Criação da Terra em Ifé",
      hook: "Uma corrente desce do céu, uma concha derrama areia e uma galinha espalha o primeiro chão do mundo.",
      tags: ["Criação", "Origem"],
      body: [
        "No princípio, abaixo do Orun, o céu, havia apenas água e pântano. Olodumare confiou a Obatalá a tarefa de criar a terra firme e lhe entregou uma concha de caracol cheia de terra, uma galinha de cinco dedos e, em algumas versões, uma semente de palmeira.",
        "No caminho, porém, Obatalá parou numa festa, bebeu vinho de palma e adormeceu. Odudua, que o acompanhava, pegou os objetos e desceu do céu por uma corrente de ouro. Derramou a terra da concha sobre as águas e soltou a galinha, que ciscou e espalhou o chão em todas as direções.",
        "Olodumare enviou um camaleão para verificar se o solo estava firme, e ele caminhou com cuidado até confirmar que sim. O lugar onde a terra foi criada chama-se Ilé-Ifé — 'a terra que se espalhou' —, considerada até hoje a cidade sagrada do povo yorubá. Odudua tornou-se seu primeiro rei, e os reis de Ifé, os Ooni, descendem dele.",
      ],
    },
    {
      slug: "obatala-molda-os-seres-humanos", title: "Obatalá Molda os Seres Humanos",
      hook: "O orixá da criação modela corpos de barro — e uma noite de vinho muda para sempre sua missão.",
      tags: ["Criação da Humanidade", "Compaixão", "Tabu"],
      body: [
        "Ao acordar e descobrir que Odudua havia criado a terra, Obatalá recebeu de Olodumare outra tarefa: moldar os corpos dos seres humanos. Com o barro da terra, ele os modelava com cuidado, e Olodumare soprava neles o emi, o sopro da vida.",
        "Certa vez, cansado e com sede, Obatalá voltou a beber vinho de palma enquanto trabalhava. Embriagado, suas mãos perderam a firmeza, e as figuras que moldou naquela noite saíram diferentes: algumas sem visão, outras com o corpo curvado, outras com membros desiguais.",
        "Quando passou o efeito do vinho e viu o que tinha feito, Obatalá sentiu profundo remorso. Jurou nunca mais beber e tornou-se o protetor especial das pessoas com deficiência. Por isso, até hoje, seus seguidores evitam o vinho de palma, vestem branco e o reverenciam como o orixá da pureza, da paciência e da compaixão.",
      ],
    },
    {
      slug: "ori-a-escolha-da-cabeca", title: "Orí: a Escolha da Cabeça",
      hook: "Três amigos escolhem suas cabeças antes de nascer — e só um deles consulta o oráculo.",
      tags: ["Destino", "Sabedoria", "Ifá"],
      body: [
        "Para os yorubás, antes de nascer cada pessoa escolhe no Orun o seu orí, a cabeça interior que carrega seu destino. Um itã de Ifá conta a história de três amigos que foram juntos à casa de Ajalá, o oleiro que modela as cabeças, para escolher as suas.",
        "Dois deles foram direto e escolheram as cabeças mais bonitas por fora — mas Ajalá era descuidado, e muitas delas estavam rachadas ou mal cozidas por dentro. O terceiro, Afuape, primeiro consultou Orunmilá, o orixá da sabedoria, e fez as oferendas que ele indicou. Assim, foi guiado a escolher um orí bom e firme.",
        "Na terra, os dois primeiros lutaram a vida toda sem prosperar, enquanto Afuape teve uma vida plena. Por isso se diz que nenhum orixá pode ajudar alguém sem a concordância de seu próprio orí, e que o orí é o primeiro a ser cultuado. A história também explica a importância de Orunmilá, a única testemunha da escolha do destino de cada um.",
      ],
    },
    {
      slug: "exu-e-o-chapeu-de-duas-cores", title: "Exu e o Chapéu de Duas Cores",
      hook: "Dois amigos inseparáveis brigam por causa da cor de um chapéu — e aprendem uma lição sobre pontos de vista.",
      tags: ["Trapaceiro", "Amizade", "Perspectiva"],
      body: [
        "Exu é o orixá da comunicação, dos caminhos e das encruzilhadas, o mensageiro que leva as oferendas aos outros orixás e a Olodumare. Por isso, em muitos rituais ele é saudado e alimentado primeiro: sem ele, nenhuma mensagem chega ao destino. Exu também gosta de testar as pessoas, revelando o que elas preferem não ver.",
        "Havia dois amigos que cultivavam terras vizinhas, separadas por uma estrada, e que se gabavam de que nada jamais os separaria — sem ter feito nenhuma oferenda a Exu. Certo dia, Exu passou pela estrada usando um chapéu vermelho de um lado e branco do outro (em algumas versões, preto e branco), cumprimentando os dois.",
        "À noite, um amigo comentou sobre o homem de chapéu vermelho; o outro jurou que o chapéu era branco. A discussão virou briga, e a briga foi parar diante do rei. Exu então apareceu, mostrou o chapéu e riu: os dois tinham razão, cada um do seu lado da estrada. O itã ensina que a verdade depende de onde se olha — e que é preciso respeitar o guardião dos caminhos.",
      ],
    },
    {
      slug: "ogum-abre-o-caminho", title: "Ogum Abre o Caminho",
      hook: "Quando os orixás não conseguem atravessar a mata fechada, o senhor do ferro abre a passagem com seu facão.",
      tags: ["Civilização", "Ferro", "Guerra"],
      body: [
        "Quando os orixás desceram do Orun para viver no Aiyê, encontraram o caminho bloqueado por uma floresta tão densa que nenhum deles conseguia passar. Só Ogum possuía o segredo do ferro: com seu facão, abriu a trilha à frente de todos, e por isso é chamado de 'o que abre os caminhos'.",
        "Em gratidão, os orixás quiseram fazê-lo rei, mas Ogum preferiu a liberdade da mata e da caça. Ele ensinou aos homens a forjar ferramentas — enxadas, facas, armas — e é o patrono dos ferreiros, dos caçadores, dos soldados e, hoje, de todos que trabalham com metal e máquinas, incluindo motoristas.",
        "Um itã conhecido conta que Ogum, voltando de uma guerra à cidade de Irê, onde reinava seu filho, foi recebido em total silêncio e ninguém lhe ofereceu vinho de palma. Furioso, matou várias pessoas — até descobrir que era um dia de jejum e silêncio ritual. Tomado de remorso, cravou a espada no chão e afundou na terra, tornando-se orixá.",
      ],
    },
    {
      slug: "xango-rei-de-oyo", title: "Xangô, Rei de Oyó",
      hook: "Um rei que cuspia fogo, um raio que destrói o próprio palácio, e um grito: 'O rei não se enforcou!'",
      tags: ["Realeza", "Trovão", "Justiça"],
      body: [
        "Xangô foi, segundo a tradição, o terceiro alafim (rei) de Oyó, o poderoso império yorubá. Valente e temperamental, tinha o poder de lançar fogo pela boca e de atrair os raios. Por trás de seu machado de dupla lâmina, o oxé, estava a ideia de que a justiça golpeia para os dois lados.",
        "Em uma das versões mais contadas, Xangô testava um preparado mágico para chamar os raios quando perdeu o controle: um raio caiu sobre seu próprio palácio, destruindo-o e matando membros de sua família. Arrasado — ou, em outras versões, desafiado por seus generais —, ele abandonou Oyó e partiu para a floresta.",
        "Corria a notícia de que o rei havia se enforcado, mas seus seguidores proclamaram: 'Obá kò so!' — 'O rei não se enforcou!'. Xangô não morrera: havia subido ao céu e se tornado orixá, e a prova era que os raios continuavam a cair sobre quem o ofendia. Ele é cultuado como o senhor do trovão e da justiça.",
      ],
    },
    {
      slug: "oia-e-a-pele-de-bufalo", title: "Oiá e a Pele de Búfalo",
      hook: "Um caçador esconde a pele mágica de uma mulher-búfalo — e o segredo revelado faz dela a mãe de nove filhos.",
      tags: ["Transformação", "Segredo", "Maternidade"],
      body: [
        "Oiá, a senhora dos ventos e das tempestades, também chamada de Iansã, podia assumir a forma de um búfalo. Um caçador — Ogum, em algumas versões — a viu tirar a pele de búfalo junto a um rio e se transformar numa bela mulher. Escondeu a pele, e quando Oiá não a encontrou, aceitou se casar com ele, desde que ele nunca revelasse seu segredo.",
        "O caçador já tinha outras esposas, que, enciumadas, o embriagaram até que ele contasse onde a pele estava escondida. Elas então zombaram de Oiá, cantando que ela era um animal disfarçado. Furiosa, Oiá encontrou a pele, retomou sua forma de búfalo e investiu contra quem a humilhara.",
        "Antes de partir para sempre, deixou aos filhos seus chifres, dizendo que, se precisassem dela, bastaria bater um no outro e ela viria. Oiá teve nove filhos, e por isso é chamada Iyá Mesan — 'mãe de nove' —, origem do nome Iansã. Ela também é a orixá que guia os espíritos dos mortos e domina os raios ao lado de Xangô.",
      ],
    },
    {
      slug: "oxum-e-o-conselho-dos-orixas", title: "Oxum e o Conselho dos Orixás",
      hook: "Os orixás masculinos decidem organizar o mundo sem ela — e nada mais dá certo.",
      tags: ["Poder Feminino", "Fertilidade", "Equilíbrio"],
      body: [
        "Quando os orixás chegaram à terra, os orixás masculinos se reuniram para organizar o mundo e excluíram das decisões a única mulher entre eles, Oxum, a senhora das águas doces, da fertilidade e da beleza.",
        "Oxum não protestou: simplesmente se retirou. A partir daí, nada do que os orixás planejavam funcionava. As chuvas pararam, os rios secaram, as mulheres não engravidavam e as plantações não davam frutos. Sem saber o que fazer, os orixás foram até Olodumare pedir ajuda.",
        "Olodumare perguntou quantos eles eram no começo e quantos estavam ali. Ao perceber que Oxum fora deixada de fora, ordenou que fossem pedir desculpas e a incluíssem em todas as decisões. Assim que isso aconteceu, a vida voltou a fluir. Em Oxogbo, na Nigéria, o bosque sagrado de Oxum é Patrimônio Mundial da UNESCO e recebe um grande festival anual.",
      ],
    },
    {
      slug: "iemanja-e-o-rio", title: "Iemanjá e o Rio",
      hook: "Fugindo de um marido que a ofendeu, a mãe das águas quebra uma garrafa mágica e se transforma em rio.",
      tags: ["Maternidade", "Águas", "Transformação"],
      body: [
        "Iemanjá é a grande mãe, senhora das águas, venerada como mãe de muitos orixás. Na Nigéria, ela é ligada ao rio Ogun, que corre de Oyó até o mar; no Brasil e em Cuba, onde os africanos escravizados a reencontraram diante do oceano, tornou-se a rainha do mar.",
        "Um itã conta que Iemanjá se casou com Okerê, sob a condição de que ele jamais zombasse de seus seios fartos, sinal de sua fertilidade. Um dia, embriagado, ele quebrou a promessa. Ofendida, Iemanjá fugiu levando uma garrafa que recebera de sua mãe, Olokun, com a instrução de quebrá-la apenas numa emergência.",
        "Perseguida por Okerê, Iemanjá quebrou a garrafa, e no mesmo instante transformou-se num rio que correu em direção ao mar, para os braços de Olokun. No Brasil, milhares de pessoas vestidas de branco levam flores, perfumes e espelhos ao mar em sua homenagem, sobretudo no dia 2 de fevereiro, em Salvador, e na passagem de ano.",
      ],
    },
    {
      slug: "obaluae-e-o-manto-de-palha", title: "Obaluaê e o Manto de Palha",
      hook: "Escondido sob a palha por causa das feridas, o orixá da cura revela um brilho que ninguém esperava.",
      tags: ["Cura", "Doença", "Inclusão"],
      body: [
        "Obaluaê, também chamado Omolu, é o orixá das doenças e da cura, sobretudo das que atingem a pele. Filho de Nanã, nasceu com o corpo coberto de chagas e foi abandonado pela mãe à beira do mar, onde Iemanjá o encontrou e o criou como filho.",
        "Com vergonha de suas feridas, Obaluaê cobria o corpo dos pés à cabeça com um manto de palha da costa. Certa vez, durante uma festa dos orixás, ficou do lado de fora, sem coragem de entrar, enquanto todos dançavam. Ogum, percebendo, foi até ele; em algumas versões foi quem lhe deu o manto.",
        "Oiá, com seus ventos, aproximou-se e soprou a palha para o alto. O que se viu por baixo não eram mais feridas, mas um rosto brilhante como o sol. Obaluaê passou a dançar com os outros orixás e, conhecendo a doença por dentro, tornou-se aquele que cura. No Brasil, a festa do Olubajé reúne seus devotos para partilhar comida em sua honra.",
      ],
    },
    {
      slug: "oxossi-o-cacador-de-uma-flecha-so", title: "Oxóssi, o Caçador de uma Flecha Só",
      hook: "Um pássaro enfeitiçado ameaça o reino, e os maiores caçadores falham — até que um jovem dispara sua única flecha.",
      tags: ["Caça", "Precisão", "Coragem"],
      body: [
        "Durante a festa anual das colheitas no reino de Ifé, um pássaro gigante, enviado pelas Iyami Oxorongá — as 'mães ancestrais', feiticeiras poderosas que não tinham sido homenageadas —, pousou no telhado do palácio, espalhando medo e ameaçando a festa.",
        "O rei convocou os melhores caçadores. O caçador de vinte flechas disparou todas e errou. O de quarenta flechas também falhou, assim como o de cinquenta. Por fim chegou Oxotokanxoxo, um jovem que tinha apenas uma flecha. Sua mãe, preocupada, fizera uma oferenda às Iyami para apaziguá-las.",
        "O jovem mirou com calma e disparou: a flecha atingiu o pássaro em cheio, e ele caiu morto. O povo celebrou gritando 'Oxóssi!' — 'o caçador é popular'. Ele se tornou o orixá da caça, da fartura e do conhecimento da floresta. No Brasil, Oxóssi é o padroeiro de muitos terreiros tradicionais e o protetor do povo de Ketu.",
      ],
    },
    {
      slug: "nana-e-o-barro-da-vida", title: "Nanã e o Barro da Vida",
      hook: "Quando nenhum material serve para fazer os seres humanos, a velha senhora dos pântanos oferece o seu barro — com uma condição.",
      tags: ["Criação da Humanidade", "Morte", "Ciclo"],
      body: [
        "Nanã é uma das orixás mais antigas, ligada aos pântanos, à lama, à chuva e à morte. Um itã afro-brasileiro conta que, quando foi preciso criar os seres humanos, Obatalá tentou fazê-los de vários materiais: de ar, que se desfez; de madeira, que endureceu demais; de pedra, que ficou fria; de fogo, que se consumiu; de água, que escorreu.",
        "Nanã, então, ofereceu o barro do fundo de seu lago. Com ele, Obatalá conseguiu moldar corpos firmes e flexíveis, aos quais Olodumare deu o sopro da vida. Mas Nanã impôs uma condição: o barro era emprestado, e um dia deveria lhe ser devolvido.",
        "Por isso todo ser humano, ao morrer, volta à terra, retornando a Nanã o que é dela. Considerada avó dos orixás, Nanã é representada como uma senhora idosa e sábia, que segura o ibiri, um cetro feito de nervuras de palmeira. Em seus rituais não se usam objetos de metal, pois ela existia antes de Ogum trazer o ferro ao mundo.",
      ],
    },
  ],
};

window.MYTHOS_DATA.glossary.push(
  { term: "Orixá", myth: "african", def: "Divindade da tradição yorubá, ligada a uma força da natureza ou a um aspecto da experiência humana." },
  { term: "Axé", myth: "african", def: "A força vital e sagrada que flui por todas as coisas e que se transmite pelos rituais; também usado como bênção." },
  { term: "Itã", myth: "african", def: "Narrativa sagrada sobre os orixás, transmitida oralmente e por meio dos versos de Ifá." },
  { term: "Ifá", myth: "african", def: "Sistema de adivinhação e de conhecimento ligado a Orunmilá, com um vasto corpo de versos e histórias." },
  { term: "Odu", myth: "african", def: "Cada um dos 256 signos de Ifá, que reúnem versos, histórias e orientações sobre o destino." },
  { term: "Orí", myth: "african", def: "A 'cabeça interior', sede do destino pessoal escolhido antes do nascimento." },
  { term: "Ebó", myth: "african", def: "Oferenda feita aos orixás ou aos ancestrais para pedir proteção, equilíbrio ou orientação." },
  { term: "Orun e Aiyê", myth: "african", def: "O mundo espiritual (Orun) e o mundo físico dos vivos (Aiyê), entre os quais circulam os orixás." },
  { term: "Candomblé", myth: "african", def: "Religião afro-brasileira que preserva o culto aos orixás, formada sobretudo a partir das tradições yorubá, fon e banto." },
  { term: "Santería (Regla de Ochá)", myth: "african", def: "Religião afro-cubana de origem yorubá, que cultua os orixás (orishas) e incorporou elementos do catolicismo." },
);
