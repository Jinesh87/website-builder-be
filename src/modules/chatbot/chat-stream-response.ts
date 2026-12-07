import type { Response } from "express";
import type { ChatStreamEvent } from "./chatbot.types.js";

/**
 * Opens a newline-delimited JSON response for a streamed reply.
 * The signal aborts when the visitor closes the page, which stops the AI request too.
 */
export function openChatStream(res: Response): { emit: (event: ChatStreamEvent) => void; signal: AbortSignal; end: () => void } {
  const controller = new AbortController();
  res.on("close", () => {
    if (!res.writableFinished) controller.abort();
  });
  res.status(200);
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  // Stops nginx from buffering the stream.
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();
  return {
    emit: (event) => {
      if (!res.writableEnded) res.write(`${JSON.stringify(event)}\n`);
    },
    signal: controller.signal,
    end: () => {
      if (!res.writableEnded) res.end();
    },
  };
}
