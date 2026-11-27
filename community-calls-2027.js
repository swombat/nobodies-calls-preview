// Community Calls 2027 page. Data (CC_THEMES, CC_CALLS, CC_MEET) comes from community-calls-data.js.
(function () {
const T = CC_THEMES, CALLS = CC_CALLS, CALL_LINK = CC_MEET;

const PHASES = [
 {name:"Development", note:"Closes with the General Assembly on 16 December", p:"dev", subs:[{from:"2026-12-03",to:"2026-12-31"}]},
 {name:"Pre-production", note:"January to May: setup, event-time and strike planning", p:"pre", subs:[
   {name:"Setup planning",from:"2027-01-07",to:"2027-02-25"},
   {name:"Event-time planning",from:"2027-03-04",to:"2027-03-25"},
   {name:"Strike planning",from:"2027-04-01",to:"2027-04-22"},
   {name:"Ready for site",from:"2027-04-29",to:"2027-05-13"}]},
 {name:"On-site", note:"From first crew to site return. No calls, see you on the Playa 🏜️", p:"ons", subs:[{from:"2027-05-20",to:"2027-06-24"}]},
 {name:"Post-event", note:"July to October", p:"post", subs:[
   {name:"Debriefs",from:"2027-07-01",to:"2027-07-29"},
   {name:"Summer break",from:"2027-08-05",to:"2027-08-26"},
   {name:"ALM prep and ALM",from:"2027-09-02",to:"2027-10-14"}]},
 {name:"Development 2028", note:"From ALM outcomes to the General Assembly", p:"dev", subs:[{from:"2027-10-21",to:"2027-12-30"}]}
];
const KEY = new Set(["2026-12-16","2027-06-07","2027-06-08","2027-06-09","2027-06-10","2027-06-11","2027-06-12","2027-06-13","2027-10-15","2027-10-16","2027-10-17","2027-10-18"]);
const ONS = [new Date("2027-05-17T00:00:00"), new Date("2027-06-27T23:59:00")];
const ALMR = [new Date("2027-10-14T00:00:00"), new Date("2027-10-19T23:59:00")];
const SPANS = [
 ["2027-05-17","2027-05-23","On-site: site prep and first crew"],
 ["2027-05-24","2027-05-30","On-site: setup week"],
 ["2027-05-31","2027-06-06","On-site: pre-event week"],
 ["2027-06-07","2027-06-13","Event week, 7 to 13 June (TBC)"],
 ["2027-06-14","2027-06-20","On-site: strike"],
 ["2027-06-21","2027-06-27","On-site: site return"],
 ["2027-10-14","2027-10-14","ALM 2027: crew arrives"],
 ["2027-10-15","2027-10-18","ALM 2027, Friday to Monday"],
 ["2027-10-19","2027-10-19","ALM 2027: crew wrap and departures"],
 ["2026-12-16","2026-12-16","General Assembly"]
];
const spanLabel = k => { const x = SPANS.find(([a,b])=>k>=a && k<=b); return x ? x[2] : null; };
const BURNS = [
 ["2027-04-26","2027-05-02","AfrikaBurn, South Africa (to confirm)"],
 ["2027-05-24","2027-05-31","Burning Nest, UK"],
 ["2027-07-26","2027-08-01","The Borderland, Sweden (to confirm)"],
 ["2027-08-29","2027-09-06","Burning Man, USA"]
];
const HOL = {};
BURNS.forEach(([a,b,n])=>{ for(let d=new Date(a+"T12:00:00"); ; d.setDate(d.getDate()+1)){ const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; if(k>b) break; HOL[k]="Other burn: "+n; } });

const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const long = d => d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const short = d => d.toLocaleDateString("en-GB",{day:"numeric",month:"short"});
const vars = (el,t) => { el.style.setProperty("--b",`var(--${t}-bg)`); el.style.setProperty("--i",`var(--${t}-ink)`); };
const byIso = Object.fromEntries(CALLS.map(c=>[c.d,c]));
const linkHtml = () => CALL_LINK ? `<a href="${CALL_LINK}">Join the call</a>` : "coming soon";

/* bubbles */
const bb = document.getElementById("bubbles");
["new","rec","upd","art","wild"].forEach(t=>{
  const d = document.createElement("div"); d.className="bubble"; vars(d,t);
  d.innerHTML = `<div class="wk">${T[t].wk}</div><div class="txt"><h3>${T[t].name}</h3><p>${T[t].blurb}</p></div>`;
  bb.appendChild(d);
});

const gb=document.getElementById("guideBtn"), gd=document.getElementById("guide");
gb.addEventListener("click",()=>{ gd.hidden=!gd.hidden; gb.setAttribute("aria-expanded", !gd.hidden); });

/* legend */
const lg = document.getElementById("legend");
let filter = null;
["new","rec","upd","art","wild","retro","alm","off"].forEach(t=>{
  const b = document.createElement("button"); vars(b,t); b.dataset.t=t;
  b.setAttribute("aria-pressed","false");
  b.textContent = t==="off"?"No call":T[t].name;
  b.addEventListener("click",()=>{ filter = filter===t ? null : t; applyFilter(); });
  lg.appendChild(b);
});
const ln = document.createElement("div"); ln.className="legend-note"; ln.textContent="Tap a theme to see only those calls, tap again to see all.";
lg.after(ln);
function applyFilter(){
  lg.classList.toggle("filtering", !!filter);
  lg.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.t===filter));
  document.querySelectorAll("#listView .row").forEach(r=>r.hidden = !!filter && r.dataset.t!==filter);
  document.querySelectorAll("#listView .agenda").forEach(a=>{ if(a.previousElementSibling.hidden) a.hidden=true; });
  document.querySelectorAll("#listView .rows").forEach(g=>{ const any=g.querySelector(".row:not([hidden])"); g.hidden=!any; if(g.previousElementSibling && g.previousElementSibling.classList.contains("sub")) g.previousElementSibling.hidden=!any; });
  document.querySelectorAll("#listView .phase").forEach(p=>p.hidden = !p.querySelector(".row:not([hidden])"));
  document.querySelectorAll("#months .call").forEach(c=>c.classList.toggle("dim", !!filter && c.dataset.t!==filter));
}

