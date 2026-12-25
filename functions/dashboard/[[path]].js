// ACP Dashboard — Steve's private business dashboard at acp-lending.com/dashboard
// Added 25 Dec 2026. New file only; not linked from any page and never indexed.
//   /dashboard          -> page (login screen until signed in)
//   /dashboard/app.js   -> page script (behind the same gate)
//   /dashboard/api/...  -> JSON (setup, login, logout, data, deal, finding)
// This repo is public, so no password hash, deal or borrower detail is kept here.
// Everything shown comes from D1: deal_pipeline, dash_findings, touch_log, campaign_sends and the form tables.
// Sign-in: its own password, stored in D1 dash_auth as a salted PBKDF2 hash. Setting or resetting it takes a
// one-time link (30 minutes, dash_reset) emailed only to Steve. Sessions are random tokens (dash_sessions), 60 days.

import { sendMail, STEVE } from "../_lib/mailer.js";

const COOKIE = "acp_dash";
const DAYS = 60, MAX_FAILS = 8, MIN_LEN = 12;
const STAGES = ["New inquiry", "Shopping terms", "Terms out", "Underwriting", "Closing", "Funded", "Confirm", "Closed out"];
const SEC = {
  "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store", "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
};
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async s => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
async function pbkdf2(pw, salt) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256));
}
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
const send = (body, type, status = 200, extra = {}) => new Response(body, { status, headers: { "Content-Type": type + "; charset=utf-8", ...SEC, ...extra } });
const json = (d, status = 200, extra = {}) => send(JSON.stringify(d), "application/json", status, extra);
const cookie = (v, age) => ({ "Set-Cookie": `${COOKIE}=${v}; Path=/dashboard; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}` });
function token(req) { const m = (req.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]{64})")); return m ? m[1] : ""; }
async function authed(req, db) {
  const t = token(req); if (!t) return false;
  return !!(await db.prepare("SELECT 1 FROM dash_sessions WHERE token_hash = ? AND expires_at > datetime('now')").bind(await sha256(t)).first());
}
async function startSession(db) {
  const t = rand(32);
  await db.batch([
    db.prepare("DELETE FROM dash_sessions WHERE expires_at <= datetime('now')"),
    db.prepare("INSERT INTO dash_sessions (token_hash, expires_at) VALUES (?, datetime('now', ?))").bind(await sha256(t), `+${DAYS} days`),
    db.prepare("DELETE FROM dash_fails"),
  ]);
  return json({ ok: true }, 200, cookie(t, 86400 * DAYS));
}
const locked = async db => (await db.prepare("SELECT COUNT(*) n FROM dash_fails WHERE at > datetime('now','-15 minutes')").first()).n >= MAX_FAILS;
const fail = async (db, msg) => { await db.prepare("INSERT INTO dash_fails DEFAULT VALUES").run(); return json({ ok: false, error: msg }, 401); };
const body = async req => { try { return (await req.json()) || {}; } catch (e) { return {}; } };
const txt = (v, n) => { const s = String(v == null ? "" : v).trim().slice(0, n); return s || null; };
const num = v => { const n = Number(String(v == null ? "" : v).replace(/[$,\s]/g, "")); return v === "" || v == null || !isFinite(n) || n < 0 ? null : n; };
const day = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? v : null;

