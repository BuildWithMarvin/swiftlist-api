import { attachUserToRequest } from "../middleware/sessions.js";
import { routes } from './routes.js';
import { matchRoute } from '../utils/findRoute.js';
/*
  TODO: Automate static file handling (images, CSS) to separate 
  asset delivery from core application routing logic as the app scales.
 */
const PUBLIC_ROUTES = ["/login", "/register", "/validate"];

async function routeRequest(req, res, parsedUrl) {
  // comment out for tests without a session
  await attachUserToRequest(req);

  // 1. pathname zuerst holen, bevor es genutzt wird
  const pathname = parsedUrl.pathname;

  const isPublicRoute =
    PUBLIC_ROUTES.includes(pathname) ||
    pathname.startsWith("/styles/") ||
    pathname.startsWith("/js/");

  if (!req.user && !isPublicRoute) {
    res.writeHead(302, { Location: "/login" });
    return res.end();
  }

 const method = req.method;
const [routeHandler, params] = matchRoute(routes, method, pathname);

if (routeHandler) {
  req.params = params;
  await routeHandler(req, res, parsedUrl);
} else {
  res.writeHead(404);
  res.end("Page not found");
}
}

export default routeRequest;
