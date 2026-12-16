import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";

type LimitOptions = {
  /** Requests handled at the same time on this server. */
  max: number;
  /** Requests that may wait for a turn; more than that get "busy" straight away. */
  maxWaiting: number;
  busyMessage: string;
};

/**
 * Lets only `max` of these requests run at once on this server; the rest wait their turn. Put it before the
 * upload middleware, so a waiting request has not read its file into memory yet. A turn ends when the response
 * has been sent or the client has gone away.
 */
export function limitConcurrent({ max, maxWaiting, busyMessage }: LimitOptions) {
  let running = 0;
  const waiting: (() => void)[] = [];

  function release() {
    running -= 1;
    const next = waiting.shift();
    if (next) next();
  }

  return (_req: Request, res: Response, next: NextFunction) => {
    const start = () => {
      running += 1;
      res.once("close", release);
      next();
    };
    if (running < max) {
      start();
      return;
    }
    if (waiting.length >= maxWaiting) {
      next(new AppError(503, busyMessage, "SERVER_BUSY"));
      return;
    }
    waiting.push(start);
    // Gave up while waiting (connection closed): drop out of the line.
    res.once("close", () => {
      const index = waiting.indexOf(start);
      if (index >= 0) waiting.splice(index, 1);
    });
  };
}
