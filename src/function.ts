import { Template } from "./template.ts";
import {
  type FunctionHandler,
  startDebugScalewayServer,
} from "@jrouly.io/lib-http";

const template = Template.load("dickbutt");

export const handler: FunctionHandler = async (event) => {
  const overlay = decodeURIComponent(event.path.replace(/^\//, ""));

  return {
    statusCode: 200,
    body: template.applyOverlay(overlay),
    headers: {
      "Content-Type": "text/plain; charset=UTF-8",
      "Cache-Control": "no-cache, no-transform",
      Server: template.name,
    },
  };
};

await startDebugScalewayServer(handler, import.meta.url);
