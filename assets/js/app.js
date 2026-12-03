/* Rashid Law Firm — demo site */
(() => {
const D = window.RL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('rl_' + k)) ?? d } catch { return d } }, set: (k, v) => { try { localStorage.setItem('rl_' + k, JSON.stringify(v)) } catch {} } };
let L = store.get('lang2', 'ar'), T = D.i18n[L], appts = store.get('appts', []);
const ic = n => `<svg><use href="#i-${n}"/></svg>`;
const arrow = ic('arrow');
const sv = k => D.services.find(s => s.k === k);
const num = n => n.toLocaleString('en-US');
const uaeMob = v => { const d = v.replace(/\D/g, ''); return /^05\d{8}$/.test(d) || /^9715\d{8}$/.test(d) || /^009715\d{8}$/.test(d) };
const ini = n => { const w = n.split(' '); return w[0][0] + ' ' + w[w.length - 1].replace(/^ال/, '')[0] };
const fmtDate = d => `${T.days[d.getDay()]} ${d.getDate()} ${T.months[d.getMonth()]}`;

/* ---------- render all text ---------- */
let slide = 0, slideT;
function render() {
  T = D.i18n[L];
  document.documentElement.lang = L; document.documentElement.dir = T.dir;
  $('#langT').textContent = L === 'en' ? 'EN' : 'عربي';
  $('.tb-ph').href = 'tel:' + D.tel; $('.tb-ph span').textContent = D.phone;
  $('.tb-em').href = 'mailto:' + D.email; $('.tb-em span').textContent = D.email;
  $('#waF').href = `https://wa.me/${D.wa}`; $('#waF').title = T.wa;
  $('#q').placeholder = T.search;
  const ids = ['home', 'about', 'services', 'lawyers', 'clients', 'articles', 'contact'];
  $('#nav').innerHTML = ids.map((id, i) => `<a href="#${id}" data-sec="${id}">${T.nav[i]}</a>`).join('') + `<button class="btn gold" data-book>${T.appt}${arrow}</button>`;
  $('#drawer').innerHTML = ids.map((id, i) => `<a href="#${id}">${T.nav[i]}</a>`).join('') + `<button class="dl" data-mine>${T.bk.mine}</button><button class="dl" id="langD">${T.other}</button><button class="btn gold" data-book>${T.appt}${arrow}</button>`;

  // hero
  $('#heroBg').innerHTML = D.P.hero.map((id, i) => `<div class="${i === slide ? 'on' : ''}" style="background-image:url(${D.img(id)})"></div>`).join('');
  heroText();
  $('#books').innerHTML = (L === 'en' ? ['JUSTICE', 'LAW', 'RIGHTS', 'EQUALITY'] : ['العدالة', 'القانون', 'الحقوق', 'المساواة']).map(w => `<div class="book">${w}</div>`).join('');

  // stats
  const st = [['brief', 30, '+'], ['people', 1500, '+'], ['doc', 45, '+'], ['staro', 4.8, '']];
  $('#stats').innerHTML = st.map(([i, n, s], k) => `<div class="st">${ic(i)}<div><b data-n="${n}" data-s="${s}">${k === 3 ? num(4.8) : num(n) + s}</b><span>${T.stats[k]}</span></div></div>`).join('');

  // about
  $('#aboutT').innerHTML = `<p class="eyebrow">${T.aboutE}</p><h2 class="h2">${T.aboutH}</h2><p>${T.aboutP}</p><div class="ab-more" id="abMore"><p>${T.aboutMore}</p></div><button class="btn gold" id="learn">${T.learn}${arrow}</button>`;
  $('#abPh').style.backgroundImage = `url(${D.imgS(D.P.office, 900)})`;
  $('#abCard').innerHTML = T.values.join('<br>');

  // services banner + grid
  $('#svbBg').style.backgroundImage = `url(${D.img(D.P.justice)})`;
  $('#svbT').innerHTML = `<p class="eyebrow">${T.svE}</p><h2 class="h2">${T.svH}</h2><p>${T.svP}</p><button class="btn gold" data-allsv>${T.viewAll}${arrow}</button>`;
  $('#paT').innerHTML = `<p class="eyebrow">${T.paE}</p><h2 class="h2">${T.paH}</h2>`;
  $('#paG').innerHTML = D.services.map(s => `<button class="pa-i" data-sv="${s.k}">${ic(s.ic)}${s[L].n}<small>${s[L].d}</small></button>`).join('');

  // why
  $('#whyT').innerHTML = `<p class="eyebrow">${T.whyE}</p><h2 class="h2">${T.whyH}</h2><p>${T.whyP}</p><button class="btn gold" id="appr">${T.approach}${arrow}</button>`;
  $('#whyG').innerHTML = ['people', 'lock', 'target', 'award'].map((i, k) => `<div class="wy">${ic(i)}<b>${T.why[k][0]}<br>${T.why[k][1]}</b></div>`).join('');
  $('#whyImg').style.backgroundImage = `url(${D.imgS(D.P.columns, 600)})`;
  $('#whyMore').innerHTML = T.more;

  // lawyers
  $('#lwT').innerHTML = `<p class="eyebrow">${T.lwE}</p><h2 class="h2">${T.lwH}</h2>`;
  $('#lwG').innerHTML = D.lawyers.map(l => `<button class="lw" data-lw="${l.id}"><div class="lw-p"><img src="${D.imgF(l.img, 500, 625)}" alt="${esc(l[L].n)}" loading="lazy"><span class="tag">${num(l.yrs)}+ ${L === 'en' ? 'yrs' : 'عامًا'}</span></div><h3>${l[L].n}</h3><p>${l[L].r}</p></button>`).join('');

  // clients
  $('#clT').innerHTML = `<p class="eyebrow">${T.clE}</p><h2 class="h2">${T.clH}</h2>`;
  $('#clG').innerHTML = [...D.clients, ...D.clients].map(c => `<span class="cl">${c}</span>`).join('');

  // testimonials
  $('#tsT').innerHTML = `<p class="eyebrow">${T.tsE}</p><h2 class="h2">${T.tsH}</h2>`;
  $('#tsG').innerHTML = D.testimonials.map(t => `<div class="tc"><img src="${D.imgF(t.img, 160, 160)}" alt="${esc(t[L].n)}" loading="lazy"><div><q>${t[L].q}</q><div class="foot"><div><b>${t[L].n}</b><small>${t[L].r}</small></div><div class="stars">${ic('star').repeat(5)}</div></div></div></div>`).join('');

  // articles
  $('#arT').innerHTML = `<p class="eyebrow">${T.arE}</p><h2 class="h2">${T.arH}</h2>`;
  $('#arG').innerHTML = D.articles.map((a, i) => { const d = new Date(a.d); return `<article class="ac" data-art="${i}"><div class="im"><img src="${D.imgS(a.img, 700, 440)}" alt="" loading="lazy"></div><div class="bd"><time>${d.getDate()} ${T.months[d.getMonth()]} ${d.getFullYear()} · ${sv(a.sv)[L].n}</time><h3>${a[L].t}</h3><p>${a[L].x}</p><span class="more">${T.read}${arrow}</span></div></article>` }).join('');

  // contact
  $('#ctL').style.backgroundImage = `url(${D.imgS(D.P.board, 1000)})`;
  $('#ctT').innerHTML = `<p class="eyebrow">${T.ctE}</p><h2 class="h2">${T.ctH}</h2><p>${T.ctP}</p><div class="ct-ls"><a href="tel:${D.tel}">${ic('phone')}<span class="num">${D.phone}</span></a><a href="https://wa.me/${D.wa}" target="_blank" rel="noopener">${ic('wa')}${T.wa}</a></div>`;
  $('#ctF').innerHTML = `<div class="fld"><input name="n" required placeholder="${T.f.name}" aria-label="${T.f.name}"></div><div class="fld"><input name="p" type="tel" required placeholder="${T.f.phone}" aria-label="${T.f.phone}"></div>
    <div class="fld"><input name="e" type="email" placeholder="${T.f.email}" aria-label="${T.f.email}"></div><div class="fld"><select name="s" aria-label="${T.f.svc}"><option value="">${T.f.svc}</option>${D.services.map(s => `<option value="${s.k}">${s[L].n}</option>`).join('')}</select></div>
    <div class="fld w2"><textarea name="m" placeholder="${T.f.msg}" aria-label="${T.f.msg}"></textarea></div><button class="btn gold">${T.f.send}${arrow}</button>`;

  // footer
  $('#ft').innerHTML = `<div class="wrap ft-g"><div><a href="#home" class="logo"><span class="lg-t"><b class="lg-ar">مكتب راشد للمحاماة<br>والاستشارات القانونية</b><b class="lg-en">RASHID ADVOCATES</b><small>ADVOCATES &amp; LEGAL CONSULTANTS · UAE</small></span><img src="assets/img/logo.svg" alt="" class="lg-m"></a><p>${T.ftP}</p>
     <div class="soc"><a href="#" aria-label="Facebook">${ic('fb')}</a><a href="#" aria-label="LinkedIn">${ic('in')}</a><a href="#" aria-label="Instagram">${ic('ig')}</a><a href="#" aria-label="YouTube">${ic('yt')}</a></div></div>
    <div><h4>${T.ql}</h4><ul>${ids.map((id, i) => `<li><a href="#${id}">${T.nav[i]}</a></li>`).join('')}<li><button data-mine>${T.bk.mine}</button></li></ul></div>
    <div><h4>${T.os}</h4><ul>${D.services.map(s => `<li><button data-sv="${s.k}">${s[L].n}</button></li>`).join('')}</ul></div>
    <div><h4>${T.ci}</h4><ul class="ci"><li>${ic('phone')}<a href="tel:${D.tel}" class="num">${D.phone}</a></li><li>${ic('mail')}<a href="mailto:${D.email}">${D.email}</a></li><li>${ic('pin')}<span>${T.addr}</span></li><li>${ic('clock')}<span>${T.hours}</span></li></ul></div></div>
    <div class="wrap ft-b"><span>${T.copy}</span><nav>${T.legal.map(x => `<a href="#">${x}</a>`).join('')}</nav></div>`;

  $('#toTop').title = T.top;
  bindDynamic(); reveal(); spy();
}

