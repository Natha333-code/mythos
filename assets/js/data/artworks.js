/* Uma obra de arte em domínio público para cada história (por enquanto, só a tradição greco-romana).
   A imagem fica em assets/img/obras/<tradição>/<história>.jpg; w e h são o tamanho dela em pixels.
   alt descreve a cena para quem não vê; note diz o que reparar, sobretudo onde a obra difere do texto;
   source é a página de onde a imagem veio, com a licença. round recorta em círculo (o escudo da Medusa). */
window.MYTHOS_DATA.artworks = {
  greek: {
    "caixa-de-pandora": {
      w: 679, h: 1195, artist: "John William Waterhouse", title: "Pandora", year: "1896", place: "Coleção particular",
      alt: "Ajoelhada num bosque escuro, uma moça de cabelos pretos entreabre a tampa de um baú dourado e espia dentro.",
      note: "O baú é invenção moderna: nos textos gregos, os males saem de um jarro.",
      source: "https://commons.wikimedia.org/wiki/File:Pandora_-_John_William_Waterhouse.jpg",
    },
    "voo-de-icaro": {
      w: 1280, h: 818, artist: "Cópia de Pieter Bruegel, o Velho", title: "Paisagem com a Queda de Ícaro", year: "c. 1600", place: "Museus Reais de Belas-Artes, Bruxelas",
      alt: "Um lavrador ara a terra num penhasco sobre o mar; ao longe passam navios e, perto de um deles, duas pernas afundam na água.",
      note: "Procure Ícaro: só as pernas aparecem, perto do navio da direita. Ninguém repara na queda.",
      source: "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_de_Oude_-_De_val_van_Icarus.jpg",
    },
    "rapto-de-persefone": {
      w: 965, h: 1280, artist: "Frederic Leighton", title: "O Retorno de Perséfone", year: "1891", place: "Leeds Art Gallery",
      alt: "Na boca de uma caverna, uma mulher de braços abertos recebe a filha, que sobe amparada por um rapaz de chapéu alado.",
      note: "O fim da história: Hermes traz Perséfone de volta à luz, e Deméter a espera.",
      source: "https://commons.wikimedia.org/wiki/File:Frederic_Leighton_-_The_Return_of_Persephone_(1891).jpg",
    },
    "prometeu-rouba-o-fogo": {
      w: 898, h: 1280, artist: "Heinrich Füger", title: "Prometeu Leva o Fogo à Humanidade", year: "c. 1817", place: "Coleção do Príncipe de Liechtenstein, Viena",
      alt: "De manto laranja, Prometeu ergue uma tocha acesa diante de uma figura humana escura, sentada e de cabeça baixa.",
      note: "A figura escura é o homem de barro, ainda sem vida, à espera do fogo.",
      source: "https://commons.wikimedia.org/wiki/File:Heinrich_fueger_1817_prometheus_brings_fire_to_mankind.jpg",
    },
    "prometeu-acorrentado": {
      w: 1280, h: 839, artist: "Thomas Cole", title: "Prometeu Acorrentado", year: "1847", place: "Museus de Belas-Artes de São Francisco",
      alt: "Montanhas geladas ao amanhecer; no alto de um rochedo iluminado, um corpo minúsculo está preso à pedra.",
      note: "O titã quase some na paisagem: está preso no alto do rochedo iluminado.",
      source: "https://commons.wikimedia.org/wiki/File:Thomas_Cole_-_Prometheus_Bound_-_Google_Art_Project.jpg",
    },
    "perseu-e-medusa": {
      w: 1000, h: 1025, round: true, artist: "Caravaggio", title: "Medusa", year: "c. 1597", place: "Galeria Uffizi, Florença",
      alt: "Num escudo redondo, a cabeça cortada de Medusa grita, com serpentes no lugar dos cabelos.",
      note: "Foi pintada sobre um escudo de cerimônia, lembrança do que Perseu usou de espelho.",
      source: "https://commons.wikimedia.org/wiki/File:Caravaggio_-_Medusa_-_Google_Art_Project.jpg",
    },
    "teseu-e-o-minotauro": {
      w: 1000, h: 1250, artist: "Pintor ateniense do Grupo E", title: "Ânfora com Teseu e o Minotauro", year: "c. 540 a.C.", place: "Museu Metropolitano de Arte, Nova York",
      alt: "Vaso grego de figuras negras sobre fundo laranja: um homem ataca um ser com cabeça de touro, entre pessoas que assistem.",
      note: "Tem mais de 2.500 anos: são os próprios gregos contando a história.",
      source: "https://www.metmuseum.org/art/collection/search/254870",
    },
    "orfeu-e-euridice": {
      w: 1280, h: 1049, artist: "Camille Corot", title: "Orfeu Conduzindo Eurídice para Fora do Submundo", year: "1861", place: "Museu de Belas-Artes, Houston",
      alt: "Num bosque enevoado, Orfeu avança com a lira erguida e puxa Eurídice pela mão; do outro lado da água, sombras observam.",
      note: "Orfeu ainda não olhou para trás. As figuras do outro lado da água são as almas que ficam.",
      source: "https://commons.wikimedia.org/wiki/File:Jean-Baptiste-Camille_Corot_-_Orpheus_Leading_Eurydice_from_the_Underworld_-_Google_Art_Project.jpg",
    },
    "aquiles-e-a-guerra-de-troia": {
      w: 1000, h: 1155, artist: "Peter Paul Rubens", title: "Tétis Mergulha o Pequeno Aquiles no Rio Estige", year: "c. 1630–1635", place: "Museu Boijmans Van Beuningen, Roterdã",
      alt: "Tétis se curva e mergulha o bebê de cabeça para baixo no rio, enquanto uma velha segura uma tocha atrás dela.",
      note: "Tétis segura o filho por uma perna, justo a parte que a água não toca.",
      source: "https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_181.jpg",
    },
    "edipo": {
      w: 648, h: 1280, artist: "Gustave Moreau", title: "Édipo e a Esfinge", year: "1864", place: "Museu Metropolitano de Arte, Nova York",
      alt: "A Esfinge, com asas, corpo de leão e rosto de mulher, agarra-se ao peito de Édipo, e os dois se encaram num desfiladeiro.",
      note: "No chão, embaixo, estão os restos de quem não soube responder ao enigma.",
      source: "https://www.metmuseum.org/art/collection/search/437153",
    },
    "hercules-e-os-12-trabalhos": {
      w: 1000, h: 1152, artist: "Gustave Moreau", title: "Hércules e a Hidra de Lerna", year: "1875–1876", place: "Instituto de Arte de Chicago",
      alt: "Num pântano ao pôr do sol, Héracles encara a Hidra, serpente de muitas cabeças erguida sobre corpos caídos.",
      note: "É o segundo trabalho, no instante antes da luta. O título usa o nome romano do herói.",
      source: "https://commons.wikimedia.org/wiki/File:Gustave_Moreau_-_Hercules_and_the_Lernaean_Hydra_-_1964.231_-_Art_Institute_of_Chicago.jpg",
    },
    "narciso-e-eco": {
      w: 1280, h: 730, artist: "John William Waterhouse", title: "Eco e Narciso", year: "1903", place: "Walker Art Gallery, Liverpool",
      alt: "Debruçado sobre um lago, Narciso olha o próprio reflexo; sentada na outra margem, Eco olha para ele.",
      note: "Eco olha para Narciso, e Narciso só olha para a água.",
      source: "https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_Echo_and_Narcissus_-_Google_Art_Project.jpg",
    },
    "sisifo": {
      w: 1000, h: 1135, artist: "Ticiano", title: "Sísifo", year: "1548–1549", place: "Museu do Prado, Madri",
      alt: "Um homem musculoso sobe uma encosta escura, curvado sob uma pedra enorme que leva nos ombros.",
      note: "Ticiano põe a pedra nos ombros de Sísifo; no mito, ele a empurra.",
      source: "https://commons.wikimedia.org/wiki/File:Punishment_sisyph.jpg",
    },
    "midas-e-o-toque-de-ouro": {
      w: 951, h: 1280, artist: "Nicolas Poussin", title: "Midas se Lava na Nascente do Pactolo", year: "c. 1627", place: "Museu Metropolitano de Arte, Nova York",
      alt: "Midas, curvado, lava-se na água; à frente dele, de costas, descansa o deus do rio, coroado de folhas.",
      note: "Midas é o homem curvado à esquerda. A figura grande, de costas, é o próprio rio em forma de deus.",
      source: "https://www.metmuseum.org/art/collection/search/437328",
    },
    "pigmaliao": {
      w: 1000, h: 1271, artist: "Jean-Léon Gérôme", title: "Pigmalião e Galateia", year: "c. 1890", place: "Museu Metropolitano de Arte, Nova York",
      alt: "No ateliê, o escultor beija a estátua, que se inclina para abraçá-lo; o corpo já tem cor de pele e as pernas ainda são brancas.",
      note: "A estátua ganha vida de cima para baixo: as pernas ainda são de pedra. O nome Galateia é moderno.",
      source: "https://www.metmuseum.org/art/collection/search/436483",
    },
  },
};
