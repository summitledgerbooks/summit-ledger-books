// Redirect literal /index.html URLs to the trailing-slash directory canonical.
// Scoped to those request paths only. Pretty URLs serves /path/ from
// /path/index.html without a new request, so this does not re-enter and loop.
export default async (request) => {
  const url = new URL(request.url);
  if (!url.pathname.endsWith("/index.html")) return;

  const canonicalPath = url.pathname.slice(0, -"index.html".length);
  const target = new URL(`${canonicalPath}${url.search}`, url.origin);
  return Response.redirect(target, 301);
};

export const config = {
  pattern: "^/(?:.+/)?index\\.html$",
};
