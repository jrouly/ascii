import {
  type Handler,
  type Interceptor,
  adaptExpressMiddleware,
  loggingInterceptor,
  runServer,
} from "@jrouly.io/lib-http";
import { Template } from "./template.ts";
import helmet from "helmet";

const template = Template.load("dickbutt");

const handler: Handler = async (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=UTF-8",
    "Cache-Control": "no-cache, no-transform",
    Server: template.name,
  });
  res.flushHeaders();

  const overlay = decodeURIComponent(req.url?.replace(/^\//, "") ?? "");

  res.write(template.applyOverlay(overlay));
  res.end();
};

const interceptors: Interceptor[] = [
  adaptExpressMiddleware(helmet()),
  loggingInterceptor,
];

runServer({
  handler,
  interceptors,
  port: 8080,
  hostname: "0.0.0.0",
});
