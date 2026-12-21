import { afterEach, describe, expect, it, vi } from "vitest";
import { createRequestQueue, createThrottle } from "./throttle";

function throttle() {
  return createThrottle({ gap: 400, limits: [{ limit: 30, window: 60_000 }] });
}

describe("createThrottle", () => {
  it("lets the first request go at once", () => {
    const { book } = throttle();
    expect(book(1000)).toBe(0);
  });

  it("spaces requests made together by the gap", () => {
    const { book } = throttle();
    expect([book(1000), book(1000), book(1000), book(1000)]).toEqual([0, 400, 800, 1200]);
  });

  it("waits only for what is left of the gap", () => {
    const { book } = throttle();
    book(1000);
    expect(book(1250)).toBe(150);
  });

  it("does not wait once the gap has passed", () => {
    const { book } = throttle();
    book(1000);
    expect(book(2000)).toBe(0);
  });

  it("holds the request over the limit until a window after the oldest one", () => {
    const { book } = throttle();
    for (let index = 0; index < 30; index++) book(1000);

    expect(book(1000)).toBe(60_000);
  });

  it("does not wait for a request made after the window", () => {
    const { book } = throttle();
    for (let index = 0; index < 30; index++) book(1000);

    expect(book(1000 + 12_000 + 60_000)).toBe(0);
  });

  it("holds the request until every limit has room", () => {
    const { book } = createThrottle({
      gap: 0,
      limits: [
        { limit: 3, window: 60_000 },
        { limit: 5, window: 3_600_000 },
      ],
    });
    for (let index = 0; index < 3; index++) book(0);
    expect(book(0)).toBe(60_000);
    book(60_000);
    expect(book(60_000)).toBe(3_600_000 - 60_000);
  });

  it("holds every request until the end of a pause", () => {
    const { book, pauseUntil } = throttle();
    pauseUntil(31_000);

    expect(book(1000)).toBe(30_000);
    expect(book(1000)).toBe(30_400);
  });

  it("tells the delay without taking the turn", () => {
    const { book, delayFor } = throttle();
    book(1000);

    expect(delayFor(1000)).toBe(400);
    expect(delayFor(1000)).toBe(400);
    expect(book(1000)).toBe(400);
  });
});

describe("createRequestQueue", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  function queue(limit = 30, maxWait = 10_000) {
    vi.useFakeTimers();
    return createRequestQueue({
      gap: 300,
      limits: [{ limit, window: 60_000 }],
      maxWait,
      tooLong: () => new Error("Too long"),
    });
  }

  function startTimes(turns: Promise<void>[]) {
    const origin = Date.now();
    const times: number[] = [];
    turns.forEach((turn) => turn.then(() => times.push(Date.now() - origin), () => {}));
    return times;
  }

  it("lets requests made together start one gap apart", async () => {
    const { takeTurn } = queue();
    const times = startTimes([takeTurn(), takeTurn(), takeTurn()]);

    await vi.advanceTimersByTimeAsync(1000);
    expect(times).toEqual([0, 300, 600]);
  });

  it("gives the turn of a cancelled request to the next one", async () => {
    const { takeTurn } = queue();
    const controller = new AbortController();
    const first = takeTurn();
    const second = takeTurn(controller.signal);
    const third = takeTurn();
    const times = startTimes([first, third]);
    controller.abort();

    await expect(second).rejects.toThrow();
    await vi.advanceTimersByTimeAsync(1000);
    expect(times).toEqual([0, 300]);
  });

  it("rejects a cancelled request with the reason of its signal", async () => {
    const { takeTurn } = queue();
    const controller = new AbortController();
    takeTurn();
    const second = takeTurn(controller.signal);
    controller.abort(new Error("Page left"));

    await expect(second).rejects.toThrow("Page left");
  });

  it("rejects at once a request whose signal is already aborted", async () => {
    const { takeTurn } = queue();
    const controller = new AbortController();
    controller.abort(new Error("Page left"));

    await expect(takeTurn(controller.signal)).rejects.toThrow("Page left");
  });

  it("fails the waiting requests when their turn is further away than the longest wait", async () => {
    const { takeTurn } = queue(2, 1000);
    const times = startTimes([takeTurn(), takeTurn()]);
    const third = takeTurn();
    third.catch(() => {});

    await vi.advanceTimersByTimeAsync(1000);
    expect(times).toEqual([0, 300]);
    await expect(third).rejects.toThrow("Too long");
  });

  it("holds the waiting requests while the queue is paused", async () => {
    const { takeTurn, pause } = queue(30, 60_000);
    pause(30_000);
    const times = startTimes([takeTurn(), takeTurn()]);

    await vi.advanceTimersByTimeAsync(31_000);
    expect(times).toEqual([30_000, 30_300]);
  });
});
