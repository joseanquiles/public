// Preguntas frecuentes de Tiempo al tiempo.
// Parámetros (los pone la app al abrir la página):
//   ?lang=es|en|fr|de|pt|it|nl|zh-Hans  idioma (si no, el del navegador)
//   ?theme=light|dark                    claro u oscuro (si no, el del sistema)
//   ?app=ios|android                     abierta desde la app: sin selector de idioma
// Las preguntas están en data/<idioma>.json; si falta un idioma, se usa el español.
// Se puede enlazar a una pregunta con #<id> (se abre sola).

(function () {
  "use strict";

  const LANGS = {
    es: "Español", en: "English", fr: "Français", de: "Deutsch",
    pt: "Português", it: "Italiano", nl: "Nederlands", "zh-Hans": "简体中文",
  };

  // Textos de la página (las preguntas van en data/)
  const UI = {
    es: { title: "Preguntas frecuentes", subtitle: "Respuestas rápidas sobre la app: de dónde salen los datos, qué significa cada cosa y cómo sacarle partido.", search: "Busca una pregunta", all: "Todas", results: n => n === 1 ? "1 pregunta" : `${n} preguntas`, empty: "No hay preguntas que coincidan. Prueba con otras palabras.", foot: "¿No encuentras lo que buscas? Mira el manual de usuario completo en la ayuda de la app.", error: "No se han podido cargar las preguntas. Comprueba la conexión e inténtalo de nuevo.", clear: "Borrar" },
    en: { title: "Frequently asked questions", subtitle: "Quick answers about the app: where the data comes from, what everything means and how to make the most of it.", search: "Search for a question", all: "All", results: n => n === 1 ? "1 question" : `${n} questions`, empty: "No questions match. Try other words.", foot: "Can't find what you're looking for? See the full user manual in the app's help.", error: "The questions couldn't be loaded. Check your connection and try again.", clear: "Clear" },
    fr: { title: "Questions fréquentes", subtitle: "Des réponses rapides sur l'app : d'où viennent les données, ce que signifie chaque chose et comment en tirer parti.", search: "Rechercher une question", all: "Toutes", results: n => n === 1 ? "1 question" : `${n} questions`, empty: "Aucune question ne correspond. Essayez d'autres mots.", foot: "Vous ne trouvez pas ? Consultez le manuel d'utilisation complet dans l'aide de l'app.", error: "Impossible de charger les questions. Vérifiez la connexion et réessayez.", clear: "Effacer" },
    de: { title: "Häufige Fragen", subtitle: "Schnelle Antworten zur App: woher die Daten kommen, was alles bedeutet und wie du das Beste herausholst.", search: "Frage suchen", all: "Alle", results: n => n === 1 ? "1 Frage" : `${n} Fragen`, empty: "Keine passenden Fragen. Versuche andere Wörter.", foot: "Nicht gefunden, was du suchst? Sieh dir das vollständige Benutzerhandbuch in der Hilfe der App an.", error: "Die Fragen konnten nicht geladen werden. Prüfe die Verbindung und versuche es erneut.", clear: "Löschen" },
    pt: { title: "Perguntas frequentes", subtitle: "Respostas rápidas sobre a app: de onde vêm os dados, o que significa cada coisa e como tirar partido dela.", search: "Procura uma pergunta", all: "Todas", results: n => n === 1 ? "1 pergunta" : `${n} perguntas`, empty: "Não há perguntas que coincidam. Experimenta outras palavras.", foot: "Não encontras o que procuras? Vê o manual do utilizador completo na ajuda da app.", error: "Não foi possível carregar as perguntas. Verifica a ligação e tenta de novo.", clear: "Apagar" },
    it: { title: "Domande frequenti", subtitle: "Risposte rapide sull'app: da dove vengono i dati, cosa significa ogni cosa e come sfruttarla al meglio.", search: "Cerca una domanda", all: "Tutte", results: n => n === 1 ? "1 domanda" : `${n} domande`, empty: "Nessuna domanda corrisponde. Prova con altre parole.", foot: "Non trovi quello che cerchi? Guarda il manuale d'uso completo nell'aiuto dell'app.", error: "Impossibile caricare le domande. Controlla la connessione e riprova.", clear: "Cancella" },
    nl: { title: "Veelgestelde vragen", subtitle: "Snelle antwoorden over de app: waar de gegevens vandaan komen, wat alles betekent en hoe je er het meeste uit haalt.", search: "Zoek een vraag", all: "Alle", results: n => n === 1 ? "1 vraag" : `${n} vragen`, empty: "Geen vragen gevonden. Probeer andere woorden.", foot: "Niet gevonden wat je zoekt? Bekijk de volledige handleiding in de hulp van de app.", error: "De vragen konden niet worden geladen. Controleer de verbinding en probeer het opnieuw.", clear: "Wissen" },
    "zh-Hans": { title: "常见问题", subtitle: "关于本应用的快速解答：数据来自哪里、各项内容的含义，以及如何用好它。", search: "搜索问题", all: "全部", results: n => `${n} 个问题`, empty: "没有匹配的问题。试试其他词语。", foot: "没找到想要的内容？请查看应用帮助中的完整用户手册。", error: "无法加载问题。请检查网络连接后重试。", clear: "清除" },
  };

  // Iconos de las categorías (el JSON dice cuál usa cada una)
  const ICONS = {
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 11 3.5 3.5 0 0 0 7 18z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    bell: '<path d="M18 16V11a6 6 0 1 0-12 0v5l-2 2h16z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    map: '<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    place: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    widget: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    privacy: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
  };
  const CHEVRON = '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';

  const params = new URLSearchParams(location.search);
  const root = document.documentElement;

  // ----- Tema -----
  const forcedTheme = params.get("theme");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  function applyTheme() {
    const dark = forcedTheme ? forcedTheme === "dark" : media.matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0f1d3d" : "#3d8bfd";
  }
  applyTheme();
  if (!forcedTheme && media.addEventListener) media.addEventListener("change", applyTheme);

  if (params.get("app")) root.classList.add("in-app");

  // ----- Idioma -----
  function pickLanguage() {
    const wanted = [params.get("lang"), localStorage.getItem("faq.lang"), ...(navigator.languages || [navigator.language])]
      .filter(Boolean);
    for (const w of wanted) {
      if (LANGS[w]) return w;
      const l = w.toLowerCase();
      if (l.startsWith("zh")) return "zh-Hans";
      const base = l.split("-")[0];
      if (LANGS[base]) return base;
    }
    return "es";
  }
  let lang = pickLanguage();

  const $ = id => document.getElementById(id);
  const search = $("search"), list = $("list"), chips = $("chips"), status = $("status");
  const select = $("lang");

  for (const [code, name] of Object.entries(LANGS)) {
    const o = document.createElement("option");
    o.value = code; o.textContent = name;
    select.appendChild(o);
  }
  select.addEventListener("change", () => {
    lang = select.value;
    try { localStorage.setItem("faq.lang", lang); } catch (e) {}
    load();
  });

  let data = null;      // { categories: [{ id, title, icon, questions: [{ id, q, a }] }] }
  let category = null;  // categoría elegida (null = todas)

  // Texto sin etiquetas y sin acentos, para buscar
  const plain = html => html.replace(/<[^>]+>/g, " ");
  const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // ----- Carga -----
  async function load() {
    const ui = UI[lang];
    root.lang = lang;
    select.value = lang;
    document.title = `Tiempo al tiempo · ${ui.title}`;
    $("title").textContent = ui.title;
    $("subtitle").textContent = ui.subtitle;
    search.placeholder = ui.search;
    search.setAttribute("aria-label", ui.search);
    $("clear").setAttribute("aria-label", ui.clear);
    $("emptyText").textContent = ui.empty;
    $("footText").textContent = ui.foot;

    for (const code of [lang, "es"]) {
      try {
        const r = await fetch(`data/${code}.json`, { cache: "no-cache" });
        if (!r.ok) continue;
        data = await r.json();
        break;
      } catch (e) { data = null; }
    }
    if (!data) {
      list.innerHTML = "";
      status.textContent = ui.error;
      return;
    }
    // Las búsquedas usan el texto de la pregunta y de la respuesta
    for (const c of data.categories) for (const q of c.questions) q.index = fold(`${q.q} ${plain(q.a)}`);
    if (category && !data.categories.some(c => c.id === category)) category = null;
    renderChips();
    render();
    openFromHash();
  }

  // ----- Categorías -----
  function renderChips() {
    const ui = UI[lang];
    chips.innerHTML = "";
    chips.setAttribute("aria-label", ui.title);
    const make = (id, title, icon) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.setAttribute("aria-pressed", String(category === id));
      b.innerHTML = (icon ? `<svg viewBox="0 0 24 24">${ICONS[icon] || ICONS.question}</svg>` : "") + `<span></span>`;
      b.lastChild.textContent = title;
      b.addEventListener("click", () => {
        category = id;
        renderChips();
        render();
        window.scrollTo({ top: Math.min(window.scrollY, chips.offsetTop - 8), behavior: "smooth" });
      });
      chips.appendChild(b);
    };
    make(null, ui.all, null);
    for (const c of data.categories) make(c.id, c.title, c.icon);
  }

  // ----- Lista -----
  function highlight(html, words) {
    if (!words.length) return html;
    // Marca las palabras buscadas solo en el texto, no dentro de las etiquetas
    return html.split(/(<[^>]+>)/).map(part => {
      if (part.startsWith("<")) return part;
      let out = "", folded = fold(part), i = 0;
      while (i < part.length) {
        let hit = null;
        for (const w of words) if (w && folded.startsWith(w, i) && (!hit || w.length > hit.length)) hit = w;
        if (hit) { out += `<mark>${part.slice(i, i + hit.length)}</mark>`; i += hit.length; }
        else { out += part[i]; i++; }
      }
      return out;
    }).join("");
  }

  function render() {
    const ui = UI[lang];
    const words = fold(search.value.trim()).split(/\s+/).filter(Boolean);
    $("clear").hidden = !search.value;
    list.innerHTML = "";
    let total = 0;
    for (const c of data.categories) {
      if (category && c.id !== category) continue;
      const qs = c.questions.filter(q => words.every(w => q.index.includes(w)));
      if (!qs.length) continue;
      total += qs.length;
      const sec = document.createElement("section");
      sec.className = "section";
      sec.innerHTML = `<div class="section-head"><span class="section-icon"><svg viewBox="0 0 24 24">${ICONS[c.icon] || ICONS.question}</svg></span><h2></h2></div>`;
      sec.querySelector("h2").textContent = c.title;
      for (const q of qs) sec.appendChild(item(q, words));
      list.appendChild(sec);
    }
    $("empty").hidden = total > 0;
    status.textContent = words.length ? ui.results(total) : "";
    // Con una búsqueda y pocas respuestas, se abren solas
    if (words.length && total <= 3) list.querySelectorAll(".qa").forEach(el => toggle(el, true, false));
  }

  function item(q, words) {
    const el = document.createElement("article");
    el.className = "qa";
    el.id = q.id;
    const answerId = `a-${q.id}`;
    el.innerHTML =
      `<h3 style="margin:0"><button class="q" type="button" aria-expanded="false" aria-controls="${answerId}">` +
      `<span class="q-text">${highlight(escapeHtml(q.q), words)}</span><span class="chev">${CHEVRON}</span></button></h3>` +
      `<div class="a" id="${answerId}" role="region"><div class="a-inner">${highlight(q.a, words)}</div></div>`;
    el.querySelector("button").addEventListener("click", () => {
      const open = !el.classList.contains("open");
      toggle(el, open, true);
      if (open) history.replaceState(null, "", `${location.search}#${q.id}`);
    });
    return el;
  }

  // Abre o cierra una pregunta con animación de altura
  function toggle(el, open, animate) {
    const a = el.querySelector(".a");
    el.classList.toggle("open", open);
    el.querySelector("button").setAttribute("aria-expanded", String(open));
    if (!animate) { a.style.height = open ? "auto" : "0"; return; }
    const full = a.scrollHeight;
    if (open) {
      a.style.height = full + "px";
      a.addEventListener("transitionend", () => { if (el.classList.contains("open")) a.style.height = "auto"; }, { once: true });
    } else {
      a.style.height = full + "px";
      requestAnimationFrame(() => { a.style.height = "0"; });
    }
  }

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el && el.classList.contains("qa")) {
      toggle(el, true, false);
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  }

  // ----- Eventos -----
  let timer;
  search.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  $("clear").addEventListener("click", () => { search.value = ""; render(); search.focus(); });
  window.addEventListener("hashchange", openFromHash);
  // Fondo de la barra de categorías cuando queda pegada arriba
  const onScroll = () => chips.classList.toggle("stuck", chips.getBoundingClientRect().top <= 0.5 && window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });

  load();
})();
