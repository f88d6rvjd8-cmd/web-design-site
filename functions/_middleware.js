// Sends visitors on the old Cloudflare address (aion-web-design.pages.dev) to the real domain,
// so search engines only see one copy of the site. Branch previews such as
// trades-and-local-seo.aion-web-design.pages.dev are left alone.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === "aion-web-design.pages.dev") {
    return Response.redirect("https://aionwebdesign.co.uk" + url.pathname + url.search, 301);
  }
  return next();
}
