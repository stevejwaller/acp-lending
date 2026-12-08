// ACP Lending - POST /double-close/submit. Added 8 Dec 2026.
// Double-close (transactional) funding request from /double-close-funding: emails Steve
// (reply-to = wholesaler) and logs to D1 double_close_requests. The wholesaler gets no email.
// Numbers first; documents are asked for by Steve once the deal is reviewed.
import { sendMail, EMAIL_RE, STEVE, clip, sameOrigin } from "../_lib/mailer.js";

const DDL = `CREATE TABLE IF NOT EXISTS double_close_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, phone TEXT,
  address TEXT, ab_price TEXT, bc_price TEXT, closing_date TEXT, entity TEXT,
  title_company TEXT, notes TEXT, fee_estimate TEXT, status TEXT NOT NULL DEFAULT 'New', ip TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')))`;

const money = n => "$" + Math.round(n).toLocaleString("en-US");
const num = s => { const v = parseFloat(String(s).replace(/[^0-9.]/g, "")); return isFinite(v) ? v : 0; };

// Fee shown on the page: 2.5% of the amount funded, $2,500 minimum, plus a $595 document fee.
function feeLine(ab) {
  if (!ab) return "n/a";
  const fee = Math.max(ab * 0.025, 2500);
  return `${money(fee)} + $595 doc fee = ${money(fee + 595)}`;
}

export async function onRequestPost({ request, env }) {
  const back = q => Response.redirect(new URL("/double-close-funding?" + q + "#dc-box", request.url).toString(), 303);
  if (!sameOrigin(request)) return back("error=send");
  const form = await request.formData();
  const g = (k, n) => clip(form.get(k), n || 200);
  if (g("website")) return back("sent=1"); // bot trap
  const d = {
    name: g("name", 120), email: g("email"), phone: g("phone", 40), address: g("address", 200),
    ab_price: g("ab_price", 40), bc_price: g("bc_price", 40), closing_date: g("closing_date", 20),
    entity: g("entity", 40), title_company: g("title_company", 160),
    notes: String(form.get("notes") || "").trim().slice(0, 2000),
  };
  if (!d.name || !EMAIL_RE.test(d.email) || !d.phone || !d.address || !d.ab_price ||
      !d.bc_price || !d.closing_date || !d.entity) return back("error=missing");
  const ab = num(d.ab_price), bc = num(d.bc_price);
  if (ab > 1000000) return back("error=max");
  const fee = feeLine(ab);
  const spread = ab && bc ? money(bc - ab) : "n/a";
  const ip = request.headers.get("CF-Connecting-IP") || "";

  if (env.DB) {
    try {
      await env.DB.prepare(DDL).run();
      await env.DB.prepare(
        "INSERT INTO double_close_requests (name,email,phone,address,ab_price,bc_price,closing_date,entity,title_company,notes,fee_estimate,ip) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)"
      ).bind(d.name, d.email, d.phone, d.address, d.ab_price, d.bc_price, d.closing_date, d.entity, d.title_company, d.notes, fee, ip).run();
    } catch (e) { /* logging must never block the email */ }
  }

  const res = await sendMail(env, {
    to: STEVE, replyTo: d.email,
    subject: `Double-close request: ${d.address}, A-B ${d.ab_price}, closing ${d.closing_date}`,
    text: [
      "New double-close funding request from acp-lending.com/double-close-funding",
      "",
      `Name: ${d.name}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
      `Property: ${d.address}`,
      `A-B purchase price: ${d.ab_price}`, `B-C resale price: ${d.bc_price}`, `Spread: ${spread}`,
      `Target closing: ${d.closing_date}`, `Buying entity: ${d.entity}`,
      `Title company: ${d.title_company || "(not given)"}`,
      `Fee as shown on the page: ${fee}`,
      "", "Notes:", d.notes || "(none given)",
      "", "Docs not requested yet. Reply to this email to reach the wholesaler.",
    ].join("\n"),
  });
  if (!res || res.ok === false) return back("error=send");
  return back("sent=1");
}

export async function onRequestGet({ request }) {
  return Response.redirect(new URL("/double-close-funding", request.url).toString(), 302);
}
