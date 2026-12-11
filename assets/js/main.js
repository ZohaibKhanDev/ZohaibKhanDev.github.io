/* =========================================================
   Shared site shell: layout, theme, transitions, animations
   ========================================================= */
(() => {
const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "";
const store = {
  get(k){ try { return localStorage.getItem(k) } catch(e){ return null } },
  set(k,v){ try { localStorage.setItem(k,v) } catch(e){} },
  sget(k){ try { return sessionStorage.getItem(k) } catch(e){ return null } },
  sset(k,v){ try { sessionStorage.setItem(k,v) } catch(e){} }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const I = {
  arrow:'<svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  diag:'<svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  sun:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
  search:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  menu:'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close:'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chev:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
  li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6 10-6"/></svg>',
  dl:'<svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M12 3v12M6 11l6 6 6-6M4 21h16"/></svg>',
  copy:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  share:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  card:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17c.8-1.8 2-2.6 3.5-2.6s2.7.8 3.5 2.6M15 10h3M15 14h3"/></svg>',
  pin:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s-8-6.5-8-12a8 8 0 0 1 16 0c0 5.5-8 12-8 12Z"/><circle cx="12" cy="10" r="3"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8L12 2Z"/></svg>',
  fork:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/></svg>',
  book:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>'
};

/* ---------------- helpers ---------------- */
let toastT;
function toast(msg, ok = true){
  const t = $("#toast"); t.querySelector("b").textContent = ok ? "✅" : "⚠️"; t.querySelector("span").textContent = msg;
  t.classList.toggle("bad", !ok); t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3600);
}
async function copy(text, label = "Copied to clipboard"){
  try { await navigator.clipboard.writeText(text); toast(label) }
  catch(e){ const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast(label) } catch(_) { toast("Couldn't copy. Please copy manually.", false) } ta.remove() }
}
function downloadVCard(){
  const v = ["BEGIN:VCARD","VERSION:3.0",`N:Imtiaz;Muhammad Zohaib;;;`,`FN:${S.name}`,`TITLE:${S.role}`,`EMAIL;TYPE=INTERNET:${S.email}`,`URL:${S.github}`,`URL:${S.linkedin}`,`ADR;TYPE=WORK:;;;;;;Pakistan`,`NOTE:Android Developer · Kotlin · Jetpack Compose · Firebase · AdMob`,"END:VCARD"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], {type:"text/vcard"})); a.download = "Zohaib-Imtiaz.vcf"; document.body.appendChild(a); a.click(); a.remove();
  toast("Contact card downloaded");
}
function downloadCV(){
  const a = document.createElement("a"); a.href = S.cv; a.download = "Zohaib-Imtiaz-Android-Developer-CV.pdf"; document.body.appendChild(a); a.click(); a.remove();
  toast("Downloading CV…");
}
async function share(){
  const data = {title: document.title, text: `${S.name}, ${S.role}`, url: location.href};
  if (navigator.share) { try { await navigator.share(data) } catch(e){} }
  else copy(location.href, "Link copied to clipboard");
}
function toggleTheme(){
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next; store.set("zk-theme", next);
  $$(".theme-btn").forEach(b => b.innerHTML = next === "light" ? I.moon : I.sun);
  toast(next === "light" ? "Light mode on" : "Dark mode on");
}
function go(url){
  const c = $("#curtain"); if (!c || matchMedia("(prefers-reduced-motion:reduce)").matches) { location.href = url; return }
  clearTimeout(c._t); c.style.display = ""; c.offsetWidth; c.classList.remove("reveal-out"); c.classList.add("cover"); setTimeout(() => location.href = url, 520);
}

/* project card markup (used on several pages) */
function projectCard(p, i = 0){
  const r = (window.REPOS || []).find(x => x.name === p.repo);
  return `<article class="card pr reveal tilt" data-id="${p.id}" data-cats="${p.cats.join(" ")}" style="transition-delay:${(i%3)*80}ms" tabindex="0" role="link" aria-label="${esc(p.n)} case study">
    <div class="pr-vis" style="--c:${p.c}"><span class="cat">${esc(window.CATS[p.cats[0]].replace(/^\S+\s/,""))}</span>${r ? `<span class="stars">★ ${r.stars}</span>` : ""}<span class="emoji">${p.e}</span></div>
    <div class="pr-b"><h3>${esc(p.n)}<span class="go">${I.diag}</span></h3><p>${esc(p.d)}</p><div class="tags">${p.t.slice(0,4).map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div></div></article>`;
}
function bindProjectCards(root = document){
  $$(".pr[data-id]", root).forEach(c => {
    if (c.dataset.bound) return; c.dataset.bound = 1;
    const open = () => go(`project.html?id=${c.dataset.id}`);
    c.addEventListener("click", open);
    c.addEventListener("keydown", e => { if (e.key === "Enter") open() });
  });
}