/* list */
const lv = document.getElementById("listView");
PHASES.forEach(ph=>{
  const box = document.createElement("div"); box.className="phase";
  box.style.setProperty("--pb",`var(--${ph.p}-bg)`); box.style.setProperty("--pi",`var(--${ph.p}-ink)`);
  box.innerHTML = `<div class="phase-head"><h3>${ph.name}</h3><span>${ph.note}</span></div>`;
  ph.subs.forEach(s=>{
    if(s.name){ const h=document.createElement("div"); h.className="sub"; h.textContent=s.name; box.appendChild(h); }
    const rows = document.createElement("div"); rows.className="rows";
    CALLS.filter(c=>c.d>=s.from && c.d<=s.to).forEach(c=>{
      const r = document.createElement("div"); r.className="row"+(c.t==="off"?" is-off":""); r.dataset.t=c.t; r.id=c.d;
      const tag = document.createElement("span"); tag.className="tag"; vars(tag,c.t);
      if(c.t==="alm") vars(tag,"off");
      tag.textContent = (c.t==="off"||c.t==="alm") ? "No call" : T[c.t].name;
      const hostable = !["off","alm"].includes(c.t);
      r.innerHTML = `<div class="d">${short(c.date)}${c.date.getFullYear()===2026?" 2026":""}</div><div></div><div class="n">${c.n||""}</div><div>${hostable?`<button class="hostbtn" data-d="${c.d}" aria-label="Host the call on ${long(c.date)}">Host this call</button>`:(c.t==="alm"?`<a class="hostbtn almbtn" href="alm-2026.html">ALM 2027</a>`:"")}</div>`;
      r.children[1].appendChild(tag);
      rows.appendChild(r);
      if(hostable){
        const ag = document.createElement("div"); ag.className="agenda"; ag.hidden=true;
        ag.innerHTML = `<div><b>Agenda</b><ul>${(c.a||[c.n||"To be shared"]).map(x=>`<li>${x}</li>`).join("")}</ul></div><div><b>Link to call:</b> ${linkHtml()}</div><div><b>Host:</b> open</div>`;
        r.classList.add("clickable"); r.tabIndex=0; r.setAttribute("role","button"); r.setAttribute("aria-expanded","false");
        const setOpen = open => { ag.hidden=!open; r.setAttribute("aria-expanded", open); r.classList.toggle("open", open); };
        r._setOpen = setOpen;
        const toggle = e => { if(e.target.closest("a,button")) return; setOpen(ag.hidden); };
        r.addEventListener("click", toggle);
        r.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggle(e); } });
        rows.appendChild(ag);
      }
    });
    box.appendChild(rows);
  });
  lv.appendChild(box);
});