function heroText() {
  const s = T.slides[slide];
  $('#heroT').innerHTML = `<p class="eyebrow">${s.e}</p><h1>${s.h1}<span>${s.h2}</span></h1><p>${s.p}</p><div class="hero-cta"><a href="#services" class="btn gold">${T.ourSv}${arrow}</a><a href="#contact" class="btn line">${T.contact}</a></div>`;
  $('#heroN').textContent = `0${slide + 1} / 0${T.slides.length}`;
  $$('#heroBg div').forEach((d, i) => d.classList.toggle('on', i === slide));
}
function go(n) { slide = (n + 3) % 3; heroText(); clearInterval(slideT); slideT = setInterval(() => go(slide + 1), 7000) }
$('.hc.next').onclick = () => go(slide + 1); $('.hc.prev').onclick = () => go(slide - 1);

function bindDynamic() {
  $('#learn').onclick = e => { const m = $('#abMore'), on = m.classList.toggle('on'); e.currentTarget.firstChild.textContent = on ? T.less : T.learn };
  $('#appr').onclick = approach;
  $('#langD').onclick = toggleLang;
  $('#ctF').onsubmit = e => {
    e.preventDefault(); const f = e.target; let ok = true;
    [f.n, f.p].forEach(i => { const bad = i === f.p ? !uaeMob(i.value) : !i.value.trim(); i.classList.toggle('bad', bad); if (bad) ok = false });
    if (f.e.value && !/^\S+@\S+\.\S+$/.test(f.e.value)) { f.e.classList.add('bad'); ok = false } else f.e.classList.remove('bad');
    if (!ok) return toast(T.err);
    f.reset(); toast(T.sent);
  };
  const tr = $('#tsG'), step = () => tr.clientWidth / 2 + 12, dir = L === 'ar' ? -1 : 1;
  $('#tsN').onclick = () => tr.scrollBy({ left: step() * dir, behavior: 'smooth' });
  $('#tsP').onclick = () => tr.scrollBy({ left: -step() * dir, behavior: 'smooth' });
}

