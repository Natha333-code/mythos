/* Ligações das páginas de divindades — funções puras, sem DOM (testadas em tests/deities.test.js). */
(function () {
  "use strict";
  const { norm, slugify } = window.MythosSearch;

  // "Oraniã, fundador de Oyó" → "Oraniã": o mesmo rótulo usado na constelação
  const label = (s) => String(s).split(/\s*(?:,|\(|—)\s*/)[0].trim();
  const names = (s) => label(s).split(/ \/ | e /).map(norm);
  // Hórus, o Velho, não é o Hórus filho de Ísis
  const elder = (s) => /, o velho/i.test(s);
  const same = (a, b) => elder(a) === elder(b) && names(a).some((n) => names(b).includes(n));

  const list = (D, myth) => ((D.pantheon || {})[myth] || { deities: [] }).deities;
  const find = (D, myth, slug) => list(D, myth).find((d) => slugify(d.name) === slug) || null;
  const url = (myth, d) => `#/mitologia/${myth}/divindade/${slugify(d.name)}`;

  // Nome da genealogia → { name, url }: página própria, ou a estrela na constelação.
  function link(D, myth, full) {
    const d = list(D, myth).find((x) => same(x.name, full));
    return { name: full, url: d ? url(myth, d) : `#/mitologia/${myth}/estrela/${slugify(label(full))}` };
  }

  // from: origens (mais de uma = versões diferentes); siblings: mesma origem; gives: a quem dá origem, e com quem.
  function family(D, myth, name) {
    const out = { from: [], siblings: [], gives: [] };
    const seen = new Set();
    (D.mythologies[myth].genealogy || []).forEach((row) => {
      const parents = row.parents.split(/\s*&\s*/);
      const kids = row.children.flatMap((c) => c.split(/\s*&\s*/));
      if (kids.some((k) => same(k, name))) {
        out.from.push(parents.map((p) => link(D, myth, p)));
        kids.filter((k) => !same(k, name) && !seen.has(k)).forEach((k) => { seen.add(k); out.siblings.push(link(D, myth, k)); });
      }
      if (parents.some((p) => same(p, name))) {
        out.gives.push({
          with: parents.filter((p) => !same(p, name)).map((p) => link(D, myth, p)),
          kids: kids.map((k) => link(D, myth, k)),
        });
      }
    });
    return out;
  }

  // Figuras parecidas em outras tradições, na ordem do atlas.
  function kin(D, myth, slug) {
    const me = `${myth}/${slug}`;
    return (D.deityKin || []).filter((p) => p[0] === me || p[1] === me).map(([a, b, note]) => {
      const [m, s] = (a === me ? b : a).split("/");
      return { myth: m, deity: find(D, m, s), note };
    }).sort((x, y) => D.order.indexOf(x.myth) - D.order.indexOf(y.myth));
  }

  // Divindades principais que aparecem numa história.
  const inStory = (D, myth, story) => list(D, myth).filter((d) => {
    const e = ((D.deities || {})[myth] || {})[slugify(d.name)];
    return e && e.stories.includes(story);
  });

  window.MythosDeities = { find, url, link, family, kin, inStory };
})();
