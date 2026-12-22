/* História do dia — função pura, sem DOM (testada em tests/daily.test.js).
   A data escolhe a história: todos veem a mesma no mesmo dia, sem servidor. */
(function () {
  "use strict";

  // Uma história de cada tradição por vez, até passar por todas.
  function sequence(D) {
    const out = [];
    const longest = Math.max(...D.order.map((slug) => D.mythologies[slug].stories.length));
    for (let i = 0; i < longest; i++) {
      D.order.forEach((slug) => {
        const story = D.mythologies[slug].stories[i];
        if (story) out.push({ myth: slug, story });
      });
    }
    return out;
  }

  // Conta dias do calendário do leitor (e não blocos de 24 h), para virar à meia-noite dele.
  function storyOfDay(D, date) {
    const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    const all = sequence(D);
    return all[((day % all.length) + all.length) % all.length];
  }

  window.MythosDaily = { sequence, storyOfDay };
})();