/* ---------- modal ---------- */
const modal = $('#modal'), scrim = $('#scrim');
function open(html, sm) { $('#mc').innerHTML = html; modal.className = 'modal on' + (sm ? ' sm' : ''); scrim.classList.add('on'); modal.scrollTop = 0; document.body.style.overflow = 'hidden'; $('#mx').title = T.close }
function close() { modal.classList.remove('on'); scrim.classList.remove('on'); $('#drawer').classList.remove('on'); document.body.style.overflow = '' }
$('#mx').onclick = close; scrim.onclick = close; addEventListener('keydown', e => e.key === 'Escape' && close());

function service(k) {
  const s = sv(k), lw = D.lawyers.filter(l => l.sv.includes(k));
  const heroImg = { car: '1593115057322-e94b77572f20', biz: '1521791055366-0d553872125f', civil: '1589829545856-d10d557cf95f', ins: '1554224155-6726b3ff858f', re: '1423592707957-3b212afa6733', con: '1450101499163-c8848c66ca85', crim: '1575505586569-646b2ca898fc', fam: '1589391886645-d51941baf7fb' }[k];
  open(`<div class="mhero" style="background-image:url(${D.imgS(heroImg, 1000, 400)})"><div>${ic(s.ic)}<h2 class="mh">${s[L].n}</h2></div></div>
  <div class="mbody"><p style="font-size:15px;color:#3c4046">${s[L].d}</p><p class="h4" style="margin-top:20px">${T.what}</p><ul class="ticks">${s[L].l.map(x => `<li>${ic('check')}${x}</li>`).join('')}</ul>
  <p class="h4">${T.lawyersFor}</p><div class="mini-lw">${lw.map(l => `<button data-lw="${l.id}"><img src="${D.imgF(l.img, 100, 100)}" alt=""><span>${l[L].n}<small>${l[L].r}</small></span></button>`).join('')}</div>
  <button class="btn gold" data-book="${k}">${T.bookSv}${arrow}</button></div>`);
}
function allServices() {
  open(`<div class="mbody"><p class="eyebrow">${T.paE}</p><h2 class="mh">${T.paH}</h2><p class="ms">${T.svP}</p>
  <div class="opts" style="grid-template-columns:1fr 1fr">${D.services.map(s => `<button class="opt" data-sv="${s.k}" style="display:flex;gap:12px;align-items:center"><span style="color:var(--gold-d)">${ic(s.ic)}</span><span>${s[L].n}<small>${s[L].d}</small></span></button>`).join('')}</div></div>`);
}
function lawyer(id) {
  const l = D.lawyers.find(x => x.id === +id);
  open(`<div class="prof"><img src="${D.imgF(l.img, 600, 800)}" alt="${esc(l[L].n)}"><div class="mbody"><p class="eyebrow">${l[L].r}</p><h2 class="mh">${l[L].n}</h2><p class="ms">${num(l.yrs)} ${T.yrs}</p><p style="font-size:15px;color:#3c4046;margin-bottom:18px">${l[L].b}</p>
  <p class="h4">${T.paE}</p><ul class="ticks" style="grid-template-columns:1fr">${l.sv.map(k => `<li>${ic('check')}${sv(k)[L].n}</li>`).join('')}</ul>
  <button class="btn gold" data-book data-law="${l.id}">${T.book} ${T.with} ${l[L].n.split(' ')[0]}${arrow}</button></div></div>`);
}
function article(i) {
  const a = D.articles[i], d = new Date(a.d);
  open(`<div class="mhero" style="background-image:url(${D.imgS(a.img, 1000, 420)});height:240px"><div><p class="eyebrow" style="margin:0 0 8px">${d.getDate()} ${T.months[d.getMonth()]} ${d.getFullYear()}</p><h2 class="mh">${a[L].t}</h2></div></div>
  <div class="mbody art-b">${a[L].b.map(p => `<p>${p}</p>`).join('')}<button class="btn gold" data-book="${a.sv}">${T.book}${arrow}</button></div>`);
}
function approach() {
  open(`<div class="mbody"><p class="eyebrow">${T.whyE}</p><h2 class="mh">${T.approachT}</h2><p class="ms">${T.whyP}</p><ol class="steps-l">${T.approachL.map(([b, p]) => `<li><span><b>${b}</b>${p}</span></li>`).join('')}</ol><button class="btn gold" data-book>${T.appt}${arrow}</button></div>`, 1);
}

