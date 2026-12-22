/* Nomes próprios que o tradutor do navegador não deve mexer ("Exu", "Rá", "Axé"…) — função pura, sem DOM.
   Ficam de fora os nomes aportuguesados que têm outra forma em cada língua (Atena → Athena, Osíris → Osiris):
   esses o tradutor deve traduzir, e a lista ABERTOS registra as divindades nessa situação. */
(function () {
  "use strict";
  const NOMES = [
    "MYTHOS", // o próprio site
    // iorubá
    "Exu", "Ogum", "Xangô", "Oxum", "Oxóssi", "Iemanjá", "Obatalá", "Oxalá", "Odudua", "Orunmilá", "Olodumare", "Olokun", "Nanã",
    "Obaluaê", "Omolu", "Oxumarê", "Oraniã", "Logunedé", "Oiá", "Iansã", "Ifá", "Axé", "Itã", "Odu", "Orí", "Ebó", "Orun", "Aiyê",
    // egípcia
    "Rá", "Atum", "Shu", "Tefnut", "Geb", "Nut", "Set", "Hathor", "Sekhmet", "Ma'at", "Ptah", "Khnum", "Khonsu", "Mut", "Duat",
    // mesopotâmica
    "Anu", "Enki", "Ea", "Inanna", "Ishtar", "Utu", "Shamash", "Marduk", "Tiamat", "Apsu", "Enlil", "Ereshkigal", "Nergal", "Dumuzi",
    "Gilgamesh", "Enkidu", "Adapa", "Etana", "Enuma Elish",
    // nórdica
    "Odin", "Thor", "Freyja", "Freyr", "Tyr", "Loki", "Baldur", "Fenrir", "Frigg", "Njord", "Skadi", "Ymir", "Mimir", "Sleipnir", "Hel",
    "Yggdrasil", "Ragnarök", "Mjölnir", "Asgard", "Midgard",
    // celta
    "Dagda", "Lugh", "Morrígan", "Brigid", "Manannán mac Lir", "Manannán", "Lir", "Nuada", "Balor", "Aengus", "Cú Chulainn", "Fionn", "Oisín",
    "Pwyll", "Annwn", "Taliesin", "Ceridwen", "Blodeuwedd", "Tuatha Dé Danann", "Tír na nÓg", "Mag Tuired",
    // hindu
    "Brahma", "Vishnu", "Shiva", "Lakshmi", "Krishna", "Indra", "Vritra", "Manu", "Matsya", "Vamana", "Narasimha", "Prahlada", "Sati",
    "Daksha", "Ganesha", "Parvati", "Durga", "Kali", "Rama", "Sita", "Savitri", "Yama", "Purusha", "Mahishasura",
    // japonesa
    "Amaterasu", "Susanoo", "Tsukuyomi", "Izanagi", "Izanami", "Ninigi", "Yomi", "Uke Mochi", "Yamata no Orochi", "Ōkuninushi", "Inaba",
    "Umisachi", "Yamasachi", "Yamato Takeru", "Urashima Tarō",
    // chinesa
    "Pangu", "Nüwa", "Fuxi", "Hou Yi", "Chang'e", "Gonggong", "Buzhou", "Shennong", "Huangdi", "Chiyou", "Kuafu", "Jingwei", "Gun", "Yu", "Sun Wukong",
    // mesoamericana
    "Quetzalcóatl", "Kukulkán", "Tezcatlipoca", "Huitzilopochtli", "Tlaloc", "Hunahpú", "Hun Hunahpú", "Xbalanqué", "Vucub Caquix", "Coatlicue",
    "Coyolxauhqui", "Tlaltecuhtli", "Nanahuatzin", "Tecciztécatl", "Mictlán", "Xibalbá", "Tenochtitlan", "Popol Vuh",
  ];
  const ABERTOS = ["Zeus", "Atena", "Poseidon", "Apolo", "Hermes", "Osíris", "Ísis", "Hórus", "Imperador de Jade"];

  // Nomes compostos primeiro, para "Hun Hunahpú" não ser marcado só pela metade. No HTML o apóstrofo vem como &#39;.
  const alternativas = [...NOMES].sort((a, b) => b.length - a.length).map((n) => n.replace("'", "(?:'|&#39;)")).join("|");
  const nome = () => new RegExp(`(?<![\\p{L}\\p{M}\\d&#])(?:${alternativas})(?![\\p{L}\\p{M}\\d])`, "gu");

  // Marca os nomes no texto de um trecho de HTML, sem tocar em atributos. Usa <bdi>, que não muda a aparência;
  // dentro de um desenho SVG ele não é permitido, e ali quem recebe a marca é o próprio <text>.
  function keep(html) {
    const parts = String(html).match(/<!--[\s\S]*?-->|<[^>]*>|[^<]+/g) || [];
    const re = nome();
    let svg = 0;
    return parts.map((p, i) => {
      if (p[0] === "<") {
        if (/^<svg\b/.test(p) && !p.endsWith("/>")) svg++;
        else if (/^<\/svg/.test(p)) svg--;
        else if (svg && /^<text\b/.test(p) && (parts[i + 1] || "").search(re) !== -1) return p.replace("<text", '<text translate="no"');
        return p;
      }
      return svg || /^<option\b/.test(parts[i - 1] || "") ? p : p.replace(re, '<bdi translate="no">$&</bdi>');
    }).join("");
  }

  window.MythosNames = { NOMES, ABERTOS, keep };
})();
