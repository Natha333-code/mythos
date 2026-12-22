/* Endereço, título e descrição de cada página — funções puras, sem DOM, usadas pelo site (app.js)
   e pelo gerador (tools/gen_pages.js), para que o leitor e os buscadores vejam a mesma coisa.
   Dentro do código, uma rota se escreve "#/mitologia/greek/divindade/zeus"; links() a troca pelo endereço real. */
(function () {
  "use strict";
  const SITE = "MYTHOS";
  const SECTIONS = {
    "linha-do-tempo": ["Linha do tempo das mitologias", "Do ano 3500 a.C. até hoje: quando cada tradição foi praticada, com os marcos e as fontes escritas de dez mitologias lado a lado."],
    arquetipos: ["Arquétipos: temas comuns entre as mitologias", "O dilúvio, o trapaceiro, a descida ao mundo dos mortos: temas que se repetem de um povo a outro, com as histórias de cada versão."],
    glossario: ["Glossário de mitologia", "Os termos que aparecem nos mitos gregos, nórdicos, egípcios, yorubás e de outras tradições, explicados em português e em ordem alfabética."],
    comparar: ["Comparar mitologias", "Duas mitologias lado a lado: divindade suprema, criação do mundo, o que vem depois da morte, período e temas em comum."],
    sobre: ["Sobre o atlas", "O que é o MYTHOS, de onde vêm os textos, até onde dá para confiar neles e como avisar de um erro."],
  };

  // "#/rota" → endereço a partir da pasta do site. O que não tem página própria vai depois de um "#".
  function toPath(route) {
    const [a, b, c, d] = String(route).replace(/^#?\/?/, "").split("/").filter(Boolean);
    if (!a) return "";
    if (a === "mitologia" && b) {
      if (c === "divindade" && d) return `divindade/${b}/${d}/`;
      if (c === "estrela" && d) return `mitologia/${b}/#estrela/${d}`;
      return c ? `historia/${b}/${c}/` : `mitologia/${b}/`;
    }
    if (a === "arquetipos") return b ? `arquetipos/${b}/` : "arquetipos/";
    const rest = [b, c].filter(Boolean).join("/");
    return `${a}/${rest ? `#${rest}` : ""}`;
  }

  // Endereço → partes da rota: o inverso de toPath.
  function toParts(path, hash) {
    const p = path.replace(/(^|\/)index\.html$/, "$1").split("/").filter(Boolean);
    const sub = String(hash || "").replace(/^#/, "").split("/").filter(Boolean);
    if (p[0] === "historia" && p.length === 3) return ["mitologia", p[1], p[2]];
    if (p[0] === "divindade" && p.length === 3) return ["mitologia", p[1], "divindade", p[2]];
    if (p[0] === "mitologia" && p.length === 2 && sub[0] === "estrela") return [...p, ...sub];
    if (p.length === 1 && ["linha-do-tempo", "glossario", "comparar"].includes(p[0])) return [...p, ...sub];
    return p;
  }

  // Troca as rotas de um trecho de HTML por endereços reais; base é a pasta do site ("../../" ou "https://…/").
  const links = (html, base) => html.replace(/href="(#\/[^"]*)"/g, (_, r) => `href="${base}${toPath(r) || (base ? "" : "./")}"`);

  const plain = (s) => String(s).replace(/\*([^*]+)\*/g, "$1");
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // Corta no fim de uma palavra; os buscadores mostram cerca de 155 letras.
  function clip(text, max = 155) {
    const s = plain(text).replace(/\s+/g, " ").trim();
    return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.—-]+$/, "")}…`;
  }

  // Título e descrição de uma rota, ou null se ela não existe.
  function meta(D, parts) {
    const [a, b, c, d] = parts;
    const full = (title, description) => ({ title, tab: `${title} — ${SITE}`, description: clip(description) });
    if (!a) {
      const title = `${SITE} — Mitologias do Mundo`;
      return { title, tab: title, description: "Deuses, heróis e histórias de dez mitologias em português: grega, nórdica, egípcia, celta, hindu, japonesa, chinesa, yorubá, mesopotâmica e mesoamericana." };
    }
    if (a === "mitologia") {
      const m = D.mythologies[b];
      if (!m) return null;
      if (!c || c === "estrela") return full(`Mitologia ${m.name}: deuses e histórias`, `${m.tagline}. ${m.summary}`);
      if (c === "divindade") {
        const deity = window.MythosDeities.find(D, b, d);
        return deity ? full(`${deity.name} · Mitologia ${m.name}`, `${capital(deity.role)}. ${D.deities[b][d].body[0]}`) : null;
      }
      const s = m.stories.find((x) => x.slug === c);
      return s ? full(`${s.title} · Mitologia ${m.name}`, `${s.hook} ${s.body[0]}`) : null;
    }
    if (a === "arquetipos" && b) {
      const x = D.archetypes.find((y) => y.slug === b);
      return x ? full(`${x.name} nas mitologias do mundo`, `${x.summary} ${x.contrast}`) : null;
    }
    return SECTIONS[a] ? full(...SECTIONS[a]) : null;
  }

  // Texto da página "Sobre".
  function about(DATA) {
    const historias = DATA.order.reduce((n, s) => n + DATA.mythologies[s].stories.length, 0);
    const divindades = DATA.order.reduce((n, s) => n + DATA.pantheon[s].deities.length, 0);
    return `
      <article class="leitura-pagina sb-pagina page-enter">
        <header class="lp-head">
          <h1>Sobre o atlas</h1>
          <p class="lp-hook">O que você encontra aqui, de onde vem e até onde dá para confiar.</p>
        </header>
        <div class="lp-text story-text">
          <p>O MYTHOS reúne histórias de dez tradições num só lugar, em português, para quem quer conhecer um mito ou comparar vários. São ${historias} histórias, ${divindades} divindades com página própria, ${DATA.glossary.length} termos no glossário e ${DATA.archetypes.length} temas que se repetem de um povo a outro.</p>

          <section class="dv-section"><h2>Como ler</h2>
            <p>Cada texto é um resumo. Quase todo mito tem mais de uma versão, e aqui costuma aparecer uma das mais conhecidas, com as diferenças importantes anotadas. O recorte também é uma escolha: dez tradições não são o mundo inteiro, e nomes como “africana” ou “mesoamericana” cobrem povos muito diferentes. A parte africana, por exemplo, trata dos yorubás e de sua herança no Brasil.</p></section>

          <section class="dv-section"><h2>De onde vêm os textos</h2>
            <p>No fim de cada história e de cada divindade há uma lista de fontes: obras antigas, registros da tradição oral e estudos modernos. Os textos são resumos escritos para este site, não traduções dessas obras.</p>
            <p>A lista indica onde ler mais, mas a conferência ainda não terminou. Uma parte das referências já foi comparada com textos abertos na internet, sobretudo gregas, nórdicas, japonesas, chinesas, celtas, egípcias, hindus e astecas, e os erros encontrados foram corrigidos. As páginas das divindades passaram por uma leitura mais rápida, só nos pontos que dava para verificar, e a dos orixás foi comparada só em parte, com artigos de Reginaldo Prandi e com estudos universitários que citam os livros dele e de Pierre Verger. Pode haver erro de detalhe, de versão ou de capítulo. Para um trabalho escolar ou acadêmico, consulte a obra citada.</p></section>

          <section class="dv-section"><h2>Tradições vivas</h2>
            <p>Várias destas tradições são praticadas hoje. Hinduísmo, xintoísmo, religiões chinesas, candomblé e a religião yorubá têm fiéis, templos e festas. Chamar suas histórias de mitos não quer dizer que sejam falsas: aqui a palavra significa uma narrativa sagrada, que explica o mundo para um povo.</p></section>

          <section class="dv-section"><h2>Sobre as semelhanças</h2>
            <p>Quando o atlas aproxima dois deuses ou duas histórias, aponta uma semelhança de papel ou de enredo. Isso não prova que um povo aprendeu com o outro. Às vezes houve contato; muitas vezes, perguntas parecidas levaram a respostas parecidas.</p></section>

          <section class="dv-section"><h2>Privacidade</h2>
            <p>O responsável pelo atlas é Nrisson dos Santos. O site não tem cadastro nem anúncios e não usa cookies próprios. Para saber quais páginas são lidas, conta as visitas com o Cloudflare Web Analytics, que, segundo a empresa, não usa cookies nem identifica os visitantes.</p>
            <p>As páginas ficam hospedadas no GitHub, que <a class="story-link" href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" target="_blank" rel="noopener">registra o endereço IP de quem visita</a>, por segurança. O atlas não tem acesso a esses registros. Letras, imagens e mapa ficam no próprio site, e nenhum outro serviço recebe dados de quem lê.</p>
            <p>A Lei Geral de Proteção de Dados (LGPD, art. 18) dá a você o direito de saber se um site trata dados seus, de acessá-los e de pedir correção ou exclusão, entre outros. Para isso, ou para qualquer dúvida sobre privacidade, escreva para <a class="story-link" href="mailto:contato.atlasdosmitos@gmail.com">contato.atlasdosmitos@gmail.com</a>. Se você escrever, seu endereço e sua mensagem serão usados só para responder.</p></section>

          <section class="dv-section"><h2>Encontrou um erro?</h2>
            <p>Correções são bem-vindas, sobretudo de quem estuda ou vive uma destas tradições. <a class="story-link" href="https://github.com/Natha333-code/mythos/issues/new" target="_blank" rel="noopener">Avise no GitHub</a>, dizendo qual é a página e, se puder, a fonte. É preciso ter uma conta gratuita, e a mensagem fica pública. Se preferir, escreva para <a class="story-link" href="mailto:contato.atlasdosmitos@gmail.com">contato.atlasdosmitos@gmail.com</a>.</p></section>

          <section class="lp-sources"><h2>Créditos</h2>
            <ul>
              <li>Letras: Bodoni Moda e Literata, pelo Google Fonts</li>
              <li>Obras de arte: todas em domínio público, com imagens do Museu Metropolitano de Arte, do Museu de Arte de Cleveland, do Wikimedia Commons, do Projeto Gutenberg e do Internet Archive. A origem de cada uma está na legenda. Cada uma das 141 histórias tem a sua</li>
              <li>Globo: D3 e world-atlas, com mapas do Natural Earth</li>
            </ul>
          </section>
        </div>
      </article>`;
  }

  window.MythosPages = { SITE, sections: Object.keys(SECTIONS), toPath, toParts, links, meta, plain, about };
})();