/* modal */
function openModal(html){
  const m = $("#modal"); $(".modal-body", m).innerHTML = html; m.classList.add("open"); document.body.style.overflow = "hidden";
  enhance(m); setTimeout(() => $(".modal-x", m).focus(), 50);
}
function closeModal(){ $("#modal").classList.remove("open"); document.body.style.overflow = "" }

/* send a message (contact / hire forms)
   Posts a normal HTML form to FormSubmit inside a hidden iframe. This works even
   when FormSubmit's AJAX API is down, needs no CORS, and keeps the visitor on the page. */
function sendMessage(d){
  return new Promise(resolve => {
    const name = "zk-send-" + Date.now();
    const frame = document.createElement("iframe");
    frame.name = name; frame.title = "send"; frame.style.display = "none";
    document.body.appendChild(frame);
    const f = document.createElement("form");
    f.method = "POST"; f.action = S.formEndpoint; f.target = name; f.style.display = "none";
    const first = String(d.name || "").trim().split(/\s+/)[0] || "there";
    const topic = ({"Freelance project":"your project", "Job opportunity":"the role", "Fix / improve my app":"improving your app"})[d.type] || "your message";
    const autoreply = `Hi ${first},

Thank you for getting in touch about ${topic}. I've received your message and will reply personally within 24 hours (usually much sooner).

While you wait, you're welcome to look through my work and case studies:
Portfolio: ${S.url}
GitHub: ${S.github}
LinkedIn: ${S.linkedin}

If it's urgent, just reply to this email.

Best regards,
${S.name}
Android Developer · Kotlin · Jetpack Compose · KMP
${S.email}`;
    const fields = Object.assign({
      _subject: `New enquiry: ${d.type || "Message"} from ${d.name}${d.company ? " (" + d.company + ")" : ""}`,
      _template: "table", _captcha: "false", _replyto: d.email || "",
      _autoresponse: autoreply
    }, d);
    Object.entries(fields).forEach(([k, v]) => { const i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = v == null ? "" : String(v); f.appendChild(i) });
    document.body.appendChild(f);
    let done = false;
    const finish = () => { if (done) return; done = true; resolve({ok:true}); setTimeout(() => { f.remove(); frame.remove() }, 60000) };
    frame.addEventListener("load", finish);
    // The message is already uploaded once the request starts; don't keep the visitor waiting on a slow reply.
    setTimeout(finish, 6000);
    try { f.submit() } catch(e){ done = true; resolve({ok:false, reason:"submit"}) }
  });
}
function mailtoFallback(d){
  const body = Object.entries(d).filter(([k]) => !k.startsWith("_")).map(([k,v]) => `${k[0].toUpperCase()+k.slice(1)}: ${v}`).join("\n");
  location.href = `mailto:${S.email}?subject=${encodeURIComponent(`[Portfolio] ${d.type || "Message"} from ${d.name}`)}&body=${encodeURIComponent(body)}`;
}
function validate(form){
  let ok = true;
  $$("[required]", form).forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.closest(".fld")?.classList.toggle("err", bad); if (bad) ok = false;
  });
  if (!ok) { const first = $(".fld.err input,.fld.err textarea", form); first && first.focus(); toast("Please fill in the highlighted fields.", false) }
  return ok;
}
/* wire a form: el = <form>, successEl shown on success */
function wireForm(form, successEl, extra = () => ({})){
  $$("input,textarea", form).forEach(f => f.addEventListener("input", () => f.closest(".fld")?.classList.remove("err")));
  form.addEventListener("submit", async e => {
    e.preventDefault(); if (!validate(form)) return;
    if (form._hp && form._hp.value) return; // honeypot
    const d = Object.assign(Object.fromEntries([...new FormData(form)].filter(([k]) => k !== "_hp")), extra());
    const btn = $("button[type=submit]", form), label = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = "Sending…";
    const r = await sendMessage(d);
    btn.disabled = false; btn.innerHTML = label;
    if (r.ok) {
      form.style.display = "none"; successEl.classList.add("show");
      $(".s-name", successEl) && ($(".s-name", successEl).textContent = d.name.split(" ")[0]);
      toast("Message sent! I'll reply soon."); form.reset();
    } else {
      toast("Couldn't send online. Opening your email app instead…", false);
      setTimeout(() => mailtoFallback(d), 900);
    }
  });
  successEl && $(".again", successEl)?.addEventListener("click", () => { successEl.classList.remove("show"); form.style.display = "" });
}

