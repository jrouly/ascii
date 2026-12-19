import type { Handler, Interceptor } from "./lib/handler.ts";
import { loggingInterceptor } from "./lib/interceptors/logging.ts";
import { runServer } from "./lib/server.ts";
import { Template } from "./template.ts";

const template = Template.load("dickbutt");

const handler: Handler = async (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=UTF-8",
    "Cache-Control": "no-cache, no-transform",
    server: template.name,
  });
  res.flushHeaders();

  const overlay = decodeURIComponent(req.url?.replace(/^\//, "") ?? "");

  res.write(template.applyOverlay(overlay));
  res.end();
};

const interceptors: Interceptor[] = [loggingInterceptor];

runServer({
  handler,
  interceptors,
  port: 8080,
  hostname: "0.0.0.0",
});