export async function onRequest({ request: req, env, params }) {
  const db = env.DB, path = (params.path || []).join("/"), post = req.method === "POST";
  if (path === "" || path === "index.html") {
    if (await authed(req, db)) return send(pageHtml(), "text/html");
    return send(loginHtml(!(await db.prepare("SELECT 1 FROM dash_auth WHERE id = 1").first())), "text/html");
  }
  if (path === "login.js") return send(LOGIN_JS, "text/javascript");
  if (path === "api/link" && post) {
    const n = (await db.prepare("SELECT COUNT(*) n FROM dash_reset WHERE created_at > datetime('now','-60 minutes')").first()).n;
    if (n >= 3) return json({ ok: false, error: "Three links were sent in the last hour. Use the newest one, or wait an hour." }, 429);
    const t = rand(32), h = await sha256(t);
    await db.prepare("INSERT INTO dash_reset (token_hash) VALUES (?)").bind(h).run();
    const r = await sendMail(env, { to: STEVE, subject: "Set your ACP dashboard password",
      text: `Open this link to set your dashboard password:\nhttps://acp-lending.com/dashboard#k=${t}\n\nIt works once, for 30 minutes. If you didn't ask for it, ignore this email. Your password stays the same.` });
    if (!r || !r.ok) { await db.prepare("DELETE FROM dash_reset WHERE token_hash = ?").bind(h).run(); return json({ ok: false, error: "The email could not be sent. Try again in a minute." }, 502); }
    return json({ ok: true });
  }
  if (path === "api/setup" && post) {
    const b = await body(req), pw = String(b.password || ""), h = await sha256(String(b.token || ""));
    if (pw.length < MIN_LEN) return json({ ok: false, error: `Use at least ${MIN_LEN} characters.` }, 400);
    const u = await db.prepare("UPDATE dash_reset SET used = 1 WHERE token_hash = ? AND used = 0 AND created_at > datetime('now','-30 minutes')").bind(h).run();
    if (!(u.meta && u.meta.changes)) return json({ ok: false, error: "This link has expired or was already used. Reload the page and ask for a new one." }, 401);
    const salt = rand(16);
    await db.batch([
      db.prepare("INSERT INTO dash_auth (id, salt, hash) VALUES (1, ?1, ?2) ON CONFLICT(id) DO UPDATE SET salt=?1, hash=?2, created_at=datetime('now')").bind(salt, await pbkdf2(pw, salt)),
      db.prepare("DELETE FROM dash_sessions"), db.prepare("UPDATE dash_reset SET used = 1"),
    ]);
    return startSession(db);
  }
  if (path === "api/login" && post) {
    if (await locked(db)) return json({ ok: false, error: "Too many tries. Wait 15 minutes." }, 429);
    const a = await db.prepare("SELECT salt, hash FROM dash_auth WHERE id = 1").first();
    const b = await body(req);
    if (!a || !same(await pbkdf2(String(b.password || ""), a.salt), a.hash)) return fail(db, "Wrong password");
    return startSession(db);
  }
  if (!(await authed(req, db))) return json({ ok: false, error: "Sign in" }, 401);

  if (path === "app.js") return send(APP_JS, "text/javascript");
  if (path === "api/logout" && post) {
    await db.prepare("DELETE FROM dash_sessions WHERE token_hash = ?").bind(await sha256(token(req))).run();
    return json({ ok: true }, 200, cookie("", 0));
  }
  if (path === "api/data") return json(await data(db));
  if (path === "api/deal" && post) {
    const b = await body(req), name = txt(b.deal_name, 120), stage = STAGES.includes(b.stage) ? b.stage : null;
    if (!name || !stage) return json({ ok: false, error: "Deal name and stage are required" }, 400);
    const key = txt(b.deal_key, 80) || "dash-" + rand(6);
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
    // A deal just moved to Funded gets today's date; one already funded with no date stays blank.
    const was = await db.prepare("SELECT stage FROM deal_pipeline WHERE deal_key = ?").bind(key).first();
    const closed = stage === "Funded" ? (day(b.closed_date) || (was && was.stage === "Funded" ? null : today)) : null;
    await db.prepare(
      `INSERT INTO deal_pipeline (deal_key, deal_name, city_state, loan_type, stage, loan_request, fee_est, waiting_on, due_date, next_step, closed_date, last_activity, status, updated_at)
       VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?5,datetime('now'))
       ON CONFLICT(deal_key) DO UPDATE SET deal_name=?2, city_state=?3, loan_type=?4, status=CASE WHEN stage IS ?5 THEN status ELSE ?5 END, stage=?5, loan_request=?6,
         fee_basis=CASE WHEN fee_est IS ?7 THEN fee_basis ELSE 'Entered on the dashboard' END, fee_est=?7, waiting_on=?8, due_date=?9, next_step=?10,
         closed_date=?11, last_activity=?12, updated_at=datetime('now')`
    ).bind(key, name, txt(b.city_state, 80), txt(b.loan_type, 120), stage, num(b.loan_request), num(b.fee_est), txt(b.waiting_on, 60), day(b.due_date), txt(b.next_step, 600), closed, today).run();
    return json({ ok: true });
  }
  if (path === "api/finding" && post) {
    const b = await body(req);
    await db.prepare("UPDATE dash_findings SET done = ? WHERE id = ?").bind(b.done ? 1 : 0, Number(b.id) || 0).run();
    return json({ ok: true });
  }
  return json({ ok: false, error: "Not found" }, 404);
}