/* ---------------- shell markup ---------------- */
function buildShell(){
  const first = !store.sget("zk-visited"); store.sset("zk-visited", "1");
  const theme = document.documentElement.dataset.theme;
  const main = PAGES.filter(p => p.main), more = PAGES.filter(p => !p.main);
  const active = k => k === page || (page === "project" && k === "projects") ? "active" : "";
  const pre = `
  ${first ? `<div id="loader"><div class="ld"><div class="ld-logo">Z</div><div class="ld-bar"><i></i></div><small>LOADING PORTFOLIO</small></div></div>` : ""}
  <div id="curtain" class="cover" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <canvas id="bg" aria-hidden="true"></canvas><div class="noise"></div>
  <div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div>
  <div id="glow"></div><div id="cursor"></div><div id="progress"></div>
  <nav class="nav" id="nav" aria-label="Main">
    <a href="index.html" class="logo"><b>Z</b><span>Zohaib<span class="grad">.dev</span></span></a>
    <ul class="links">
      ${main.filter(p => p.key !== "contact").map(p => `<li><a href="${p.href}" class="${active(p.key)}">${p.label}</a></li>`).join("")}
      <li><button class="more" aria-haspopup="true">More ${I.chev.replace('<svg','<svg width="14" height="14"')}</button>
        <div class="drop">${more.map(p => `<a href="${p.href}" class="${active(p.key)}"><i>${p.icon}</i><div><b>${p.label}</b><span>${p.desc}</span></div></a>`).join("")}</div></li>
      <li><a href="contact.html" class="${active("contact")}">Contact</a></li>
    </ul>
    <button class="icon-btn cmd-btn" data-act="cmdk" aria-label="Search (Ctrl+K)" title="Search · Ctrl K">${I.search}</button>
    <button class="icon-btn theme-btn" data-act="theme" aria-label="Toggle theme" title="Toggle theme">${theme === "light" ? I.moon : I.sun}</button>
    <a href="contact.html" class="btn btn-p nav-cta magnetic">Hire Me</a>
    <button class="icon-btn burger" id="burger" aria-label="Open menu">${I.menu}</button>
  </nav>
  <div class="mnav" id="mnav">${PAGES.map((p,i) => `<a href="${p.href}" class="${active(p.key)}" style="transition-delay:${.1+i*.04}s"><span>${p.icon} ${p.label}</span><small>${String(i+1).padStart(2,"0")}</small></a>`).join("")}
    <div style="display:flex;gap:10px;margin-top:28px;flex-wrap:wrap"><a class="btn btn-p" style="font:600 15px Inter;border:0;opacity:1;transform:none" href="contact.html">Hire Me</a><button class="btn btn-g" data-act="cv">${I.dl} CV</button><button class="btn btn-g" data-act="cmdk" aria-label="Search">${I.search}</button><button class="btn btn-g theme-btn" data-act="theme">${theme === "light" ? I.moon : I.sun}</button></div></div>`;
  document.body.insertAdjacentHTML("afterbegin", pre);

  const yr = new Date().getFullYear();
  const post = `
  <footer class="foot">
    <div class="wrap">
      <div class="foot-big grad">Let's build.</div>
      <div class="foot-grid">
        <div><a href="index.html" class="logo"><b>Z</b><span>Zohaib<span class="grad">.dev</span></span></a>
          <p>Android Developer crafting fast, stable and profitable Kotlin apps for companies and clients worldwide.</p>
          <div class="socials"><a class="soc" href="${S.github}" target="_blank" rel="noopener" aria-label="GitHub">${I.gh}</a><a class="soc" href="${S.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${I.li}</a><a class="soc" href="mailto:${S.email}" aria-label="Email">${I.mail}</a><button class="soc" data-act="vcard" aria-label="Save contact card" title="Save contact card">${I.card}</button></div></div>
        <div><h4>Explore</h4>${PAGES.slice(0,6).map(p => `<a href="${p.href}">${p.label}</a>`).join("")}</div>
        <div><h4>More</h4>${PAGES.slice(6).map(p => `<a href="${p.href}">${p.label}</a>`).join("")}</div>
        <div><h4>Quick actions</h4>
          <button class="lnk" data-act="copy-email">📋 Copy email</button>
          <button class="lnk" data-act="cv">📄 Download CV</button>
          <button class="lnk" data-act="vcard">👤 Save contact card</button>
          <button class="lnk" data-act="share">🔗 Share this page</button>
          <button class="lnk" data-act="theme">🌓 Toggle theme</button>
          <button class="lnk" data-act="cmdk">⌘ Command menu</button></div>
      </div>
      <div class="foot-bot"><span>© ${yr} ${S.name}. All rights reserved.</span><span style="display:flex;align-items:center;gap:8px"><span class="dot"></span>Local time in Pakistan: <b class="clock" id="clock">--:--</b></span></div>
    </div>
  </footer>
  <button class="totop" id="totop" aria-label="Back to top"><svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="23"/></svg><span>↑</span></button>
  <div id="toast" role="status" aria-live="polite"><b>✅</b><span></span></div>
  <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="modal-box"><button class="icon-btn modal-x" data-act="close-modal" aria-label="Close">${I.close}</button><div class="modal-body"></div></div></div>
  <div class="cmdk" id="cmdk"><div class="cmdk-box"><input id="cmdkIn" placeholder="Search pages, projects & actions…" autocomplete="off" aria-label="Command search"><ul id="cmdkList" role="listbox"></ul><div class="cmdk-f"><span>↑↓ navigate</span><span>↵ open</span><span>esc close</span></div></div></div>`;
  document.body.insertAdjacentHTML("beforeend", post);
}

