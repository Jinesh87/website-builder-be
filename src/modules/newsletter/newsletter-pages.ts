/** The small pages a subscriber lands on from the unsubscribe link. */
import { escapeHtml } from "../email/templates/email.templates.js";

type Page = { title: string; message: string; siteName?: string; siteUrl?: string; form?: { action: string; label: string } };

export function subscriptionPage({ title, message, siteName, siteUrl, form }: Page): string {
  const back = siteName && siteUrl ? `<a class="link" href="${escapeHtml(siteUrl)}">Go to ${escapeHtml(siteName)}</a>` : "";
  const action = form
    ? `<form method="post" action="${escapeHtml(form.action)}"><button type="submit">${escapeHtml(form.label)}</button></form>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f3f4f6; font-family: Arial, Helvetica, sans-serif; color: #1a1d23; }
    main { width: min(440px, calc(100% - 32px)); background: #fff; border: 1px solid #e3e5ea; border-radius: 10px; padding: 32px; text-align: center; }
    .brand { margin: 0 0 18px; font-weight: bold; color: #4b5160; }
    h1 { margin: 0 0 10px; font-size: 22px; }
    p { margin: 0 0 22px; line-height: 1.5; color: #4b5160; }
    button { border: 0; border-radius: 6px; background: #111827; color: #fff; font-size: 15px; font-weight: bold; padding: 12px 22px; cursor: pointer; }
    form { margin: 0 0 18px; }
    .link { color: #111827; font-size: 14px; }
  </style>
</head>
<body>
  <main>
    ${siteName ? `<p class="brand">${escapeHtml(siteName)}</p>` : ""}
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(message)}</p>
    ${action}
    ${back}
  </main>
</body>
</html>`;
}

export const LINK_EXPIRED = subscriptionPage({
  title: "Link not found",
  message: "This link is no longer valid. To subscribe again, sign up on the website.",
});
