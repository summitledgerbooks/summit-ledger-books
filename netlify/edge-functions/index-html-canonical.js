// Redirect literal /index.html URLs to the trailing-slash directory canonical.
// Scoped to those request paths only. Pretty URLs serves /path/ from
// /path/index.html without a new request, so this does not re-enter and loop.
//
// The target is built on the request origin. A path that starts with "//" or
// uses "\" is protocol-relative in the WHATWG parser, so those requests are
// left alone instead of redirected.
const CANONICAL_PATH = /^\/(?:[^/]+\/)*$/;

export default async (request) => {
  const url = new URL(request.url);
  const { pathname, search } = url;

  if (!pathname.endsWith("/index.html")) return;
  if (pathname.includes("//") || pathname.includes("\\")) return;
  if (/[\u0000-\u0020]/.test(pathname)) return;

  const canonicalPath = pathname.slice(0, -"index.html".length);
  if (!CANONICAL_PATH.test(canonicalPath)) return;
  if (search.includes("\\") || /[\r\n]/.test(search)) return;

  const target = new URL(url.origin);
  target.pathname = canonicalPath;
  target.search = search;
  if (target.origin !== url.origin || target.pathname !== canonicalPath) return;

  return Response.redirect(target, 301);
};

export const config = {
  pattern: "^/(?:[^/]+/)*index\\.html$",
};
