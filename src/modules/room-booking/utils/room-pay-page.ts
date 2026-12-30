/**
 * The guest's "pay balance" page: a small page of its own on the API host, linked from their booking emails. It
 * shows what is paid and what is due, and opens Razorpay Checkout for the balance.
 */
import { escapeHtml } from "../../email/templates/email.templates.js";
import { isStaying, type BalanceView } from "../types/room-booking.types.js";
import { dayLabel } from "./room-dates.js";

/** Razorpay Checkout needs its script, frames and its own API hosts; nothing else is loaded. */
export const PAY_PAGE_CSP = [
  "default-src 'self'",
  "img-src * data:",
  "style-src 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://cdn.razorpay.com",
  "frame-src https:",
  "connect-src 'self' https:",
  "form-action 'self' https:",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join("; ");

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function stateText(view: BalanceView): string {
  if (!isStaying(view.status)) return "This booking isn't active any more, so there's nothing to pay. Please contact the hotel if you have questions.";
  if (view.dueNowPaise <= 0) return "Thank you, this booking is paid in full. See you soon!";
  return "";
}

export function renderPayPage(view: BalanceView | null, problem?: string): string {
  const title = view ? `Pay balance – ${view.siteName}` : "Pay balance";
  const rows = view
    ? [
        ["Booking ID", view.reference],
        ["Guest", view.guestName],
        ["Check-in", dayLabel(view.checkIn)],
        ["Check-out", dayLabel(view.checkOut)],
        ["Rooms", view.rooms],
        ["Total", rupees(view.totalPaise)],
        ["Paid", rupees(view.paidPaise)],
      ]
        .map(([label, value]) => `<div class="row"><span>${escapeHtml(label!)}</span><b>${escapeHtml(value!)}</b></div>`)
        .join("")
    : "";
  const note = view ? stateText(view) : problem ?? "This payment link isn't valid. Please contact the hotel.";
  const due = view && !note;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:#f3f5f9;color:#1f2430}
main{max-width:460px;margin:40px auto;padding:0 16px}h1{font-size:15px;margin:0 0 14px;color:#4b5563;font-weight:600}
.card{background:#fff;border:1px solid #e3e7ee;border-radius:14px;padding:22px;box-shadow:0 8px 24px rgba(20,30,60,.06)}
h2{font-size:21px;margin:0 0 16px}.row{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-bottom:1px solid #eef1f5;font-size:14px}
.row span{color:#6b7280}.row b{font-weight:600;text-align:right}.due{display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 18px;font-size:15px}
.due b{font-size:24px}button{width:100%;padding:14px;border:0;border-radius:10px;background:#1f6feb;color:#fff;font-size:16px;font-weight:700;cursor:pointer}
button[disabled]{opacity:.6;cursor:wait}.msg{margin:14px 0 0;font-size:14px;line-height:1.5}.msg.bad{color:#b42318}.msg.good{color:#067647;font-weight:600}
.note{margin:16px 0 0;font-size:15px;line-height:1.55}small{display:block;margin-top:14px;color:#6b7280;font-size:12px;text-align:center}
</style></head><body><main>
<h1>${escapeHtml(view?.siteName ?? "")}</h1>
<div class="card">
<h2>${due ? (view!.dueIsAdvance ? "Pay the advance for your stay" : "Pay the balance for your stay") : "Your booking"}</h2>
${rows}
${due ? `<div class="due"><span>${view!.dueIsAdvance ? "Advance due now" : "Balance due"}</span><b data-due>${escapeHtml(rupees(view!.dueNowPaise))}</b></div>
${view!.dueIsAdvance ? `<p class="note" style="margin:-8px 0 16px;font-size:13px;color:#6b7280">The rest, ${escapeHtml(rupees(view!.balancePaise - view!.dueNowPaise))}, can be paid later.</p>` : ""}
<button type="button" data-pay>Pay ${escapeHtml(rupees(view!.dueNowPaise))}</button>
<p class="msg" data-msg role="status"></p>
<small>Secure payment by Razorpay. You can also pay at the hotel.</small>` : `<p class="note">${escapeHtml(note)}</p>`}
</div></main>
${due ? `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
<script>
(function(){
  var btn=document.querySelector("[data-pay]"),msg=document.querySelector("[data-msg]"),base=location.pathname.replace(/\\/$/,"");
  function say(text,kind){msg.textContent=text;msg.className="msg"+(kind?" "+kind:"");}
  function post(path,body){return fetch(base+path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body||{})}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error((d&&d.error&&d.error.message)||(d&&d.message)||"Something went wrong. Please try again.");return d;});});}
  btn.addEventListener("click",function(){
    btn.disabled=true;say("Opening the payment window…");
    post("/start").then(function(d){
      var c=d.checkout;
      if(!window.Razorpay)throw new Error("The payment window couldn't load. Check your connection and try again.");
      var rz=new window.Razorpay({key:c.keyId,order_id:c.razorpayOrderId,amount:c.amountPaise,currency:c.currency,name:c.businessName,description:"Booking "+c.reference,prefill:c.prefill,
        handler:function(p){say("Confirming your payment…");post("/confirm",{razorpayOrderId:p.razorpay_order_id,razorpayPaymentId:p.razorpay_payment_id,razorpaySignature:p.razorpay_signature||""}).then(function(){location.reload();}).catch(function(e){btn.disabled=false;say(e.message,"bad");});},
        modal:{ondismiss:function(){btn.disabled=false;say("");}}});
      rz.on("payment.failed",function(r){btn.disabled=false;say((r&&r.error&&r.error.description)||"The payment didn't go through. Please try again.","bad");});
      say("");rz.open();
    }).catch(function(e){btn.disabled=false;say(e.message,"bad");});
  });
})();
</script>` : ""}
</body></html>`;
}
