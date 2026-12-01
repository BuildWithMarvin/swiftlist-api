export function matchRoute(routes, method, pathname) {
  const methodRoutes = routes[method];
  if (!methodRoutes) return [null, {}];


  if (methodRoutes[pathname]) {
    return [methodRoutes[pathname], {}];
  }

 
  const urlParts = pathname.split('/').filter(Boolean);

  for (const [routeKey, handler] of Object.entries(methodRoutes)) {
    if (!routeKey.includes(':')) continue;

    const routeParts = routeKey.split('/').filter(Boolean);
    if (routeParts.length !== urlParts.length) continue;

    const params = {};
    let match = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        params[routeParts[i].slice(1)] = decodeURIComponent(urlParts[i]);
      } else if (routeParts[i] !== urlParts[i]) {
        match = false;
        break;
      }
    }

    if (match) return [handler, params];
  }

  return [null, {}];
}