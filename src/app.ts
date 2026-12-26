import http, { type IncomingMessage, type ServerResponse } from "http";
import url from "url";
import { performance, PerformanceObserver } from "perf_hooks";
import routeRequest from "./routers/router.js"

const app = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {
  const start = performance.now();
  const parsedUrl = url.parse(req.url ?? "/", true);

  res.on("finish", () => {
    const end = performance.now();
    const time = (end - start).toFixed(3);
    console.log(`time for ${parsedUrl.pathname} reguest: ${time}`);
  });
  try {
    await routeRequest(req, res, parsedUrl);
  } catch (err) {
    console.error('[Global Error Catcher]:', err);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Internal Server Error");
  }
});

export default app;