async function data(db) {
  const all = async sql => { try { return (await db.prepare(sql).all()).results || []; } catch (e) { return null; } };
  const [deals, findings, texts, emails, reach, opened, visits, leads, sender] = await Promise.all([
    all(`SELECT deal_key, deal_name, city_state, loan_type, loan_request, stage, status, next_step, docs_outstanding, waiting_on, due_date, closed_date,
         fee_est, fee_basis, referral_source, COALESCE(last_activity, substr(updated_at,1,10)) AS last_activity FROM deal_pipeline`),
    all("SELECT * FROM dash_findings ORDER BY done, sort, id"),
    all("SELECT substr(date_queued,1,10) d, COUNT(*) n FROM touch_log WHERE status='texted' AND date_queued >= date('now','-70 days') GROUP BY 1"),
    all("SELECT substr(sent_at,1,10) d, COUNT(*) n FROM campaign_sends WHERE status LIKE 'sent%' AND sent_at >= date('now','-70 days') GROUP BY 1"),
    all("SELECT COUNT(DISTINCT CASE WHEN status='texted' THEN phone_last10 END) people, COUNT(CASE WHEN status='texted' THEN 1 END) texts, COUNT(DISTINCT CASE WHEN status='replied' AND channel='text' THEN phone_last10 END) replied FROM touch_log"),
    all("SELECT COUNT(DISTINCT borrower) n FROM maturity_replies"),
    all("SELECT substr(created_at,1,7) m, COUNT(DISTINCT ip_address) n FROM calc_events WHERE created_at >= date('now','start of month','-3 months') GROUP BY 1 ORDER BY 1"),
    all(`SELECT 'Financing request' kind, created_at, client_full_name who, property_address what, deal_status st FROM rfi_submissions WHERE ip_address IS NOT NULL AND created_at >= date('now','-60 days')
         UNION ALL SELECT 'Pre-approval', created_at, borrower_full_name, property_address, deal_status FROM preapproval_submissions WHERE created_at >= date('now','-60 days')
         UNION ALL SELECT 'Credit application', created_at, entity_name, subject_address, NULL FROM credit_app_submissions WHERE created_at >= date('now','-60 days')
         UNION ALL SELECT 'Question', created_at, name, question, status FROM ask_questions WHERE created_at >= date('now','-60 days')
         ORDER BY 2 DESC`),
    all("SELECT last_seen FROM text_sender LIMIT 1"),
  ]);
  return { ok: true, today: new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" }), stages: STAGES, deals, findings, texts, emails,
    reach: reach && reach[0], opened: opened && opened[0] && opened[0].n, visits, leads, sender: sender && sender[0] && sender[0].last_seen };
}