/* ---------------- command palette ---------------- */
function cmdItems(){
  const it = PAGES.map(p => ({i:p.icon, t:p.label, s:"Page", run:() => go(p.href)}));
  PROJECTS.forEach(p => it.push({i:p.e, t:p.n, s:"Project", run:() => go(`project.html?id=${p.id}`)}));
  it.push(
    {i:"📋", t:"Copy email address", s:"Action", run:() => copy(S.email, "Email copied")},
    {i:"📄", t:"Download CV (PDF)", s:"Action", run:downloadCV},
    {i:"👤", t:"Save contact card", s:"Action", run:downloadVCard},
    {i:"🌓", t:"Toggle light / dark theme", s:"Action", run:toggleTheme},
    {i:"🔗", t:"Share this page", s:"Action", run:share},
    {i:"🐙", t:"Open GitHub profile", s:"Link", run:() => window.open(S.github, "_blank", "noopener")},
    {i:"💼", t:"Open LinkedIn profile", s:"Link", run:() => window.open(S.linkedin, "_blank", "noopener")},
    {i:"✉️", t:"Write an email", s:"Link", run:() => location.href = `mailto:${S.email}`}
  );
  return it;
}
function initCmdk(){
  const box = $("#cmdk"), inp = $("#cmdkIn"), list = $("#cmdkList"), all = cmdItems(); let sel = 0, shown = [];
  const render = () => {
    const q = inp.value.trim().toLowerCase();
    shown = all.filter(x => !q || (x.t + " " + x.s).toLowerCase().includes(q)).slice(0, 30); sel = Math.min(sel, Math.max(shown.length - 1, 0));
    list.innerHTML = shown.length ? shown.map((x,i) => `<li role="option" class="${i===sel?"sel":""}" data-i="${i}"><i>${x.i}</i>${esc(x.t)}<small>${x.s}</small></li>`).join("") : `<li style="cursor:default;color:var(--dim)">No results for “${esc(inp.value)}”</li>`;
  };
  const open = () => { $("#mnav").classList.remove("open"); $("#burger").innerHTML = I.menu; document.body.style.overflow = ""; box.classList.add("open"); inp.value = ""; sel = 0; render(); setTimeout(() => inp.focus(), 30) };
  const close = () => box.classList.remove("open");
  const run = i => { const x = shown[i]; if (!x) return; close(); x.run() };
  inp.addEventListener("input", () => { sel = 0; render() });
  inp.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); list.children[sel]?.scrollIntoView({block:"nearest"}) }
    if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); list.children[sel]?.scrollIntoView({block:"nearest"}) }
    if (e.key === "Enter") run(sel);
  });
  list.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); li && run(+li.dataset.i) });
  box.addEventListener("click", e => { if (e.target === box) close() });
  addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); box.classList.contains("open") ? close() : open() }
    else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open() }
    if (e.key === "Escape") { close(); closeModal(); $("#mnav").classList.remove("open"); $("#burger").innerHTML = I.menu }
  });
  window.ZK.openCmdk = open;
}

