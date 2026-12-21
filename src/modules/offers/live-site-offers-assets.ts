/**
 * Styles for offer banners and popups. `--wbo-primary` is the website's theme colour; each offer's own design adds
 * `--wbo-c` (colour) with `--wbo-on` (readable text on it), `--wbo-t` (text), `--wbo-b` / `--wbo-bt` (button).
 * Kept below the chat widget.
 */
export const OFFERS_CSS = `
.wbo-item{--c:var(--wbo-c,var(--wbo-primary));--fg:var(--wbo-t,var(--wbo-on,#fff));--bb:var(--wbo-b,#fff);--bf:var(--wbo-bt,var(--c));--k:1;--r:14px;--rb:9px;font-family:var(--wb-font-body,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif);line-height:1.4;-webkit-font-smoothing:antialiased}
.wbo-item *{box-sizing:border-box}
.wbo-root [hidden],.wbo-item[hidden]{display:none!important}
.wbo-light{--fg:var(--wbo-t,#0f172a);--bb:var(--wbo-b,var(--c));--bf:var(--wbo-bt,var(--wbo-on,#fff))}
.wbo-square{--r:0px;--rb:0px}
.wbo-round{--r:26px;--rb:999px}
.wbo-s-small{--k:.88}
.wbo-s-large{--k:1.2}
.wbo-face{background:var(--c);color:var(--fg)}
.wbo-gradient .wbo-face{background:linear-gradient(120deg,var(--c),color-mix(in srgb,var(--c) 58%,#000))}
.wbo-light .wbo-face{background:#fff}
.wbo-ticket .wbo-face:not(.wbo-cover){outline:2px dashed color-mix(in srgb,var(--fg) 55%,transparent);outline-offset:-7px}
.wbo-bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147482000;width:min(calc(760px*var(--k)),calc(100% - 24px));animation:wbo-up .35s ease-out;--wbo-x:-50%}
.wbo-strip{position:relative;display:flex;align-items:center;gap:14px;padding:calc(12px*var(--k)) 44px calc(12px*var(--k)) 18px;border-radius:var(--r);box-shadow:0 18px 40px -12px rgba(15,23,42,.45)}
.wbo-light .wbo-strip{border:1px solid color-mix(in srgb,var(--c) 45%,#e2e8f0);border-left:5px solid var(--c)}
.wbo-ticket .wbo-strip{padding-block:calc(18px*var(--k));padding-left:24px}
.wbo-thumb{flex:none;width:calc(52px*var(--k));height:calc(52px*var(--k));object-fit:cover;border-radius:min(var(--r),12px)}
.wbo-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;line-height:1.35}
.wbo-text strong{font-size:calc(15px*var(--k));font-weight:700}
.wbo-text span{font-size:calc(13px*var(--k));opacity:.9}
.wbo-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wbo-tag,.wbo-left{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:999px;border:1px solid currentColor;font-size:calc(13px*var(--k));font-weight:700;letter-spacing:.02em;white-space:nowrap}
.wbo-left{border-color:transparent;background:color-mix(in srgb,currentColor 16%,transparent);font-variant-numeric:tabular-nums}
.wbo-light .wbo-tag{color:var(--c)}
.wbo-btn{display:inline-flex;align-items:center;padding:calc(8px*var(--k)) calc(14px*var(--k));border-radius:var(--rb);background:var(--bb);color:var(--bf);font-size:calc(13px*var(--k));font-weight:700;text-decoration:none;white-space:nowrap}
.wbo-btn:hover{filter:brightness(.95)}
.wbo-x{position:absolute;top:8px;right:8px;width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer;opacity:.85;z-index:2}
.wbo-x:hover{opacity:1;background:color-mix(in srgb,currentColor 15%,transparent)}
.wbo-top{position:relative;z-index:2147480900}
.wbo-top .wbo-strip{justify-content:center;border-radius:0;box-shadow:none;text-align:center}
.wbo-top.wbo-light .wbo-strip{border-width:0 0 3px;border-color:var(--c)}
.wbo-top .wbo-text{flex:0 1 auto;flex-flow:row wrap;justify-content:center;align-items:baseline;gap:2px 10px}
.wbo-top.wbo-under-deco .wbo-strip{padding-top:34px}
.wbo-corner{left:16px;transform:none;--wbo-x:0;width:min(calc(330px*var(--k)),calc(100% - 24px))}
.wbo-corner .wbo-strip{flex-direction:column;align-items:flex-start;padding:18px 44px 18px 18px}
.wbo-corner .wbo-thumb{width:calc(100% + 26px);height:140px}
.wbo-pop{position:fixed;inset:0;z-index:2147482500;display:grid;place-items:center;padding:16px;background:rgba(15,23,42,.55);animation:wbo-fade .25s ease-out}
.wbo-card{position:relative;width:min(calc(440px*var(--k)),100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:calc(var(--r)*1.3);box-shadow:0 30px 60px -20px rgba(15,23,42,.5);animation:wbo-up .3s ease-out}
.wbo-img{display:block;width:100%;max-height:260px;object-fit:cover}
.wbo-img~.wbo-x{background:rgba(255,255,255,.9);color:#0f172a}
.wbo-body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:calc(26px*var(--k)) 24px calc(24px*var(--k));text-align:center}
.wbo-body h2{margin:0;font-family:var(--wb-font-heading,inherit);font-size:calc(22px*var(--k));line-height:1.25;font-weight:800;color:inherit}
.wbo-body p{margin:0;font-size:calc(15px*var(--k));line-height:1.55;opacity:.8;color:inherit}
.wbo-body .wbo-btn{padding:11px 20px;font-size:calc(14px*var(--k))}
.wbo-side{width:min(calc(680px*var(--k)),100%);display:grid;grid-template-columns:1fr 1fr}
.wbo-side .wbo-img{height:100%;min-height:300px;max-height:none}
.wbo-cover{color:var(--wbo-t,#fff)}
.wbo-cover .wbo-img{position:absolute;inset:0;height:100%;max-height:none}
.wbo-cover .wbo-body{position:relative;min-height:380px;justify-content:flex-end;background:linear-gradient(rgba(15,23,42,.1),rgba(15,23,42,.82))}
.wbo-cover .wbo-tag{color:inherit}
@keyframes wbo-up{from{opacity:0;transform:translate(var(--wbo-x,0),12px)}to{opacity:1;transform:translate(var(--wbo-x,0),0)}}
@keyframes wbo-fade{from{opacity:0}to{opacity:1}}
body.wbo-has-bar{padding-bottom:96px}
@media (max-width:640px){
  .wbo-bar{bottom:10px}
  .wbo-corner{left:12px}
  .wbo-strip,.wbo-corner .wbo-strip{flex-wrap:wrap;gap:10px;padding:12px 40px 12px 14px}
  .wbo-ticket .wbo-strip{padding:18px 42px 18px 20px}
  .wbo-corner .wbo-strip{flex-wrap:nowrap}
  .wbo-corner .wbo-thumb{height:90px}
  .wbo-bar:not(.wbo-corner) .wbo-text{flex-basis:calc(100% - 80px)}
  .wbo-bar .wbo-actions{flex:1 0 100%}
  .wbo-bar .wbo-actions .wbo-btn{flex:1;justify-content:center}
  .wbo-corner .wbo-actions{flex:none;width:100%}
  .wbo-top .wbo-thumb{display:none}
  .wbo-top .wbo-text{flex-basis:100%}
  .wbo-top .wbo-actions{justify-content:center}
  .wbo-side{grid-template-columns:1fr}
  .wbo-side .wbo-img{min-height:0;height:180px}
  body.wbo-has-bar{padding-bottom:150px}
}
@media (prefers-reduced-motion:reduce){.wbo-bar,.wbo-pop,.wbo-card{animation:none}}
`;