const HEAD = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Dashboard | ACP Lending</title>
<link rel="stylesheet" href="/css/style.css?v=34"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
:root{color-scheme:light}
body{background:#fff}
.w{max-width:1060px;margin:0 auto;padding:20px 16px 64px}
.w h1{font-size:26px;margin:0;color:#10233d}.w h2{font-size:20px;margin:36px 0 10px;color:#10233d}
.mut{color:#5a6472;font-size:14px}.row{display:flex;gap:10px;align-items:baseline;justify-content:space-between;flex-wrap:wrap}
button,.b{font:inherit;font-size:15px;min-height:44px;padding:8px 16px;border-radius:6px;border:1px solid #10233d;background:#10233d;color:#fff;cursor:pointer}
button.alt{background:#fff;color:#10233d;border-color:#c3cad4}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,a:focus-visible{outline:3px solid #c9974a;outline-offset:2px}
.nums{display:grid;grid-template-columns:repeat(4,1fr);margin:18px 0 0;border-top:2px solid #10233d;border-bottom:1px solid #d7dde3}
.nums div{padding:14px 14px 14px 0}.nums b{display:block;font-size:28px;line-height:1.15;color:#10233d}.nums span{font-size:14px;color:#5a6472}
@media(max-width:700px){.nums{grid-template-columns:1fr 1fr}.nums b{font-size:24px}}
.todo{list-style:none;margin:0;padding:0}.todo li{padding:12px 0;border-bottom:1px solid #e3e7ec}.todo b{color:#10233d}
.late{color:#a3261b;font-weight:600}
details.deal{border-bottom:1px solid #d7dde3}details.deal>summary{list-style:none;cursor:pointer;padding:13px 0;display:grid;grid-template-columns:1fr auto;gap:2px 14px}
details.deal>summary::-webkit-details-marker{display:none}
details.deal .nm{font-weight:600;color:#10233d}details.deal .am{font-weight:600;text-align:right;font-variant-numeric:tabular-nums}
details.deal .nx{grid-column:1/-1;font-size:15px}
.stg{font-size:15px;font-weight:600;color:#10233d;background:#eef1f5;padding:7px 10px;margin:18px 0 0;border-radius:4px;display:flex;justify-content:space-between;gap:10px}
form.ed{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:4px 0 18px}form.ed .full{grid-column:1/-1}
form.ed label,.lg label{display:block;font-size:14px;color:#5a6472}
input,select,textarea{width:100%;font:inherit;font-size:16px;padding:9px 10px;border:1px solid #aab3bf;border-radius:6px;background:#fff;color:#1a1f29}
.fd{display:grid;grid-template-columns:92px 1fr auto;gap:4px 14px;padding:14px 0;border-bottom:1px solid #d7dde3;align-items:start}
.fd p{margin:3px 0 0}.fd .st{font-size:14px;font-weight:600;padding-top:2px}.fd button{min-height:44px;font-size:14px;padding:6px 12px}
.Stopped{color:#a3261b}.Weak{color:#8a5a00}.Working{color:#1a6b35}.Fixed{color:#5a6472}
@media(max-width:700px){.fd{grid-template-columns:1fr auto}.fd .tx{grid-column:1/-1;grid-row:2}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:28px}@media(max-width:700px){.two{grid-template-columns:1fr}form.ed{grid-template-columns:1fr}}
.two>*{min-width:0}
.bar{display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:center;font-size:14px;padding:3px 0}
.bar i{display:inline-block;height:16px;background:#2a5fa8;border-radius:0 4px 4px 0;vertical-align:middle}.bar em{font-style:normal;margin-left:7px;font-variant-numeric:tabular-nums}
.w h3{font-size:16px;margin:0 0 8px;color:#10233d}
.lead{padding:10px 0;border-bottom:1px solid #e3e7ec;font-size:15px;overflow-wrap:anywhere}
.lg{max-width:380px;margin:56px auto;padding:0 16px}.lg h1{font-size:24px;color:#10233d;margin:0 0 8px}.lg input{margin:4px 0 14px}.err{color:#a3261b;min-height:1.5em}
</style></head><body><header class="site-header"><div class="header-inner"><a class="brand" href="/">ACP Lending</a></div></header>`;

function loginHtml(setup) {
  return HEAD + `<main class="lg"><h1>Dashboard</h1>
<form id="f" data-act="login"${setup ? " hidden" : ""}><label>Password<input name="password" type="password" autocomplete="current-password" required></label>
<button type="submit">Sign in</button></form>
<form id="s" data-act="setup" hidden><p>Choose a password of at least ${MIN_LEN} characters.</p><label>New password<input name="password" type="password" autocomplete="new-password" minlength="${MIN_LEN}" required></label>
<button type="submit">Set password</button></form>
<div id="l" style="margin-top:${setup ? 0 : 28}px"><p>${setup ? "No password is set yet." : "Forgot your password?"} Get a private link in your steve@acp-lending.com inbox to set one.</p>
<button class="${setup ? "" : "alt"}" id="link">Email me a link</button></div>
<p class="err" id="e" role="alert"></p><p id="ok" role="status"></p></main><script src="/dashboard/login.js"></script></body></html>`;
}
function pageHtml() {
  return HEAD + `<main class="w"><div class="row"><div><h1>ACP dashboard</h1><div class="mut" id="asof">Loading</div></div>
<div><a href="/deals">All deals</a> &nbsp; <a href="/prospects">Prospects</a> &nbsp; <button class="alt" id="out">Sign out</button></div></div>
<div id="app"></div></main><script src="/dashboard/app.js"></script></body></html>`;
}

const LOGIN_JS = String.raw`(function(){
var $=function(i){return document.getElementById(i)},k=(location.hash.match(/^#k=([a-f0-9]{64})$/)||[])[1];
if(k){$('f').hidden=true;$('l').hidden=true;$('s').hidden=false}
window.addEventListener('hashchange',function(){location.reload()});
function go(act,b){$('e').textContent='';return fetch('/dashboard/api/'+act,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()}).then(function(j){if(!j.ok)$('e').textContent=j.error||'That did not work. Try again.';return j.ok}).catch(function(){$('e').textContent='No connection. Try again.'})}
[$('f'),$('s')].forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();go(f.getAttribute('data-act'),{password:f.elements.password.value,token:k}).then(function(ok){if(ok){history.replaceState(null,'','/dashboard');location.reload()}})})});
$('link').addEventListener('click',function(){var b=this;b.disabled=true;go('link',{}).then(function(ok){b.disabled=false;if(ok){b.hidden=true;$('ok').textContent='Sent. Open the email called "Set your ACP dashboard password" and tap the link within 30 minutes.'}})});
})();`;

const APP_JS = String.raw`(function(){
var D,open={},app=document.getElementById('app');
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function usd(n){return '$'+Math.round(n).toLocaleString('en-US')}
function big(n){return n>=1e6?'$'+(n/1e6).toFixed(2)+'M':usd(n)}
function t(d){return Date.parse(d+'T12:00:00Z')}
function days(a,b){return Math.round((t(b)-t(a))/864e5)}
function nice(d){return d?new Date(t(d)).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):''}
function sum(a,k){return a.reduce(function(s,x){return s+(x[k]||0)},0)}
function pl(n,w){return n+' '+w+(n===1?'':'s')}
var LIVE=['Closing','Underwriting','Terms out','Shopping terms','New inquiry'];
function by(s){return D.deals.filter(function(d){return d.stage===s})}
function lastN(rows,n){return rows?rows.filter(function(r){var x=days(r.d,D.today);return x>=0&&x<n}).reduce(function(s,r){return s+r.n},0):null}

function todo(live){
 var out=[];
 live.filter(function(d){return d.due_date&&days(D.today,d.due_date)<=7}).sort(function(a,b){return a.due_date<b.due_date?-1:1}).forEach(function(d){
  var n=days(D.today,d.due_date),w=n<0?'<span class="late">'+pl(-n,'day')+' overdue</span>':n===0?'<span class="late">Today</span>':nice(d.due_date);
  out.push('<b>'+esc(d.deal_name)+'</b> · '+w+'<br>'+esc(d.next_step))});
 live.filter(function(d){return d.waiting_on==='You'&&!(d.due_date&&days(D.today,d.due_date)<=7)}).forEach(function(d){out.push('<b>'+esc(d.deal_name)+'</b> · waiting on you<br>'+esc(d.next_step))});
 live.filter(function(d){return d.waiting_on!=='You'&&!d.due_date&&days(d.last_activity,D.today)>=5}).forEach(function(d){out.push('<b>'+esc(d.deal_name)+'</b> · <span class="late">no movement in '+days(d.last_activity,D.today)+' days</span><br>'+esc(d.next_step))});
 if(lastN(D.emails,7)===0)out.push('<b>New-borrower email</b> · <span class="late">none sent in 7 days</span>');
 var tx=lastN(D.texts,7);if(tx!==null&&tx<10)out.push('<b>Texts</b> · '+(tx?'only '+tx:'none')+' sent in the last 7 days');
 var c=by('Confirm').length;if(c)out.push('<b>'+pl(c,'deal')+' with no recent activity</b> · keep or close each one below');
 return out;
}
function form(d){
 function f(k,l,type,full){return '<label class="'+(full?'full':'')+'">'+l+'<input name="'+k+'" type="'+(type||'text')+'" value="'+esc(d[k])+'"'+(type==='number'?' min="0" step="any" inputmode="decimal"':'')+(k==='deal_name'?' required':'')+'></label>'}
 return '<form class="ed" data-key="'+esc(d.deal_key||'')+'">'+
  '<label>Stage<select name="stage">'+D.stages.map(function(s){return '<option'+(s===d.stage?' selected':'')+'>'+s+'</option>'}).join('')+'</select></label>'+
  '<label>Waiting on<input name="waiting_on" value="'+esc(d.waiting_on)+'" list="who"></label>'+
  '<label class="full">Next step<textarea name="next_step" rows="3">'+esc(d.next_step)+'</textarea></label>'+
  f('due_date','Due date','date')+f('closed_date','Date funded','date')+f('loan_request','Loan amount','number')+f('fee_est','ACP fee','number')+
  f('deal_name','Deal name')+f('city_state','City and state')+f('loan_type','Loan type','text',1)+
  '<div class="full"><button type="submit">Save</button> <span class="msg mut" role="status"></span></div></form>';
}
function deal(d){
 var bits=[d.loan_type,d.waiting_on?'waiting on '+(d.waiting_on==='You'?'you':d.waiting_on.toLowerCase()):'',d.stage==='Funded'?(d.closed_date?'funded '+nice(d.closed_date):'funding date not on file'):(d.last_activity?'last activity '+nice(d.last_activity):'')].filter(Boolean);
 return '<details class="deal" data-key="'+esc(d.deal_key)+'"'+(open[d.deal_key]?' open':'')+'><summary><span class="nm">'+esc(d.deal_name)+'</span><span class="am">'+(d.loan_request?usd(d.loan_request):'<span class="mut">Amount not set</span>')+'</span>'+
  '<span class="nx mut">'+esc(bits.join(' · '))+'</span><span class="nx">'+esc(d.next_step)+'</span></summary>'+
  '<p class="mut">'+[d.fee_est!=null?'ACP fee '+usd(d.fee_est)+(d.fee_basis?' ('+esc(d.fee_basis)+')':''):esc(d.fee_basis||'No fee on file'),d.docs_outstanding&&d.docs_outstanding!=='Pending'?'Still needed: '+esc(d.docs_outstanding):'',d.referral_source&&d.referral_source!=='Pending'?'Came from: '+esc(d.referral_source):''].filter(Boolean).join('<br>')+'</p>'+form(d)+'</details>';
}
function group(s,label){var a=by(s);if(!a.length)return '';a.sort(function(x,y){return (y.loan_request||0)-(x.loan_request||0)});
 var m=sum(a,'loan_request');return '<div class="stg"><span>'+(label||s)+' ('+a.length+')</span><span>'+(m?big(m):'')+'</span></div>'+a.map(deal).join('')}
function weeks(rows){
 var o=[];for(var i=7;i>=0;i--){var n=0,end=t(D.today)-i*7*864e5,st=end-6*864e5;(rows||[]).forEach(function(r){var x=t(r.d);if(x>=st&&x<=end)n+=r.n});
  o.push([new Date(st).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}),n,'Week of '+new Date(st).toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'})])}return o}
function bars(o,unit){var mx=Math.max.apply(null,o.map(function(x){return x[1]}).concat([1]));
 return o.map(function(x){return '<div class="bar" title="'+esc(x[2]||x[0])+': '+x[1]+' '+unit+'"><span class="mut">'+esc(x[0])+'</span><span>'+(x[1]?'<i style="width:'+Math.max(1,x[1]/mx*78)+'%"></i>':'')+'<em>'+x[1]+'</em></span></div>'}).join('')}

function render(){
 var live=D.deals.filter(function(d){return LIVE.indexOf(d.stage)>=0}),funded=by('Funded'),
  test=funded.filter(function(d){return d.closed_date>='2026-10-17'&&d.closed_date<='2027-01-15'}).length,left=days(D.today,'2027-01-15'),
  sized=live.filter(function(d){return d.loan_request}),fees=live.filter(function(d){return d.fee_est!=null}),ff=funded.filter(function(d){return d.fee_est!=null}),T=todo(live),R=D.reach||{};
 document.getElementById('asof').textContent=new Date(t(D.today)).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
 var h='<div class="nums">'+
  '<div><b>'+pl(funded.length,'loan')+' funded</b><span>'+test+' of 3 in your 90-day test'+(left>=0?', '+pl(left,'day')+' left':'')+'</span></div>'+
  '<div><b>'+usd(sum(funded,'fee_est'))+'</b><span>ACP fees on funded loans ('+ff.length+' of '+funded.length+' on file)</span></div>'+
  '<div><b>'+big(sum(live,'loan_request'))+'</b><span>live loans, '+sized.length+' of '+live.length+' sized</span></div>'+
  '<div><b>'+usd(sum(live,'fee_est'))+'</b><span>ACP fees if '+pl(fees.length,'live deal')+' all close</span></div></div>';
 h+='<h2>Funded</h2>'+(funded.length?funded.sort(function(a,b){return (b.closed_date||'')<(a.closed_date||'')?-1:1}).map(deal).join(''):'<p>No funded loans yet.</p>');
 h+='<h2>Do next</h2>'+(T.length?'<ul class="todo"><li>'+T.join('</li><li>')+'</li></ul>':'<p>Nothing due, stalled or waiting on you.</p>');
 h+='<div class="row"><h2>Deals</h2><button class="alt" id="add">Add a deal</button></div><div id="new"></div><p class="mut" style="margin:0">Tap a deal to change its stage, next step or date.</p>'+
  LIVE.map(function(s){return group(s)}).join('')+group('Confirm','No recent activity: keep or close')+
  (by('Closed out').length?'<details style="margin-top:18px"><summary style="cursor:pointer;padding:10px 0">Closed out ('+by('Closed out').length+')</summary>'+by('Closed out').map(deal).join('')+'</details>':'');
 h+='<h2>How each part of the business is doing</h2>'+(D.findings||[]).map(function(f){var s=f.done?'Fixed':f.status;
  return '<div class="fd"><span class="st '+esc(s)+'">'+esc(s)+'</span><div class="tx"><b>'+esc(f.area)+'</b><p>'+esc(f.finding)+'</p>'+(f.fix?'<p><b>'+(f.status==='Working'?'Next':'Fix')+':</b> '+esc(f.fix)+'</p>':'')+'<p class="mut">Reviewed '+nice(f.as_of)+'</p></div>'+
   (f.status==='Working'?'<span></span>':'<button class="alt" data-find="'+f.id+'" data-done="'+(f.done?0:1)+'">'+(f.done?'Reopen':'Mark fixed')+'</button>')+'</div>'}).join('');
 h+='<h2>Outreach</h2><p>'+(R.people!=null?R.texts+' texts to '+R.people+' people so far. '+(D.opened||0)+' opened their rate page and '+R.replied+' are logged as replying.':'Text totals could not be loaded.')+
  (D.sender&&(Date.now()-Date.parse(D.sender.replace(' ','T')+'Z'))>864e5?' <span class="late">Your Mac has not checked in to send texts for over a day.</span>':'')+'</p>'+
  '<div class="two"><div><h3>Texts sent per week</h3>'+(D.texts?bars(weeks(D.texts),'texts'):'Could not load')+'</div><div><h3>Campaign emails sent per week</h3>'+(D.emails?bars(weeks(D.emails),'emails'):'Could not load')+'</div></div>';
 h+='<h2>Website</h2><div class="two"><div><h3>Requests in the last 60 days</h3>'+(D.leads?(D.leads.length?D.leads.map(function(l){return '<div class="lead"><b>'+esc(l.who||'No name')+'</b> · '+esc(l.kind)+' · '+nice(l.created_at.slice(0,10))+'<br><span class="mut">'+esc(String(l.what||'').slice(0,140))+'</span></div>'}).join(''):'None'):'Could not load')+'</div>'+
  '<div><h3>Calculator visitors per month</h3>'+(D.visits?bars(D.visits.map(function(v){return [new Date(v.m+'-15T12:00:00Z').toLocaleDateString('en-US',{month:'short',timeZone:'UTC'}),v.n]}),'visitors'):'Could not load')+'<p class="mut">Counted by internet address, so your own visits are included.</p></div></div>'+
  '<datalist id="who"><option>You</option><option>Borrower</option><option>Lenders</option><option>Title</option></datalist>';
 app.innerHTML=h;
}
function load(){return fetch('/dashboard/api/data').then(function(r){if(r.status===401){location.reload();throw 0}return r.json()}).then(function(j){if(!j.deals)throw 1;D=j;render()}).catch(function(e){if(e!==0)app.innerHTML='<p class="late">Could not load the dashboard. Reload the page to try again.</p>'})}
function post(p,b){return fetch('/dashboard/api/'+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()})}
app.addEventListener('toggle',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-key');if(k)open[k]=e.target.open},true);
app.addEventListener('click',function(e){
 var b=e.target.closest('[data-find]');if(b){b.disabled=true;post('finding',{id:b.getAttribute('data-find'),done:b.getAttribute('data-done')==='1'}).then(load);return}
 if(e.target.id==='add'){var n=document.getElementById('new');n.innerHTML=n.innerHTML?'':form({stage:'New inquiry'});if(n.innerHTML)n.querySelector('select').focus()}});
app.addEventListener('submit',function(e){e.preventDefault();var f=e.target,b={deal_key:f.getAttribute('data-key')},m=f.querySelector('.msg');new FormData(f).forEach(function(v,k){b[k]=v});m.textContent='Saving';
 post('deal',b).then(function(j){if(!j.ok){m.textContent=j.error||'Not saved';return}open[b.deal_key]=false;return load()}).catch(function(){m.textContent='Not saved. Check your connection and try again.'})});
document.getElementById('out').addEventListener('click',function(){post('logout',{}).then(function(){location.reload()})});
load();
})();`;