/* ---------------- animations & interactions ---------------- */
function splitText(){
  $$(".split:not([data-split])").forEach(el => {
    el.dataset.split = 1;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return }
          const s = document.createElement("span"); s.className = "w"; s.innerHTML = `<span>${esc(w)}</span>`; frag.appendChild(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains("w")) {
        if (c.classList.contains("grad")) { const s = document.createElement("span"); s.className = "w"; c.replaceWith(s); const inner = document.createElement("span"); inner.appendChild(c); s.appendChild(inner) }
        else walk(c);
      }
    });
    walk(el);
    $$(".w>span", el).forEach((s,i) => s.style.transitionDelay = (i * 0.06) + "s");
  });
}
function count(el){
  if (el.dataset.done) return; el.dataset.done = 1;
  const n = +el.dataset.count, suf = el.dataset.suffix || "", pre = el.dataset.prefix || ""; let s = null;
  const f = ts => { s ??= ts; const p = Math.min((ts - s) / 1600, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(n * e) + suf; p < 1 && requestAnimationFrame(f) };
  requestAnimationFrame(f); setTimeout(() => el.textContent = pre + el.dataset.count + suf, 1700);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add("in"); io.unobserve(t);
  if (t.matches("[data-count]")) count(t); $$("[data-count]", t).forEach(count);
  $$(".bar i[data-w]", t).forEach(b => b.style.width = b.dataset.w + "%");
  $$(".ringp .fg[data-v]", t).forEach(c => c.style.strokeDashoffset = 264 - 264 * c.dataset.v / 100);
}), {threshold:.12, rootMargin:"0px 0px -40px 0px"});

function enhance(root = document){
  splitText();
  $$(".reveal:not(.in),.split:not(.in),[data-count]", root).forEach(el => io.observe(el));
  $$(".card:not([data-spot])", root).forEach(c => { c.dataset.spot = 1; c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px") }) });
  if (matchMedia("(hover:hover)").matches) {
    $$(".magnetic:not([data-mag])", root).forEach(b => { b.dataset.mag = 1; b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)` }); b.addEventListener("mouseleave", () => b.style.transform = "") });
    $$(".tilt:not([data-tilt])", root).forEach(c => { c.dataset.tilt = 1; c.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5; c.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)` }); c.addEventListener("mouseleave", () => c.style.transform = "") });
  }
  bindProjectCards(root);
}