/* calendar */
const mg = document.getElementById("months");
let y=2026, m=11;
while(!(y===2028)){
  const first = new Date(y,m,1);
  const card = document.createElement("div"); card.className="month";
  card.innerHTML = `<h3>${first.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</h3><div class="dow">${["M","T","W","Th","F","S","S"].map((x,i)=>`<span class="${i===3?"th":""}">${x}</span>`).join("")}</div>`;
  const days = document.createElement("div"); days.className="days";
  for(let i=0;i<(first.getDay()+6)%7;i++){ const b=document.createElement("span"); b.className="day blank"; days.appendChild(b); }
  const detail = document.createElement("div"); detail.className="mdetail"; detail.setAttribute("aria-live","polite");
  detail.textContent = "Tap a Thursday for details";
  const dim = new Date(y,m+1,0).getDate();
  for(let d=1; d<=dim; d++){
    const dt = new Date(y,m,d,12), k = iso(dt), c = byIso[k];
    let el;
    if(c){
      el = document.createElement("button"); el.className="day call"; vars(el,c.t); el.dataset.t=c.t; el.textContent=d;
      el.setAttribute("aria-label", `${long(c.date)}: ${(c.t==="off"||c.t==="alm")?"no call":T[c.t].name}`); el.title = [spanLabel(k) || (c.t==="off"?"No call":T[c.t].name), HOL[k]].filter(Boolean).join(". "); if(HOL[k]) el.classList.add("hol");
      el.addEventListener("click",()=>{
        card.querySelectorAll(".sel").forEach(x=>x.classList.remove("sel")); el.classList.add("sel");
        detail.innerHTML = (c.t==="off"||c.t==="alm")
          ? `<b>${long(c.date)}</b><br>No call${c.n?". "+c.n:""}`
          : `<b>${long(c.date)}</b><br>${T[c.t].name}<br><b>Agenda</b><ul>${(c.a||[c.n||"To be shared"]).map(x=>`<li>${x}</li>`).join("")}</ul><b>Link to call:</b> ${linkHtml()}`;
      });
    } else { el = document.createElement("span"); el.className="day"; el.textContent=d;
      if(dt>=ONS[0] && dt<=ONS[1]) el.classList.add("onsite");
      if(dt>=ALMR[0] && dt<=ALMR[1]) el.classList.add("almspan");
      if(HOL[k]) el.classList.add("hol");
      const lbl = [spanLabel(k), HOL[k]].filter(Boolean).join(". ");
      if(lbl){
        el.classList.add("span-hover"); el.tabIndex=0; el.title=lbl;
        const show=()=>{ detail.innerHTML = `<b>${long(dt)}</b><br>${lbl}`; };
        el.addEventListener("mouseenter",show); el.addEventListener("focus",show); el.addEventListener("click",show);
      } }
    if(KEY.has(k)) el.classList.add("key");
    days.appendChild(el);
  }
  card.appendChild(days); card.appendChild(detail); mg.appendChild(card);
  m++; if(m>11){m=0;y++;}
}

