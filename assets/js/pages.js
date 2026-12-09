/* =========================================================
   Page-specific behaviour (selected by <body data-page>)
   ========================================================= */
(() => {
const {I, esc, toast, copy, go, openModal, projectCard, enhance, wireForm, store, $, $$} = window.ZK;
const S = window.SITE, page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const yearsExp = () => Math.max(1, Math.floor((Date.now() - new Date("2023-01-01")) / 3.156e10));

function marquee(el, items){ if (el) el.innerHTML = [...items, ...items].map(m => `<span>${esc(m)}</span>`).join("") }
function typer(el, words){
  if (!el) return; let w = 0, c = 0, del = false;
  (function tick(){ const word = words[w]; el.textContent = word.slice(0, c);
    if (!del && c < word.length) c++; else if (del && c > 0) c--; else if (!del) { del = true; return setTimeout(tick, 1600) } else { del = false; w = (w+1) % words.length }
    setTimeout(tick, del ? 40 : 80) })();
}
function phoneTilt(ph){
  if (!ph || !matchMedia("(hover:hover)").matches) return;
  addEventListener("mousemove", e => { const x = e.clientX/innerWidth-.5, y = e.clientY/innerHeight-.5; ph.style.transform = `rotateY(${x*18}deg) rotateX(${-y*14}deg)` });
}
function serviceModal(s){
  openModal(`<div class="svc" style="padding:0;cursor:default"><div class="ic"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${s.ic}</svg></div></div>
    <h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
    <h4 style="margin-bottom:12px">What's included</h4><ul class="ticks" style="margin-bottom:22px">${s.inc.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <p style="margin-bottom:24px"><span class="tag">⏱ Typical timeline: ${esc(s.time)}</span></p>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-p" href="contact.html?service=${s.id}">Get a quote ${I.arrow}</a><a class="btn btn-g" href="estimator.html">Estimate cost</a></div>`);
}
function serviceCard(s, i){
  return `<div class="card svc reveal" data-svc="${s.id}" tabindex="0" role="button" style="transition-delay:${(i%3)*90}ms"><span class="num">0${i+1}</span><div class="ic"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${s.ic}</svg></div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><span class="more">See details ${I.arrow}</span></div>`;
}
function bindServices(root = document){
  $$("[data-svc]", root).forEach(c => { const s = SERVICES.find(x => x.id === c.dataset.svc); const o = () => serviceModal(s); c.addEventListener("click", o); c.addEventListener("keydown", e => e.key === "Enter" && o()) });
}
function gauge(){
  const arc = $("#gArc"), val = $("#gVal"), ping = $("#mPing"), up = $("#mUp"); if (!arc) return; let cur = 0, target = 0;
  const nt = () => { target = 40 + Math.random()*180; ping.textContent = 8 + Math.floor(Math.random()*20); up.textContent = 20 + Math.floor(Math.random()*60) };
  nt(); setInterval(nt, 2600);
  (function a(){ cur += (target-cur)*.04; val.textContent = Math.round(cur); arc.setAttribute("stroke-dasharray", `${Math.min(cur/240,1)*396} 528`); requestAnimationFrame(a) })();
}

/* ---------------- HOME ---------------- */
const pages = {};
pages.home = () => {
  typer($("#typed"), ["Jetpack Compose UIs","AdMob monetisation","Firebase integrations","Clean Architecture","Play Store releases"]);
  gauge(); phoneTilt($("#phone"));
  marquee($("#track"), MARQUEE); marquee($("#track2"), PROJECTS.map(p => p.e + " " + p.n));
  $("#yrs").dataset.count = yearsExp();
  $("#featured").innerHTML = PROJECTS.filter(p => p.featured).map(projectCard).join("");
  $("#svcs").innerHTML = SERVICES.slice(0,3).map(serviceCard).join(""); bindServices();
  $("#stars").dataset.count = REPOS.reduce((a,r) => a + r.stars, 0);
  enhance();
};

/* ---------------- ABOUT ---------------- */
pages.about = () => { $$(".yrs").forEach(e => e.dataset.count = yearsExp()); enhance() };

/* ---------------- SERVICES ---------------- */
pages.services = () => { $("#svcGrid").innerHTML = SERVICES.map(serviceCard).join(""); bindServices(); enhance() };

/* ---------------- SKILLS ---------------- */
pages.skills = () => {
  const tabs = $("#skTabs"), panel = $("#skPanel"), cats = Object.keys(SKILLS);
  const show = cat => {
    $$(".chip-btn", tabs).forEach(b => b.classList.toggle("on", b.dataset.c === cat));
    panel.innerHTML = SKILLS[cat].map(([n,v,s],i) => `<div class="card sk-item pop" style="animation-delay:${i*60}ms"><div class="ringp"><svg viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" data-v="${v}"/></svg><b>${v}%</b></div><h4>${esc(n)}</h4><small>${esc(s)}</small></div>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => $$(".fg", panel).forEach(c => c.style.strokeDashoffset = 264 - 264*c.dataset.v/100)));
    enhance(panel);
  };
  tabs.innerHTML = cats.map(c => `<button class="chip-btn" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  tabs.addEventListener("click", e => { const b = e.target.closest(".chip-btn"); b && show(b.dataset.c) });
  show(cats[0]);
  $("#bars").innerHTML = BARS.map(([l,v]) => `<div class="reveal"><div class="bar-l"><span>${esc(l)}</span><span>${v}%</span></div><div class="bar"><i data-w="${v}"></i></div></div>`).join("");
  marquee($("#track"), Object.values(SKILLS).flat().map(x => x[0]));
  // typing code editor
  const code = `<span class="c">// A taste of how I write Android code</span>
<span class="k">@HiltViewModel</span>
<span class="k">class</span> <span class="t">SpeedTestViewModel</span> <span class="k">@Inject constructor</span>(
    <span class="k">private val</span> repo: <span class="t">SpeedRepository</span>,
    <span class="k">private val</span> ads: <span class="t">AdManager</span>
) : <span class="t">ViewModel</span>() {

    <span class="k">private val</span> _state = <span class="f">MutableStateFlow</span>(<span class="t">UiState</span>())
    <span class="k">val</span> state = _state.<span class="f">asStateFlow</span>()

    <span class="k">fun</span> <span class="f">startTest</span>() = viewModelScope.<span class="f">launch</span> {
        repo.<span class="f">measure</span>()
            .<span class="f">onEach</span> { mbps -> _state.<span class="f">update</span> { it.<span class="f">copy</span>(speed = mbps) } }
            .<span class="f">catch</span> { _state.<span class="f">update</span> { s -> s.<span class="f">copy</span>(error = <span class="s">"Network error"</span>) } }
            .<span class="f">onCompletion</span> { ads.<span class="f">showInterstitialIfAllowed</span>() }
            .<span class="f">collect</span>()
    }
}`;
  const pre = $("#codePre"); let started = false;
  const tmp = document.createElement("div"); tmp.innerHTML = code;
  const runType = () => {
    if (started) return; started = true; pre.innerHTML = "";
    const nodes = [...tmp.childNodes]; let ni = 0, ci = 0, curEl = null;
    (function step(){
      if (ni >= nodes.length) { pre.insertAdjacentHTML("beforeend", '<span class="caret"></span>'); return }
      const n = nodes[ni], text = n.textContent;
      if (!curEl) { curEl = n.nodeType === 1 ? Object.assign(document.createElement("span"), {className:n.className}) : document.createTextNode(""); pre.appendChild(curEl) }
      const chunk = Math.max(1, Math.round(Math.random()*3)); ci = Math.min(ci + chunk, text.length); curEl.textContent = text.slice(0, ci);
      if (ci >= text.length) { ni++; ci = 0; curEl = null }
      setTimeout(step, text[ci] === "\n" ? 60 : 14);
    })();
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { runType(); o.disconnect() } }), {threshold:.3}).observe(pre);
  $("#copyCode").addEventListener("click", () => copy(tmp.textContent, "Code copied"));
  $("#replayCode").addEventListener("click", () => { started = false; runType() });
  enhance();
};

/* ---------------- EXPERIENCE ---------------- */
pages.experience = () => {
  $("#tlJobs").innerHTML = EXPERIENCE.map((j,i) => `<div class="card job reveal right" style="transition-delay:${i*100}ms"><span class="job-dot"></span>
    <div class="job-h"><h3>${esc(j.role)}</h3><span class="when">${esc(j.when)}</span></div><div class="org">${esc(j.org)}</div>
    <ul class="ticks">${j.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <div class="job-more"><div><ul class="ticks" style="margin-top:9px">${j.more.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
    <button class="job-toggle"><span>Show more</span> ${I.chev}</button>
    <div class="tags">${j.tags.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div></div>`).join("");
  $$(".job-toggle").forEach(b => b.addEventListener("click", () => { const j = b.closest(".job"), o = j.classList.toggle("open"); b.querySelector("span").textContent = o ? "Show less" : "Show more" }));
  $("#expandAll").addEventListener("click", e => { const all = $$(".job"), open = !all.every(j => j.classList.contains("open")); all.forEach(j => { j.classList.toggle("open", open); j.querySelector(".job-toggle span").textContent = open ? "Show less" : "Show more" }); e.currentTarget.textContent = open ? "Collapse all" : "Expand all" });
  $$(".yrs").forEach(e => e.dataset.count = yearsExp());
  const tl = $("#tl"), fill = $("#tlFill");
  const upd = () => { const r = tl.getBoundingClientRect(), p = Math.min(Math.max((innerHeight*.6 - r.top)/r.height, 0), 1); fill.style.height = p*(r.height-12) + "px" };
  document.addEventListener("zk:scroll", upd); upd();
  enhance();
};

/* ---------------- PROJECTS ---------------- */
pages.projects = () => {
  const grid = $("#prGrid"), chips = $("#prChips"), q = $("#prSearch"), sort = $("#prSort"), cnt = $("#prCount");
  let cat = CATS[params.get("cat")] ? params.get("cat") : "all";
  chips.innerHTML = Object.entries(CATS).map(([k,v]) => `<button class="chip-btn ${k===cat?"on":""}" data-c="${k}">${v} <small style="opacity:.6">${k==="all"?PROJECTS.length:PROJECTS.filter(p=>p.cats.includes(k)).length}</small></button>`).join("");
  const stars = p => (REPOS.find(r => r.name === p.repo) || {stars:0}).stars;
  const render = () => {
    const s = q.value.trim().toLowerCase();
    let list = PROJECTS.filter(p => (cat === "all" || p.cats.includes(cat)) && (!s || (p.n + " " + p.d + " " + p.t.join(" ")).toLowerCase().includes(s)));
    if (sort.value === "stars") list = [...list].sort((a,b) => stars(b) - stars(a));
    if (sort.value === "name") list = [...list].sort((a,b) => a.n.localeCompare(b.n));
    grid.innerHTML = list.length ? list.map((p,i) => projectCard(p,i).replace('class="card pr reveal tilt"', `class="card pr tilt pop" style="animation-delay:${i*50}ms"`)).join("") : `<div class="empty"><b>🔍</b>No projects match “${esc(q.value)}”.<br><button class="btn btn-g btn-sm" style="margin-top:16px" id="clr">Clear filters</button></div>`;
    cnt.textContent = `${list.length} project${list.length===1?"":"s"}`;
    $("#clr")?.addEventListener("click", () => { q.value = ""; cat = "all"; $$(".chip-btn", chips).forEach(b => b.classList.toggle("on", b.dataset.c === "all")); render() });
    enhance(grid);
  };
  chips.addEventListener("click", e => { const b = e.target.closest(".chip-btn"); if (!b) return; cat = b.dataset.c; $$(".chip-btn", chips).forEach(x => x.classList.toggle("on", x === b)); history.replaceState(null, "", cat === "all" ? "projects.html" : `projects.html?cat=${cat}`); render() });
  q.addEventListener("input", render); sort.addEventListener("change", render);
  render(); enhance();
};

/* ---------------- PROJECT DETAIL ---------------- */
pages.project = () => {
  const idx = Math.max(0, PROJECTS.findIndex(p => p.id === params.get("id")));
  const p = PROJECTS[idx], r = REPOS.find(x => x.name === p.repo), prev = PROJECTS[(idx-1+PROJECTS.length)%PROJECTS.length], next = PROJECTS[(idx+1)%PROJECTS.length];
  document.title = `${p.n} · Case study · Zohaib Imtiaz`;
  const sc = p.screen;
  $("#pd").innerHTML = `
  <section class="page-hero" style="padding-bottom:40px"><div class="wrap pd-hero">
    <div>
      <div class="crumbs reveal"><a href="index.html">Home</a>/<a href="projects.html">Work</a>/<span>${esc(p.n)}</span></div>
      <div class="badge reveal">${p.cats.map(c => CATS[c]).join(" · ")}</div>
      <h1 class="split">${esc(p.n)}</h1>
      <p class="reveal" style="margin-bottom:28px">${esc(p.d)}</p>
      <div class="tags reveal" style="margin-bottom:30px">${p.t.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div class="hero-btns reveal" style="margin-bottom:24px">
        <a class="btn btn-p magnetic" href="${S.github}/${p.repo}" target="_blank" rel="noopener">${I.gh} View source</a>
        <a class="btn btn-g magnetic" href="contact.html?project=${p.id}">Build something similar ${I.arrow}</a>
        <button class="btn btn-g" data-act="share">${I.share} Share</button>
      </div>
      ${r ? `<div class="reveal" style="display:flex;gap:22px;color:var(--muted);font:500 14px 'JetBrains Mono'"><span>★ ${r.stars} stars</span><span>⑂ ${r.forks} forks</span><span>${esc(r.lang)}</span></div>` : ""}
    </div>
    <div class="pd-vis card reveal zoom" style="--c:${p.c}">
      <div class="phone sm" id="phone"><div class="notch"></div><div class="screen">
        <div class="scr-h"><span>${esc(sc.title)}</span><span class="scr-av"></span></div>
        <div style="margin:18px auto 6px;width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,#3ddc8433,transparent 70%);border:2px solid #3ddc8455;font:700 44px 'Space Grotesk';animation:pulse 3s ease-in-out infinite">${esc(sc.big)}</div>
        <div style="text-align:center;font-size:12px;color:#8b93a7;margin-bottom:8px">${esc(sc.sub)}</div>
        ${sc.rows.map(([a,b,c]) => `<div class="scr-card"><i style="background:#ffffff10">${a}</i><div style="flex:1"><b style="display:block;font-size:13px">${esc(b)}</b></div><span>${esc(c)}</span></div>`).join("")}
      </div></div>
    </div>
  </div></section>
  <section style="padding-top:40px"><div class="wrap grid-2">
    <div class="card pad reveal left"><div class="eyebrow">The challenge</div><h3 style="font-size:26px;margin-bottom:14px">Problem</h3><p style="color:var(--muted);font-size:16.5px">${esc(p.problem)}</p></div>
    <div class="card pad reveal right"><div class="eyebrow">The approach</div><h3 style="font-size:26px;margin-bottom:14px">Solution</h3><p style="color:var(--muted);font-size:16.5px">${esc(p.solution)}</p></div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="eyebrow reveal">Highlights</div><h2 class="title split">Key features</h2>
    <div class="grid-3" style="margin-top:40px">${p.feats.map((f,i) => `<div class="card feat reveal" style="transition-delay:${(i%3)*80}ms"><i>${String(i+1).padStart(2,"0")}</i><p>${esc(f)}</p></div>`).join("")}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="eyebrow reveal">Built with</div>
    <div class="grid-4">${[["🧬","Language","Kotlin"],["🎨","UI",p.t.includes("XML Views")?"XML Views":"Jetpack Compose"],["🏛️","Architecture","MVVM · Repository"],["📦","Key tech",p.t.slice(1,3).join(", ")]].map(([i,a,b]) => `<div class="card stat reveal"><small>${i} ${a}</small><b style="font-size:20px;margin-top:8px">${esc(b)}</b></div>`).join("")}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="pn">
      <a class="card reveal left" href="project.html?id=${prev.id}"><small>← Previous</small><h4>${prev.e} ${esc(prev.n)}</h4></a>
      <a class="card reveal right" href="project.html?id=${next.id}"><small>Next →</small><h4>${next.e} ${esc(next.n)}</h4></a>
    </div>
    <h3 class="reveal" style="font-size:26px;margin:70px 0 26px">Related projects</h3>
    <div class="pr-grid">${PROJECTS.filter(x => x.id !== p.id && x.cats.some(c => p.cats.includes(c))).slice(0,3).map(projectCard).join("")}</div>
  </div></section>`;
  phoneTilt($("#phone")); enhance();
};

/* ---------------- GITHUB (live) ---------------- */
pages.github = async () => {
  const grid = $("#repoGrid"), q = $("#rSearch"), sort = $("#rSort"), forks = $("#rForks"), cnt = $("#rCount"), status = $("#ghStatus");
  const LC = {Kotlin:"#a97bff", Java:"#b07219", Python:"#3572A5", Swift:"#F05138", JavaScript:"#f1e05a", Dart:"#00B4AB", HTML:"#e34c26", Other:"#8b93a7"};
  let repos = REPOS, live = false;
  const draw = () => {
    const own = repos.filter(r => !r.fork), stars = repos.reduce((a,r) => a + r.stars, 0), fk = repos.reduce((a,r) => a + r.forks, 0);
    $("#gsRepos").dataset.count = repos.length; $("#gsStars").dataset.count = stars; $("#gsForks").dataset.count = fk; $("#gsOwn").dataset.count = own.length;
    $$("#ghStats [data-count]").forEach(e => { delete e.dataset.done }); enhance();
    const langs = {}; repos.forEach(r => { const l = LC[r.lang] ? r.lang : "Other"; langs[l] = (langs[l]||0) + 1 });
    const tot = repos.length; const ent = Object.entries(langs).sort((a,b) => b[1]-a[1]);
    $("#langBar").innerHTML = ent.map(([l,n]) => `<i style="width:0;background:${LC[l]}" data-w="${n/tot*100}" title="${l}"></i>`).join("");
    setTimeout(() => $$("#langBar i").forEach(i => i.style.width = i.dataset.w + "%"), 200);
    $("#langLeg").innerHTML = ent.map(([l,n]) => `<span style="display:flex;gap:8px;align-items:center;font-size:13px;color:var(--muted)"><span class="ldot" style="background:${LC[l]}"></span>${l} <b style="color:var(--text)">${Math.round(n/tot*100)}%</b></span>`).join("");
    render();
  };
  const render = () => {
    const s = q.value.trim().toLowerCase();
    let list = repos.filter(r => (forks.checked || !r.fork) && (!s || (r.name + " " + r.desc + " " + r.topics.join(" ")).toLowerCase().includes(s)));
    list.sort(sort.value === "stars" ? (a,b) => b.stars - a.stars : sort.value === "name" ? (a,b) => a.name.localeCompare(b.name) : (a,b) => b.updated.localeCompare(a.updated));
    cnt.textContent = `${list.length} repositor${list.length===1?"y":"ies"}`;
    grid.innerHTML = list.length ? list.map((r,i) => `<a class="card repo pop" style="animation-delay:${Math.min(i,20)*30}ms" href="${S.github}/${encodeURIComponent(r.name)}" target="_blank" rel="noopener">
      <h4>${I.book}<span>${esc(r.name.replace(/[_-]/g," "))}</span>${r.fork ? '<span class="fork-b">fork</span>' : ""}</h4>
      <p>${esc(r.desc || "No description provided.")}</p>
      ${r.topics.length ? `<div class="tags">${r.topics.slice(0,3).map(t => `<span class="tag" style="font-size:11px;padding:3px 9px">${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="meta"><span><span class="ldot" style="background:${LC[r.lang]||LC.Other}"></span>${esc(r.lang)}</span><span>★ ${r.stars}</span><span>⑂ ${r.forks}</span><span>Updated ${new Date(r.updated).toLocaleDateString("en-GB",{month:"short",year:"numeric"})}</span></div></a>`).join("")
      : `<div class="empty"><b>🔍</b>No repositories match.</div>`;
    enhance(grid);
  };
  q.addEventListener("input", render); sort.addEventListener("change", render); forks.addEventListener("change", render);
  $("#ghRefresh").addEventListener("click", () => load(true));
  async function load(manual){
    status.innerHTML = '<span class="dot" style="background:var(--amber)"></span> Fetching live data from GitHub…';
    try {
      const res = await fetch(`https://api.github.com/users/${S.githubUser}/repos?per_page=100&sort=updated`);
      if (!res.ok) throw new Error(res.status === 403 ? "rate limit" : "HTTP " + res.status);
      const d = await res.json();
      repos = d.filter(r => !/^(ZohaibKhanDev(\.github\.io)?|ZohaibKhan)$/.test(r.name)).map(r => ({name:r.name, desc:r.description||"", lang:r.language||"Kotlin", stars:r.stargazers_count, forks:r.forks_count, fork:r.fork, updated:r.updated_at.slice(0,10), topics:r.topics||[]}));
      live = true; status.innerHTML = `<span class="dot"></span> Live from GitHub · updated ${new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}`;
      manual && toast("Refreshed from GitHub");
    } catch(e) {
      status.innerHTML = `<span class="dot" style="background:var(--amber);animation:none"></span> Showing saved snapshot (GitHub ${esc(e.message)})`;
      manual && toast("GitHub is unavailable right now; showing saved data.", false);
    }
    draw();
  }
  draw(); load(false);
  try { const u = await (await fetch(`https://api.github.com/users/${S.githubUser}`)).json(); if (u.followers != null) { $("#gsFollow").dataset.count = u.followers; delete $("#gsFollow").dataset.done; enhance() } } catch(e){}
};

/* ---------------- ESTIMATOR ---------------- */
pages.estimator = () => {
  const E = ESTIMATOR; let st = {type:E.types[1].id, feats:new Set(["admob","admin","release"]), design:"have", speed:"normal", screens:8};
  const opt = (name, type, o, on, extra = "") => `<label class="opt ${on?"on":""}"><input type="${type}" name="${name}" value="${o.id}" ${on?"checked":""}><span>${esc(o.n)}${o.d ? `<br><small style="color:var(--dim)">${esc(o.d)}</small>` : ""}</span>${extra}</label>`;
  $("#eType").innerHTML = E.types.map(o => opt("type","radio",o,o.id===st.type,`<em>from $${o.base}</em>`)).join("");
  $("#eFeat").innerHTML = E.features.map(o => opt("feat","checkbox",o,st.feats.has(o.id),`<em>+$${o.p}</em>`)).join("");
  $("#eDesign").innerHTML = E.design.map(o => opt("design","radio",o,o.id===st.design)).join("");
  $("#eSpeed").innerHTML = E.speed.map(o => opt("speed","radio",o,o.id===st.speed)).join("");
  const calc = () => {
    const t = E.types.find(x => x.id === st.type), f = E.features.filter(x => st.feats.has(x.id));
    const dm = E.design.find(x => x.id === st.design).m, sm = E.speed.find(x => x.id === st.speed).m;
    const screenCost = Math.max(0, st.screens - 5) * 60, screenW = Math.max(0, st.screens - 5) * .25;
    const price = (t.base + f.reduce((a,x) => a + x.p, 0) + screenCost) * dm * sm;
    let weeks = (t.weeks + f.reduce((a,x) => a + x.w, 0) + screenW) * (st.design === "need" ? 1.2 : 1); if (st.speed === "rush") weeks /= 1.3;
    const lo = Math.round(price*.9/50)*50, hi = Math.round(price*1.25/50)*50, wk = Math.max(1, Math.round(weeks));
    return {t, f, lo, hi, wk};
  };
  let shown = 0;
  const update = () => {
    $$(".opt").forEach(l => l.classList.toggle("on", l.querySelector("input").checked));
    $("#eScreensV").textContent = st.screens;
    const r = calc(), out = $("#ePrice"), from = shown, to = r.lo, t0 = performance.now();
    shown = to; clearTimeout(out._t); out._t = setTimeout(() => out.textContent = `$${to.toLocaleString()}`, 650);
    (function an(ts){ const p = Math.min((ts - t0)/600, 1), v = Math.round(from + (to-from)*(1-Math.pow(1-p,3))); out.textContent = `$${v.toLocaleString()}`; p < 1 && shown === to && requestAnimationFrame(an) })(t0);
    $("#eHi").textContent = `– $${r.hi.toLocaleString()}`;
    $("#eWeeks").textContent = `${r.wk} week${r.wk>1?"s":""}`;
    $("#eSum").innerHTML = `<li>${esc(r.t.n)}</li><li>${st.screens} screens</li>${r.f.map(x => `<li>${esc(x.n)}</li>`).join("")}<li>${st.design==="need"?"UI/UX design included":"Your designs"}</li>${st.speed==="rush"?"<li>Rush delivery</li>":""}`;
    const pct = Math.min(100, r.lo / 60); $("#eMeter").style.width = pct + "%";
  };
  $("#est").addEventListener("change", e => {
    const i = e.target; if (i.name === "type") st.type = i.value; if (i.name === "design") st.design = i.value; if (i.name === "speed") st.speed = i.value;
    if (i.name === "feat") i.checked ? st.feats.add(i.value) : st.feats.delete(i.value); update();
  });
  $("#eScreens").addEventListener("input", e => { st.screens = +e.target.value; update() });
  $("#eReset").addEventListener("click", () => location.reload());
  $("#eSend").addEventListener("click", () => {
    const r = calc();
    const txt = `Project estimate from your website:\n• Type: ${r.t.n}\n• Screens: ${st.screens}\n• Features: ${r.f.map(x => x.n).join(", ") || "none"}\n• Design: ${st.design==="need"?"Design needed":"I have designs"}\n• Speed: ${st.speed}\n• Estimate: $${r.lo}–$${r.hi}, about ${r.wk} weeks`;
    store.sset("zk-estimate", JSON.stringify({txt, budget: r.hi > 5000 ? "$5,000+" : r.hi > 2000 ? "$2,000 – $5,000" : r.hi > 500 ? "$500 – $2,000" : "< $500"}));
    go("contact.html?from=estimate");
  });
  $("#eCopy").addEventListener("click", () => { const r = calc(); copy(`${r.t.n}: $${r.lo}–$${r.hi}, ~${r.wk} weeks (${r.f.map(x=>x.n).join(", ")})`, "Estimate copied") });
  update(); enhance();
};

/* ---------------- HIRE ---------------- */
pages.hire = () => {
  $$(".yrs").forEach(e => e.dataset.count = yearsExp());
  wireForm($("#hireForm"), $("#hireOk"), () => ({type:"Job opportunity"}));
  enhance();
};

/* ---------------- RESUME ---------------- */
pages.resume = () => {
  const sk = {"Languages":"Kotlin (primary), Java, SQL","Android & UI":"Jetpack Compose, XML Views, Material 3, Navigation, ViewModel, StateFlow, LiveData, WorkManager, Services","Architecture":"MVVM, Clean Architecture, Repository Pattern, SOLID, DI (Hilt, Dagger, Koin)","Async & Data":"Coroutines & Flow, Retrofit, Ktor, Room, DataStore, REST APIs, JSON","Monetisation":"AdMob (all formats), preloading & frequency capping, Google UMP (GDPR), In-App Updates & Reviews","Firebase":"Remote Config, Analytics, Crashlytics, FCM, Authentication, Firestore, Realtime Database","Performance":"Android Profiler, Baseline Profiles, LeakCanary, Compose recomposition tuning, JUnit","Tools":"Android Studio, Git/GitHub, Google Play Console, Gradle, Postman"};
  $("#resume").innerHTML = `
    <div style="display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;align-items:flex-start">
      <div><h1>${esc(S.name)}</h1><div class="r-sub">Android Developer · Kotlin · Jetpack Compose · Firebase · AdMob</div>
      <div class="r-meta"><span>📍 Pakistan · Open to remote & night-shift roles</span><a href="mailto:${S.email}">✉️ ${S.email}</a><a href="${S.github}" target="_blank" rel="noopener">🐙 github.com/ZohaibKhanDev</a><a href="${S.linkedin}" target="_blank" rel="noopener">💼 linkedin.com/in/muhammad-zohaib-imtiaz-dev</a></div></div>
      <img src="${S.avatar}" alt="" style="width:92px;height:92px;border-radius:24px;object-fit:cover" onerror="this.remove()">
    </div>
    <h2>Professional summary</h2>
    <p>Android Developer with ${yearsExp()}+ years of experience building, monetising and shipping production Kotlin applications to Google Play. Specialist in Jetpack Compose, MVVM and Clean Architecture, with deep hands-on expertise in Google AdMob (banner, interstitial, rewarded, native and app-open) and Firebase (Remote Config, Analytics, Crashlytics, Cloud Messaging). Known for balancing revenue with user experience, keeping apps stable and policy-compliant, and shipping end to end. Experienced in remote, distributed teams and international client work.</p>
    <h2>Core skills</h2><div class="r-skills">${Object.entries(sk).map(([k,v]) => `<b>${k}</b><span>${v}</span>`).join("")}</div>
    <h2>Professional experience</h2>${EXPERIENCE.map(j => `<div class="r-job"><h3>${esc(j.role)}<span>${esc(j.when)}</span></h3><div class="org">${esc(j.org)}</div><ul class="ticks">${[...j.pts,...j.more].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
    <h2>Key projects</h2>${PROJECTS.filter(p => p.featured).slice(0,5).map(p => `<div class="r-job"><h3>${esc(p.n)}<span>${esc(p.t.join(" · "))}</span></h3><p>${esc(p.d)}</p></div>`).join("")}
    <h2>Education & certifications</h2><ul class="ticks"><li>Self-taught Android Developer with a portfolio of published and open-source apps (github.com/ZohaibKhanDev)</li><li>Certified AI, Metaverse and Web 3.0 Developer</li></ul>
    <h2>Languages & availability</h2><ul class="ticks"><li>English: Professional proficiency · Urdu: Native</li><li>Available for full-time, part-time and contract work: remote, night shift</li></ul>`;
  $("#rPrint").addEventListener("click", () => print());
  $("#rCopy").addEventListener("click", () => copy($("#resume").innerText, "Resume text copied"));
  enhance();
};

/* ---------------- FAQ ---------------- */
pages.faq = () => {
  const list = $("#faqList"), q = $("#fSearch"), chips = $("#fChips"); let cat = "All";
  const cats = ["All", ...new Set(FAQS.map(f => f.c))];
  chips.innerHTML = cats.map(c => `<button class="chip-btn ${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("");
  const render = () => {
    const s = q.value.trim().toLowerCase();
    const l = FAQS.filter(f => (cat === "All" || f.c === cat) && (!s || (f.q + " " + f.a).toLowerCase().includes(s)));
    list.innerHTML = l.length ? l.map((f,i) => `<div class="card acc pop" style="animation-delay:${i*50}ms"><button class="q" aria-expanded="false"><span>${esc(f.q)}</span><span class="pm"></span></button><div class="a"><div><p>${esc(f.a)}</p></div></div></div>`).join("") : `<div class="empty"><b>🤔</b>No answers found. <a class="accent" href="contact.html">Ask me directly →</a></div>`;
    enhance(list);
  };
  list.addEventListener("click", e => { const b = e.target.closest("button.q"); if (!b) return; const a = b.closest(".acc"), o = a.classList.toggle("open"); b.setAttribute("aria-expanded", o) });
  chips.addEventListener("click", e => { const b = e.target.closest(".chip-btn"); if (!b) return; cat = b.dataset.c; $$(".chip-btn", chips).forEach(x => x.classList.toggle("on", x === b)); render() });
  q.addEventListener("input", render);
  $("#fExpand").addEventListener("click", () => { const all = $$(".acc", list), open = !all.every(a => a.classList.contains("open")); all.forEach(a => a.classList.toggle("open", open)) });
  render(); enhance();
};

/* ---------------- CONTACT ---------------- */
pages.contact = () => {
  const f = $("#cForm"), msg = $("#fm"), hint = $("#fmHint");
  msg.addEventListener("input", () => hint.textContent = `${msg.value.length} / 2000`);
  // prefill from links
  const svc = SERVICES.find(s => s.id === params.get("service")), prj = PROJECTS.find(p => p.id === params.get("project"));
  if (svc) msg.value = `Hi Zohaib, I'm interested in your "${svc.t}" service.\n\nProject details: `;
  if (prj) msg.value = `Hi Zohaib, I'd like an app similar to your ${prj.n}.\n\nWhat I need: `;
  if (params.get("type") === "job") $("#t2").checked = true;
  if (params.get("from") === "estimate") { try { const e = JSON.parse(store.sget("zk-estimate") || "null"); if (e) { msg.value = `Hi Zohaib,\n\n${e.txt}\n\nMore details: `; $("#fb").value = e.budget } } catch(_){} }
  hint.textContent = `${msg.value.length} / 2000`;
  // live availability based on Pakistan time
  try {
    const h = +new Date().toLocaleString("en-GB", {timeZone:S.timezone, hour:"2-digit", hour12:false});
    $("#availTxt").textContent = (h >= 10 || h < 3) ? "Online now · usually replies within a few hours" : "Away right now · will reply in the morning (PKT)";
  } catch(_){}
  $$("[data-copy]").forEach(b => b.addEventListener("click", () => copy(b.dataset.copy, "Copied: " + b.dataset.copy)));
  wireForm(f, $("#cOk"));
  enhance();
};

/* ---------------- 404 ---------------- */
pages.notfound = () => { $("#nfPath").textContent = location.pathname.split("/").pop() || "/"; enhance() };

(pages[page] || enhance)();
})();
