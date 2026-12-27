(() => {
  const P = window.PRIKENZA, D = P.designs, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const rupee = n => "₹" + n.toLocaleString("en-IN");
  const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const byId = id => D.find(d => d.id === id);
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const face = (e, d) => { e.style.fontFamily = d.font + ",serif"; e.style.fontWeight = d.weight; if (d.opsz) e.style.fontVariationSettings = `"opsz" ${d.opsz}`; e.style.setProperty("--ns", d.size); return e; };
  const rows = a => a.map(([t, x]) => el("div", {}, el("dt", { textContent: t }), el("dd", { textContent: x })));
  let now = -1, seen = false;

  /* underline the part of the page you are in */
  const links = [...document.querySelectorAll('#nav a:not(.nav-order)')];
  const spy = () => { let on; for (const a of links) { const r = $(a.hash).getBoundingClientRect(); if (r.top < innerHeight * .4 && r.bottom > innerHeight * .4) on = a; } links.forEach(a => a === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")); };
  addEventListener("scroll", spy, { passive: true }); spy();

  $("#year").textContent = Math.max(2026, new Date().getFullYear());   // copyright year keeps itself up to date

  /* phone menu */
  const top = $(".top"), menu = $(".menu"), fold = o => { top.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); menu.textContent = o ? "Close" : "Menu"; };
  menu.onclick = () => fold(!top.classList.contains("open"));
  $("#nav").addEventListener("click", () => fold(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("open")) { fold(false); menu.focus(); } });
  addEventListener("pointerdown", e => { if (!top.contains(e.target)) fold(false); });

  /* opening row */
  D.forEach((d, i) => {
    const a = el("a", { href: "#" + d.id }, el("img", { className: "phone", src: `media/${d.id}.jpg`, alt: d.name, width: 480, height: 1038 }));
    a.style.setProperty("--i", i); $("#fan").append(a);
  });

  /* the sideways designs */
  const rail = $("#rail"), low = Math.min(...P.plans.map(p => p.price));
  D.forEach((d, i) => {
    const s = el("article", { className: "slide" }); s.setAttribute("aria-label", d.name);
    for (const [k, v] of Object.entries({ "--sbg": d.bg, "--sink": d.ink, "--b": d.btn, "--bi": d.btnInk, "--li": d.ink })) s.style.setProperty(k, v);
    s.innerHTML = `
      <div class="words">
        <div class="title"><h3></h3><p class="open"></p></div>
        <div class="more"><p class="about"></p>
          <div class="acts"><button class="btn" type="button" data-live>Open the full site</button><button class="btn line" type="button" data-pick>Choose this design</button></div></div>
      </div>
      <div class="show">
        <div class="phone"><div class="clock" aria-hidden="true"><span>7:45</span><svg viewBox="0 0 50 14"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><rect x="25" y="1.7" width="20" height="10.6" rx="3" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="27" y="3.7" width="14" height="6.6" rx="1.4"/></svg></div><div class="site"></div><img class="still" alt="" width="480" height="1038"></div>
        <div class="play"><p>Tap to open, then scroll</p><button type="button">Start again</button></div>
      </div>
      <div class="facts"><p class="from"></p><button class="moreb" type="button" aria-expanded="false">More details</button><dl></dl></div>`;
    face(s.querySelector("h3"), d).textContent = d.name;
    s.querySelector(".open").textContent = d.open; s.querySelector(".about").textContent = d.about;
    s.querySelector(".from").textContent = "From " + rupee(low);
    const extras = [d.photos && "your photos", d.reply && "replies on WhatsApp", d.calendar && "add to calendar", d.contact && "family contact buttons"].filter(Boolean);
    s.querySelector("dl").append(...rows([
      ["Languages", list(d.langs)],
      ["In this sample", `${d.functions} functions with maps` + (extras.length ? ", " + list(extras) : "")],
      ["You send us", "Names, functions and venue, plus " + list(d.needs.map(n => n[0].charAt(0).toLowerCase() + n[0].slice(1))).replace("whatsApp", "WhatsApp")]
    ]));
    s.querySelector(".still").src = `media/${d.id}.jpg`;
    const ph = s.querySelector(".phone"), rgb = d.bar.match(/\w\w/g).map(x => parseInt(x, 16));
    ph.style.setProperty("--bar", d.bar); ph.style.setProperty("--clock", rgb[0] * .3 + rgb[1] * .6 + rgb[2] * .1 > 140 ? "#262a32" : "#fff");
    new ResizeObserver(() => ph.style.setProperty("--k", ph.clientWidth / 390)).observe(ph);
    s.querySelector(".play button").onclick = () => { shut(s); fill(s, d); };
    const mb = s.querySelector(".moreb"); mb.onclick = () => { const o = s.classList.toggle("full"); mb.setAttribute("aria-expanded", o); mb.textContent = o ? "Fewer details" : "More details"; };
    s.querySelector("[data-live]").onclick = () => live(d);
    s.querySelector("[data-pick]").onclick = () => { $("#odesign").value = d.id; order(); $("#order").scrollIntoView(); $("#odesign").focus({ preventScroll: true }); };
    rail.append(s);
    $("#tabs").append(el("button", { type: "button", textContent: d.name, onclick: () => go(i) }));
  });
  const slides = $$(".slide"), tabs = $$("#tabs button");

  function go(i, jump) { i = Math.max(0, Math.min(D.length - 1, i)); rail.scrollTo({ left: slides[i].offsetLeft - rail.offsetLeft, behavior: jump || calm.matches ? "instant" : "smooth" }); }
  // Only the design on screen runs. It is the real invitation, 390 px wide like a phone, scaled to fit the frame.
  const siteUrl = (d, name) => `live/${d.id}.html?lang=en&g=` + encodeURIComponent((name || "Patel Family").replace(/[-_\s]+/g, "-"));
  function shut(s) { s.querySelector(".site").replaceChildren(); s.querySelector(".phone").classList.remove("on"); }
  function fill(s, d) {
    if (s.querySelector("iframe")) return;
    const f = el("iframe", { title: `${d.name}, live invitation` }); const show = () => f.isConnected && s.querySelector(".phone").classList.add("on"); f.onload = () => setTimeout(show, 500); setTimeout(show, 9000);   // slow network: show what has arrived
    f.src = siteUrl(d); s.querySelector(".site").replaceChildren(f);
  }
  // on phones the arrows sit level with the middle of the preview
  const level = () => { const ph = slides[now].querySelector(".phone").getBoundingClientRect(); $("#designs").style.setProperty("--ay", ph.top + ph.height / 2 - $("#designs").getBoundingClientRect().top + "px"); };
  let settle;
  function phones() {
    clearTimeout(settle); if (!seen) return;
    settle = setTimeout(() => slides.forEach((s, i) => i === now ? fill(s, D[i]) : shut(s)), 350);
  }
  function mark(i) {
    if (i === now) return; now = i; const d = D[i], sec = $("#designs");
    for (const e of [sec, $("#live")]) { e.style.setProperty("--bg", d.bg); e.style.setProperty("--fg", d.ink); }
    tabs.forEach((t, k) => k === i ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"));
    const bar = $("#tabs"), t = tabs[i]; bar.scrollTo({ left: t.offsetLeft - bar.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: calm.matches ? "instant" : "smooth" });
    slides.forEach((s, k) => { s.inert = k !== i; });
    $("#where").textContent = `${i + 1} of ${D.length}`;
    $("#prev").disabled = !i; $("#next").disabled = i === D.length - 1;
    $("#prev span").textContent = i ? D[i - 1].name : ""; $("#next span").textContent = D[i + 1] ? D[i + 1].name : "";
    $("#prev").setAttribute("aria-label", i ? "Previous: " + D[i - 1].name : "Previous"); $("#next").setAttribute("aria-label", D[i + 1] ? "Next: " + D[i + 1].name : "Next");
    $("#gdesign").value = $("#ddesign").value = d.id; guest(); needs();
    phones(); level();
  }
  let wait; rail.addEventListener("scroll", () => { cancelAnimationFrame(wait); wait = requestAnimationFrame(() => mark(Math.max(0, Math.min(D.length - 1, Math.round(rail.scrollLeft / rail.clientWidth))))); }, { passive: true });
  // on a phone the arrows sit under the details, so bring the next design's name back into view
  const step = n => { go(now + n); if (rail.getBoundingClientRect().top < 0) $("#designs").scrollIntoView(); };
  $("#prev").onclick = () => step(-1); $("#next").onclick = () => step(1);
  rail.addEventListener("keydown", e => { if (e.target !== rail) return; const k = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: D.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); go(k); });
  let w = innerWidth; addEventListener("resize", () => { if (innerWidth !== w) { w = innerWidth; go(now, true); } level(); });
  document.fonts.ready.then(level);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; phones(); }, { threshold: .25 }).observe(rail);
  // prikenza/#rajwada opens straight on that design
  const jumpTo = (id, instant) => { const i = D.findIndex(d => d.id === id); if (i < 0) return false; go(i, true); $("#designs").scrollIntoView({ behavior: instant ? "instant" : "auto" }); return true; };
  addEventListener("hashchange", () => jumpTo(location.hash.slice(1)));
  $("#fan").onclick = e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); history.replaceState(null, "", a.hash); jumpTo(a.hash.slice(1)); };

  /* the real invitation, in a phone-size window */
  let back;
  function live(d, name) {
    const url = siteUrl(d, name);
    back = document.activeElement; $("#live").style.setProperty("--bg", d.bg); $("#live").style.setProperty("--fg", d.ink);
    $("#live-name").textContent = d.name; $("#live-tab").href = url;
    $(".live-body").replaceChildren(el("iframe", { src: url, title: `${d.name}, live invitation` }));
    $("#live").showModal(); document.documentElement.style.overflow = "hidden"; phones();
  }
  $("#live-close").onclick = () => $("#live").close();
  $("#live").addEventListener("close", () => { $(".live-body").replaceChildren(); document.documentElement.style.overflow = ""; const d = D[now]; $("#live").style.setProperty("--bg", d.bg); $("#live").style.setProperty("--fg", d.ink); if (back) back.focus({ preventScroll: true }); phones(); });

  /* selects */
  for (const id of ["gdesign", "ddesign", "odesign"]) $("#" + id).append(...D.map(d => new Option(d.name, d.id)));
  $("#oplan").append(...P.plans.map(p => new Option(`${p.id}, ${rupee(p.price)}`, p.id)));

  /* guest name */
  const gname = () => $("#gname").value.replace(/[<>{}\[\]\\]/g, "").replace(/\s+/g, " ").trim();
  function guest() { const n = gname() || "your guest", d = byId($("#gdesign").value); $("#gshow").textContent = n; $("#gimg").src = `media/${d.id}.jpg`; $("#gimg").alt = `Opening screen of ${d.name}`; $("#glink").textContent = "your-invitation-link/?g=" + n.replace(/[-_\s]+/g, "-"); }
  $("#gname").oninput = $("#gdesign").onchange = guest;
  $("#gopen").onclick = () => live(byId($("#gdesign").value), gname());

  /* prices */
  P.plans.forEach(p => {
    const b = el("button", { className: "btn", type: "button", textContent: "Choose " + p.id, onclick: () => { $("#oplan").value = p.id; order(); $("#order").scrollIntoView(); $("#oplan").focus({ preventScroll: true }); } });
    const pic = el("div", { className: "plan-pic n" + p.pics.length }, ...p.pics.map(n => el("img", { src: `media/plan-${n}.jpg`, alt: "", width: 488, height: 988, loading: "lazy" })));
    pic.setAttribute("role", "img"); pic.setAttribute("aria-label", p.show);
    const more = /^Everything in/.test(p.has[0]);   // "Everything in Basic" leads the list, the rest are ticks
    $("#plans").append(el("article", { className: "plan" }, pic,
      el("div", { className: "plan-head" }, el("h3", { textContent: p.id }), el("p", { className: "cost", textContent: rupee(p.price) }), el("p", { className: "line", textContent: p.line })),
      el("div", { className: "plan-list" }, more ? el("p", {}, el("b", { textContent: p.has[0] + ", plus" })) : "", el("ul", {}, ...p.has.slice(more ? 1 : 0).map(x => el("li", { textContent: x })))), b));
  });

  /* what to send */
  function needs() { const d = byId($("#ddesign").value); $("#dbase").replaceChildren(...rows(P.base)); $("#dextra-title").textContent = "Also for " + d.name; $("#dextra").replaceChildren(...rows(d.needs)); $("#dnote").textContent = ""; }
  $("#ddesign").onchange = needs;
  async function copy(text, note, good) {
    try { await navigator.clipboard.writeText(text); note.textContent = good; } catch {
      const t = el("textarea", { value: text }); document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); note.textContent = ok ? good : "Copying is blocked here. Select the text and copy it.";
    }
  }
  $("#dcopy").onclick = () => { const d = byId($("#ddesign").value); copy(`Details for ${d.name}, Prikenza\n\n` + [...P.base, ...d.needs].map(([a, b]) => `${a}: ${b}`).join("\n"), $("#dnote"), "List copied."); };

  /* the four steps fill in as they come into view */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } }), { threshold: .35 });
  $$(".how li").forEach(li => { li.classList.add("wait"); io.observe(li); });

  /* order */
  let langs = new Set(["English"]);
  function order() {
    const d = byId($("#odesign").value), p = P.plans.find(x => x.id === $("#oplan").value), one = p.id === P.plans[0].id;
    langs = new Set([...langs].filter(l => d.langs.includes(l))); if (!langs.size) langs.add("English"); if (one && langs.size > 1) langs = new Set([[...langs].pop()]);
    $("#olangs").replaceChildren(...d.langs.map(l => { const b = el("button", { type: "button", textContent: l, onclick: () => { if (one) langs = new Set([l]); else if (langs.has(l)) { if (langs.size > 1) langs.delete(l); } else langs.add(l); order(); [...$("#olangs").children].find(x => x.textContent === l).focus(); } }); b.setAttribute("aria-pressed", langs.has(l)); return b; }));
    $("#olnote").textContent = one ? "Basic has one language." : "";
    const names = [$("#o1").value.trim(), $("#o2").value.trim()].filter(Boolean), dt = $("#odate").value, city = $("#ocity").value.trim();
    const day = dt && new Date(dt + "T00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const msg = ["Hello Prikenza, I would like to order a wedding invitation.", "", "Design: " + d.name, `Plan: ${p.id}, ${rupee(p.price)}`, "Languages: " + list(d.langs.filter(l => langs.has(l))), names.length && "Couple: " + names.join(" and "), day && "Wedding date: " + day, city && "City: " + city].filter(x => x || x === "").join("\n");
    $("#total").textContent = `${d.name}, ${rupee(p.price)}`; $("#msg").textContent = msg;
    $("#send").href = `https://wa.me/${P.whatsapp}?text=` + encodeURIComponent(msg);
  }
  $("#form").oninput = order; $("#form").onsubmit = e => e.preventDefault();
  $("#copy").onclick = () => copy($("#msg").textContent, $("#onote"), "Message copied.");

  $("#oplan").value = P.plans[1].id; mark(0); order();
  if (location.hash) addEventListener("load", () => jumpTo(location.hash.slice(1), true));
})();