/* ---------- booking ---------- */
const SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
const taken = (d, law, t) => { const key = d.toDateString() + law + t; let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 4 === 0 || appts.some(a => a.st !== 'x' && a.day === d.toDateString() && a.time === t && (a.law === law)) };
const fmtTime = t => { const [h, m] = t.split(':').map(Number); const ap = h < 12 ? (L === 'en' ? 'AM' : 'ص') : (L === 'en' ? 'PM' : 'م'); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ap}` };
function book(svc = '', law = 0) {
  const b = { step: 0, svc: svc || '', law: +law || 0, type: 'office', day: null, time: '', pay: 'office' };
  const days = []; for (let i = 1; days.length < 14; i++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); days.push(d) }
  const draw = () => {
    const bt = T.bk, ty = bt.types.find(x => x[0] === b.type), lw = D.lawyers.filter(l => !b.svc || l.sv.includes(b.svc));
    if (b.law && !lw.some(l => l.id === b.law)) b.law = 0;
    let body = '';
    if (b.step === 0) body = `<p class="h4">${bt.svc}</p><div class="opts" style="grid-template-columns:1fr 1fr">${D.services.map(s => `<button class="opt ${b.svc === s.k ? 'on' : ''}" data-b="svc" data-v="${s.k}">${s[L].n}</button>`).join('')}</div>
      <p class="h4">${bt.law}</p><div class="opts" style="grid-template-columns:1fr 1fr"><button class="opt ${!b.law ? 'on' : ''}" data-b="law" data-v="0">${bt.any}</button>${lw.map(l => `<button class="opt ${b.law === l.id ? 'on' : ''}" data-b="law" data-v="${l.id}">${l[L].n}<small>${l[L].r}</small></button>`).join('')}</div>
      <p class="h4">${bt.type}</p><div class="opts c3">${bt.types.map(t => `<button class="opt ${b.type === t[0] ? 'on' : ''}" data-b="type" data-v="${t[0]}">${t[1]}<small>${t[2]}</small><em>${num(t[3])} ${bt.egp}</em></button>`).join('')}</div>`;
    if (b.step === 1) body = `<p class="h4">${bt.date}</p><div class="days">${days.map((d, i) => `<button class="day ${b.day && b.day.getTime() === d.getTime() ? 'on' : ''}" data-day="${i}" ${d.getDay() === 0 || d.getDay() === 6 ? 'disabled' : ''}>${T.days[d.getDay()]}<b>${num(d.getDate())}</b>${T.months[d.getMonth()]}</button>`).join('')}</div><p class="hint">${bt.closed}</p>
      ${b.day ? `<p class="h4">${bt.time}</p><div class="times">${SLOTS.map(t => { const x = taken(b.day, b.law, t); return `<button class="opt ${b.time === t ? 'on' : ''}" data-b="time" data-v="${t}" ${x ? `disabled title="${bt.taken}"` : ''}>${fmtTime(t)}</button>` }).join('')}</div>` : ''}`;
    if (b.step === 2) body = `<div class="fg"><div class="fld"><label>${T.f.name}</label><input id="bn" value="${esc(store.get('me', {}).n || '')}"></div><div class="fld"><label>${T.f.phone}</label><input id="bp" type="tel" placeholder="05X XXX XXXX" value="${esc(store.get('me', {}).p || '')}"></div>
      <div class="fld w2"><label>${bt.notes}</label><textarea id="bm"></textarea></div></div>
      <p class="h4">${bt.pay}</p><div class="pm"><label><input type="radio" name="pay" checked><span>${bt.payOffice}<small>${bt.payOfficeD}</small></span></label><label class="dis"><input type="radio" disabled><span>${bt.payCard}<small>Visa · Mastercard · Meeza</small></span><em>${bt.demo}</em></label></div>
      <div class="sumbox"><div><span>${bt.svc}</span><b>${sv(b.svc)[L].n}</b></div><div><span>${bt.law}</span><b>${b.law ? D.lawyers.find(l => l.id === b.law)[L].n : bt.any}</b></div><div><span>${bt.type}</span><b>${ty[1]}</b></div><div><span>${bt.date}</span><b>${fmtDate(b.day)} · ${fmtTime(b.time)}</b></div><div class="g"><span>${bt.fee}</span><span>${num(ty[3])} ${bt.egp}</span></div></div>`;
    open(`<div class="mbody"><h2 class="mh">${bt.t}</h2><p class="ms">${bt.s}</p><div class="bk-steps">${bt.step.map((s, i) => `<span class="${i <= b.step ? 'on' : ''}">${num(i + 1)}. ${s}</span>`).join('')}</div>${body}
      <div class="bk-nav">${b.step ? `<button class="btn out" id="bkB">${bt.back}</button>` : '<span></span>'}<button class="btn ${b.step === 2 ? 'gold' : 'dark'}" id="bkN">${b.step === 2 ? bt.confirm : bt.next}${arrow}</button></div></div>`);
    $$('#mc [data-b]').forEach(el => el.onclick = () => { const k = el.dataset.b; b[k] = k === 'law' ? +el.dataset.v : el.dataset.v; if (k === 'law') b.time = ''; draw() });
    $$('#mc [data-day]').forEach(el => el.onclick = () => { b.day = days[+el.dataset.day]; b.time = ''; draw() });
    const back = $('#bkB'); if (back) back.onclick = () => { b.step--; draw() };
    $('#bkN').onclick = () => {
      if (b.step === 0) { if (!b.svc) return toast(L === 'en' ? 'Please choose a legal matter.' : 'من فضلك اختر نوع القضية.'); b.step = 1; return draw() }
      if (b.step === 1) { if (!b.day || !b.time) return toast(bt.pick); b.step = 2; return draw() }
      const n = $('#bn'), p = $('#bp'); let ok = true;
      [[n, !n.value.trim()], [p, !uaeMob(p.value)]].forEach(([el, bad]) => { el.classList.toggle('bad', bad); if (bad) ok = false });
      if (!ok) return toast(uaeMob(p.value) ? T.err : bt.phoneErr);
      store.set('me', { n: n.value, p: p.value });
      const ref = 'RLF-' + Date.now().toString(36).slice(-5).toUpperCase();
      appts.unshift({ ref, svc: b.svc, law: b.law, type: b.type, day: b.day.toDateString(), time: b.time, name: n.value, st: 'ok' }); store.set('appts', appts);
      open(`<div class="mbody done"><div class="ok">${ic('check')}</div><h2 class="mh">${bt.done}</h2><p class="ms" style="margin:8px 0 0">${fmtDate(b.day)} · ${fmtTime(b.time)} · ${ty[1]}</p><div class="ref">${bt.ref}: ${ref}</div><p style="font-size:14px;color:#4c4f53;max-width:380px;margin:0 auto 22px">${bt.doneP}</p><button class="btn dark" data-mine>${bt.mine}</button></div>`, 1);
    };
  };
  draw();
}
function mine() {
  const bt = T.bk;
  open(`<div class="mbody"><h2 class="mh">${bt.mine}</h2><p class="ms"></p>${appts.length ? appts.map((a, i) => { const ty = bt.types.find(x => x[0] === a.type); return `<div class="apt"><div><b>${sv(a.svc)[L].n}</b><small>${fmtDate(new Date(a.day))} · ${fmtTime(a.time)} · ${ty[1]}</small><small>${a.law ? D.lawyers.find(l => l.id === a.law)[L].n : bt.any} · ${a.ref}</small></div><div style="text-align:end">${a.st === 'x' ? `<span class="st2 x">${bt.cancelled}</span>` : `<span class="st2">${bt.upcoming}</span><br><button class="more" style="margin-top:6px;color:#9a3b2a" data-cx="${i}">${bt.cancel}</button>`}</div></div>` }).join('') : `<p class="ms">${bt.none}</p>`}<button class="btn gold" data-book style="margin-top:10px">${T.appt}${arrow}</button></div>`, 1);
}

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-sv],[data-lw],[data-art],[data-book],[data-allsv],[data-mine],[data-cx],.drawer a');
  if (!t) return;
  if (t.matches('.drawer a')) return close();
  const d = t.dataset;
  if ('book' in d) { e.preventDefault(); $('#drawer').classList.remove('on'); return book(d.book, d.law) }
  if (d.sv) return service(d.sv);
  if (d.lw) return lawyer(d.lw);
  if (d.art) return article(+d.art);
  if ('allsv' in d) return allServices();
  if ('mine' in d) { $('#drawer').classList.remove('on'); return mine() }
  if (d.cx) { appts[+d.cx].st = 'x'; store.set('appts', appts); return mine() }
});
function toggleLang() { L = L === 'en' ? 'ar' : 'en'; store.set('lang2', L); close(); render() }
$('#lang').onclick = toggleLang;
$('#burger').onclick = () => { $('#drawer').classList.add('on'); scrim.classList.add('on') };

/* search */
const sr = $('#srch'), q = $('#q');
$('#srchB').onclick = () => { sr.classList.toggle('on'); if (sr.classList.contains('on')) setTimeout(() => q.focus(), 100) };
$('#srchX').onclick = () => sr.classList.remove('on');
q.oninput = () => {
  const v = q.value.trim().toLowerCase(); if (v.length < 2) return $('#srchR').innerHTML = '';
  const lab = L === 'en' ? ['Service', 'Lawyer', 'Article'] : ['خدمة', 'محامٍ', 'مقال'];
  const r = [...D.services.filter(s => (s.en.n + s.ar.n + s[L].d + s[L].l.join(' ')).toLowerCase().includes(v)).map(s => `<button data-sv="${s.k}"><small>${lab[0]}</small>${s[L].n}</button>`),
    ...D.lawyers.filter(l => (l.en.n + l.ar.n + l[L].r).toLowerCase().includes(v)).map(l => `<button data-lw="${l.id}"><small>${lab[1]}</small>${l[L].n}</button>`),
    ...D.articles.map((a, i) => [a, i]).filter(([a]) => (a[L].t + a[L].x).toLowerCase().includes(v)).map(([a, i]) => `<button data-art="${i}"><small>${lab[2]}</small>${a[L].t}</button>`)];
  $('#srchR').innerHTML = r.length ? r.slice(0, 8).join('') : `<p style="color:#888;padding:8px 12px">${T.noRes}</p>`;
};
$('#srchR').addEventListener('click', () => sr.classList.remove('on'));

/* toast */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200) }

/* scroll effects */
addEventListener('scroll', () => { $('#hd').classList.toggle('sc', scrollY > 40); $('#toTop').classList.toggle('on', scrollY > 700) }, { passive: true });
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
let rvo, spo, cno;
function reveal() {
  rvo && rvo.disconnect();
  rvo = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rvo.unobserve(en.target) } }), { threshold: .12 });
  $$('.ab-in,.svb-in,.pa .wrap,.why-in,.lawyers .wrap,.clients .wrap,.ts .wrap,.arts .wrap,.ct-f').forEach(el => { if (!el.classList.contains('in')) { el.classList.add('rv'); rvo.observe(el) } });
  cno && cno.disconnect();
  cno = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cno.unobserve(en.target);
    $$('b[data-n]', en.target).forEach(b => { const to = +b.dataset.n, s = b.dataset.s, t0 = performance.now(), dec = to % 1 !== 0;
      const f = t => { const k = Math.min(1, (t - t0) / 1500), v = to * (1 - Math.pow(1 - k, 3)); b.textContent = (dec ? num(Math.round(v * 10) / 10) : num(Math.round(v))) + s; k < 1 && requestAnimationFrame(f) }; requestAnimationFrame(f) });
  }), { threshold: .4 });
  cno.observe($('#stats'));
}
function spy() {
  spo && spo.disconnect();
  spo = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$('#nav a[data-sec]').forEach(a => a.classList.toggle('on', a.dataset.sec === en.target.id)) }), { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'about', 'services', 'lawyers', 'clients', 'articles', 'contact'].forEach(id => spo.observe(document.getElementById(id)));
}

render(); go(0);
})();