function initInteractions(){
  // actions
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-act]");
    if (a) {
      const act = a.dataset.act;
      ({theme:toggleTheme, cmdk:() => window.ZK.openCmdk(), cv:downloadCV, vcard:downloadVCard, share, "copy-email":() => copy(S.email, "Email copied: " + S.email), "close-modal":closeModal})[act]?.();
    }
    // ripple
    const b = e.target.closest(".btn");
    if (b) { const r = b.getBoundingClientRect(), s = document.createElement("span"), d = Math.max(r.width, r.height); s.className = "ripple"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`; b.appendChild(s); setTimeout(() => s.remove(), 600) }
    // page transition for internal links
    const l = e.target.closest("a[href]");
    if (l && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && l.target !== "_blank" && !l.hasAttribute("download")) {
      const href = l.getAttribute("href");
      if (/^[\w-]+\.html/.test(href) && href.split("#")[0] !== location.pathname.split("/").pop()) { e.preventDefault(); $("#mnav").classList.remove("open"); go(href) }
    }
  });
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal() });
  $("#burger").addEventListener("click", () => { const m = $("#mnav"), o = m.classList.toggle("open"); $("#burger").innerHTML = o ? I.close : I.menu; document.body.style.overflow = o ? "hidden" : "" });
  $("#totop").addEventListener("click", () => scrollTo({top:0, behavior:"smooth"}));

  // scroll: progress, nav hide/show, to-top ring
  let lastY = 0; const ring = $("#totop circle");
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? y / h : 0;
    $("#progress").style.width = p * 100 + "%";
    const nav = $("#nav"); nav.classList.toggle("scrolled", y > 40); nav.classList.toggle("hidden", y > 400 && y > lastY && !$("#mnav").classList.contains("open")); lastY = y;
    $("#totop").classList.toggle("show", y > 600); ring.style.strokeDashoffset = 145 - 145 * p;
    document.dispatchEvent(new CustomEvent("zk:scroll", {detail:y}));
  };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();

  // cursor + glow
  const cur = $("#cursor"), glow = $("#glow"); let mx = innerWidth/2, my = innerHeight/2, gx = mx, gy = my;
  window.ZK.mouse = {x:mx, y:my};
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; window.ZK.mouse.x = mx; window.ZK.mouse.y = my; cur.style.left = mx + "px"; cur.style.top = my + "px" });
  (function g(){ gx += (mx-gx)*.08; gy += (my-gy)*.08; glow.style.left = gx + "px"; glow.style.top = gy + "px"; requestAnimationFrame(g) })();
  document.addEventListener("mouseover", e => cur.classList.toggle("big", !!e.target.closest("a,button,.tag,label,.pr,.svc,select,.opt")));

  // clock
  const tick = () => { try { $("#clock").textContent = new Date().toLocaleTimeString("en-GB", {timeZone:S.timezone, hour:"2-digit", minute:"2-digit", second:"2-digit"}) } catch(e){} };
  tick(); setInterval(tick, 1000);
}

function initParticles(){
  const cv = $("#bg"), ctx = cv.getContext("2d"); let W, H, pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
  const N = innerWidth < 700 ? 34 : 70;
  const size = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr };
  size(); addEventListener("resize", size);
  for (let i = 0; i < N; i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35*dpr, vy:(Math.random()-.5)*.35*dpr});
  const D = 140 * dpr; let running = true;
  document.addEventListener("visibilitychange", () => { running = !document.hidden; running && requestAnimationFrame(draw) });
  function draw(){
    if (!running) return;
    const light = document.documentElement.dataset.theme === "light";
    const dotC = light ? "rgba(15,157,88,.45)" : "rgba(61,220,132,.55)", lineC = light ? "15,23,42" : "34,211,238";
    ctx.clearRect(0,0,W,H); const m = {x:window.ZK.mouse.x*dpr, y:window.ZK.mouse.y*dpr};
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x-m.x, dy = p.y-m.y, dd = Math.hypot(dx,dy) || 1; if (dd < D*1.2) { p.x += dx/dd*.8; p.y += dy/dd*.8 }
      ctx.fillStyle = dotC; ctx.beginPath(); ctx.arc(p.x, p.y, 1.4*dpr, 0, 7); ctx.fill();
    }
    for (let i = 0; i < N; i++) for (let j = i+1; j < N; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x-b.x, a.y-b.y);
      if (d < D) { ctx.strokeStyle = `rgba(${lineC},${(1-d/D)*(light?.12:.18)})`; ctx.lineWidth = dpr*.8; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke() }
    }
    requestAnimationFrame(draw);
  }
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(draw);
}

/* ---------------- boot ---------------- */
window.ZK = {I, esc, toast, copy, share, go, openModal, closeModal, projectCard, bindProjectCards, enhance, wireForm, downloadCV, downloadVCard, store, $, $$};
buildShell();
initInteractions();
initCmdk();
initParticles();
enhance();
const lift = () => { const c = $("#curtain"); c.classList.add("reveal-out"); c.classList.remove("cover"); clearTimeout(c._t); c._t = setTimeout(() => c.style.display = "none", 800); const l = $("#loader"); if (l) { l.classList.add("done"); setTimeout(() => l.remove(), 800) } };
if ($("#loader")) { addEventListener("load", () => setTimeout(lift, 700)); setTimeout(lift, 2500) } else setTimeout(lift, 60);
addEventListener("pageshow", e => { if (e.persisted) lift() });
})();