/* host a call: guided sign-up (mockup, not saved) */
const dlg = document.getElementById("hostDlg"), hdBody = document.getElementById("hdBody");
const taken = {}; let hdFilter = null, hdPick = null;
const esc = s => s.replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
const validContact = s => {
  s = s.trim();
  if(s.includes("@") && s.indexOf("@")>0) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  const u = s.replace(/^@/,"").toLowerCase();
  return /^[a-z0-9_.]{2,32}$/.test(u) && !u.includes("..");
};
const CONTACT_MSG = "That doesn’t look like an email or a Discord username. Discord usernames are 2 to 32 characters: lowercase letters, numbers, dots and underscores.";
const openCalls = () => CALLS.filter(c => !["off","alm","retro"].includes(c.t) && !taken[c.d]);
function setStep(n){ document.querySelectorAll("#hdSteps li").forEach(li=>{ const s=+li.dataset.s; li.classList.toggle("on", s===n); li.classList.toggle("done", s<n); }); }
function step1(){
  setStep(1);
  if(!hdFilter){
    let html = `<p class="hd-q">What theme are you interested in?</p><div class="hd-themes">`;
    ["new","rec","upd","art","wild"].forEach(t=>{
      const n = openCalls().filter(c=>c.t===t).length;
      if(!n) return;
      html += `<button type="button" class="hd-theme" data-f="${t}" style="--b:var(--${t}-bg);--i:var(--${t}-ink)"><span class="tx"><span class="tag">${T[t].name}</span>${T[t].blurb?`<small>${T[t].blurb}</small>`:""}</span><span class="cnt">${n} open</span></button>`;
    });
    html += `<button type="button" class="hd-theme any" data-f="all"><span class="tx"><span class="tag anytag">Any theme</span><small>Show me every open date</small></span><span class="cnt">${openCalls().length} open</span></button></div>`;
    hdBody.innerHTML = html;
    hdBody.querySelectorAll(".hd-theme").forEach(b=>b.onclick=()=>{ hdFilter = b.dataset.f; step1(); });
    return;
  }
  const list = openCalls().filter(c => hdFilter==="all" || c.t===hdFilter);
  const label = hdFilter==="all" ? "any theme" : T[hdFilter].name;
  let html = `<button type="button" class="hd-backlink" id="hdTheme">← Change theme</button><p class="hd-q">These are the open sessions for ${label}</p><div class="hd-list">`;
  let lastM = "";
  list.forEach(c=>{
    const m = c.date.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
    if(m!==lastM){ html += `<div class="hd-month">${m}</div>`; lastM = m; }
    html += `<button type="button" class="hd-date" data-d="${c.d}"><b>Thu ${c.date.getDate()} ${c.date.toLocaleDateString("en-GB",{month:"short"})}</b><span class="tag" style="--b:var(--${c.t}-bg);--i:var(--${c.t}-ink)">${T[c.t].name}</span><small>${c.n ? c.n.replace(/<[^>]+>/g,"") : ""}</small></button>`;
  });
  if(!list.length) html += `<p class="hd-intro">No open dates for this theme right now.</p>`;
  html += `</div>`;
  hdBody.innerHTML = html;
  document.getElementById("hdTheme").onclick = ()=>{ hdFilter = null; step1(); };
  hdBody.querySelectorAll(".hd-date").forEach(b=>b.onclick=()=>{ hdPick = byIso[b.dataset.d]; step2(); });
}
function step2(){
  setStep(2);
  const c = hdPick;
  hdBody.innerHTML = `<div class="hd-pick"><b>${long(c.date)}</b><span class="tag" style="--b:var(--${c.t}-bg);--i:var(--${c.t}-ink)">${T[c.t].name}</span><div>${c.n||"Agenda to be shared"}</div></div>
    <div class="hd-field"><label for="hdName">Your name</label><input id="hdName" autocomplete="nickname" placeholder="Playa name is fine"></div>
    <div class="hd-field"><label for="hdContact">How can we reach you?</label><input id="hdContact" placeholder="Discord handle or email"><small>Only the community calls team sees this, to confirm with you.</small></div>
    <label class="hd-check"><input type="checkbox" id="hdBuddy"> It’s my first time hosting, I’d like someone to help me prepare</label>`+(c.t==="wild" ? `
    <div class="hd-field"><label for="hdIdea">Do you have a proposal for this call?</label><input id="hdIdea" placeholder="A social, a presentation, news from another burn, an open invite…"><small>Optional. We’ll shape the session together.</small></div>` : "")+`
    <p class="hd-err" id="hdErr" hidden>Add your name and a way to reach you.</p>
    <div class="hd-actions"><button type="button" class="cc-btn outline" id="hdBack">Back</button><button type="button" class="cc-btn primary" id="hdGo">Sign me up</button></div>`;
  document.getElementById("hdBack").onclick = ()=>{ if(hdFilter===null) hdFilter = c.t; step1(); };
  document.getElementById("hdGo").onclick = ()=>{
    const name = document.getElementById("hdName").value.trim(), contact = document.getElementById("hdContact").value.trim();
    if(!name || !contact){ const er=document.getElementById("hdErr"); er.textContent="Add your name and a way to reach you."; er.hidden = false; return; }
    if(!validContact(contact)){ const er=document.getElementById("hdErr"); er.textContent=CONTACT_MSG; er.hidden = false; return; }
    taken[c.d] = name; markTaken(c.d, name); step3(name, document.getElementById("hdBuddy").checked);
  };
  setTimeout(()=>document.getElementById("hdName").focus(), 50);
}
function step3(name, buddy){
  setStep(3);
  const c = hdPick;
  hdBody.innerHTML = `<div class="hd-done"><div class="big">🎉</div><h3>Thanks, ${esc(name)}!</h3>
    <p>You’re down to host <b>${long(c.date)}</b>, ${T[c.t].name}.</p>
    <p>The community calls team will confirm with you${buddy ? ", and pair you with someone to help you prepare" : ""}.</p>
    <div class="hd-actions"><button type="button" class="cc-btn outline" id="hdGuide">Read the facilitation guide</button><button type="button" class="cc-btn primary" id="hdMore">Pick another date</button></div></div>`;
  document.getElementById("hdMore").onclick = ()=>{ hdPick=null; step1(); };
  document.getElementById("hdGuide").onclick = ()=>{ dlg.close(); gd.hidden=false; gb.setAttribute("aria-expanded","true"); gd.scrollIntoView({behavior:"smooth"}); };
}
function markTaken(d, name){
  const b = document.querySelector(`#listView .hostbtn[data-d="${d}"]`);
  if(b){ const s = document.createElement("span"); s.className="hosted taken"; s.textContent = `Requested: ${name}`; b.replaceWith(s); }
}
function openHost(d, theme){ document.getElementById("hdTitle").textContent="Host a call 🙋"; document.getElementById("hdSteps").hidden=false; hdFilter = theme || null; if(d){ hdPick = byIso[d]; dlg.showModal(); step2(); } else { hdPick = null; dlg.showModal(); step1(); } }
function openIdea(){
  document.getElementById("hdTitle").textContent = "Propose an idea ✨";
  document.getElementById("hdSteps").hidden = true;
  const wild = CALLS.filter(c=>c.t==="wild");
  hdBody.innerHTML = `<p class="hd-intro">Wild card calls happen when a month has a fifth Thursday: socials, extra presentations, news from other regional burns, open invites. Got an idea? You don’t have to host it.</p>
    <div class="hd-field"><label for="idIdea">Your idea</label><textarea id="idIdea" rows="3" placeholder="What would you like to see on a wild card call?"></textarea></div>
    <div class="hd-field"><label for="idDate">Any date in mind?</label><select id="idDate"><option value="">No preference</option>${wild.map(c=>`<option value="${c.d}"${taken[c.d]?" disabled":""}>${long(c.date)}${taken[c.d]?" (taken)":""}</option>`).join("")}</select></div>
    <div class="hd-field"><label for="idName">Your name</label><input id="idName" placeholder="Playa name is fine"></div>
    <div class="hd-field"><label for="idContact">How can we reach you?</label><input id="idContact" placeholder="Discord handle or email"></div>
    <label class="hd-check"><input type="checkbox" id="idHost"> I’d like to host this session too</label>
    <p class="hd-err" id="idErr" hidden>Add your idea, your name and a way to reach you.</p>
    <div class="hd-actions"><span></span><button type="button" class="cc-btn primary" id="idGo">Send my idea</button></div>`;
  if(!dlg.open) dlg.showModal();
  document.getElementById("idGo").onclick = ()=>{
    const idea = document.getElementById("idIdea").value.trim(), name = document.getElementById("idName").value.trim(), contact = document.getElementById("idContact").value.trim();
    const d = document.getElementById("idDate").value, host = document.getElementById("idHost").checked;
    if(!idea || !name || !contact){ const er=document.getElementById("idErr"); er.textContent="Add your idea, your name and a way to reach you."; er.hidden = false; return; }
    if(!validContact(contact)){ const er=document.getElementById("idErr"); er.textContent=CONTACT_MSG; er.hidden = false; return; }
    let next;
    if(host && d){ taken[d] = name; markTaken(d, name); next = `You’re down to host <b>${long(byIso[d].date)}</b> with your idea. The community calls team will confirm with you.`; }
    else if(host){ next = "The community calls team will get in touch to find a wild card date for you to host."; }
    else { next = "We’ll share it with whoever hosts the wild card calls."; }
    hdBody.innerHTML = `<div class="hd-done"><div class="big">✨</div><h3>Thanks, ${esc(name)}!</h3><p>Your idea is in.</p><p>${next}</p><div class="hd-actions"><button type="button" class="cc-btn outline" id="idAnother">Propose another idea</button><button type="button" class="cc-btn primary" id="idClose">Close</button></div></div>`;
    document.getElementById("idAnother").onclick = openIdea;
    document.getElementById("idClose").onclick = ()=>dlg.close();
  };
  setTimeout(()=>document.getElementById("idIdea").focus(), 50);
}
document.getElementById("openHost").onclick = ()=>openHost();
document.getElementById("hdClose").onclick = ()=>dlg.close();
dlg.addEventListener("click", e=>{ if(e.target===dlg) dlg.close(); });
document.getElementById("listView").addEventListener("click", e=>{ const b = e.target.closest(".hostbtn[data-d]"); if(b) openHost(b.dataset.d); });
const wildBubble = [...document.querySelectorAll("#bubbles .bubble")].pop();
if(wildBubble){ const wb = document.createElement("button"); wb.type="button"; wb.className="wildbtn"; wb.textContent="Propose an idea"; wb.onclick=()=>openIdea(); wildBubble.appendChild(wb); }

/* tabs */
const tl=document.getElementById("tabList"), tc=document.getElementById("tabCal");
function view(list){ tl.setAttribute("aria-selected",list); tc.setAttribute("aria-selected",!list); lv.hidden=!list; document.getElementById("calView").hidden=list; }
tl.onclick=()=>view(true); tc.onclick=()=>view(false);
[tl,tc].forEach((t,i,a)=>t.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft"||e.key==="ArrowRight"){ a[1-i].focus(); a[1-i].click(); } }));

/* deep links: community-calls-2027.html#2027-01-14 scrolls to that call, opens its agenda and clears any theme filter that hides it */
function showHash(){
  let k = location.hash.slice(1);
  try { k = decodeURIComponent(k); } catch(e) {}
  const c = byIso[k], r = c && document.getElementById(k);
  if(!r) return;
  if(filter && filter!==c.t){ filter = null; applyFilter(); }
  view(true);
  if(r._setOpen) r._setOpen(true);
  r.scrollIntoView({block:"center"});
}
showHash();
window.addEventListener("hashchange", showHash);
})();
