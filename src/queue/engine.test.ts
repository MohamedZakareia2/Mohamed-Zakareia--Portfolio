import { describe, expect, it } from "vitest";
import { advance, callOrder, initialQueue, myStatus, takeTicket, type QueueState } from "./engine";

const run = (state: QueueState, steps: number) => {
  let next = state;
  for (let i = 0; i < steps; i++) next = advance(next);
  return next;
};

describe("queue engine", () => {
  it("calls by priority, then by arrival", () => {
    const { waiting } = initialQueue().desks.reception;
    expect(callOrder(waiting).map((t) => t.number)).toEqual([18, 17, 19]);
  });

  it("puts an emergency ahead of everyone and a normal ticket last", () => {
    expect(myStatus(takeTicket(initialQueue(), "emergency"))).toMatchObject({ kind: "waiting", ahead: 0 });
    expect(myStatus(takeTicket(initialQueue(), "normal"))).toMatchObject({ kind: "waiting", ahead: 3 });
  });

  it("does not mutate the previous state", () => {
    const state = initialQueue();
    advance(takeTicket(state, "booked"));
    expect(state).toEqual(initialQueue());
  });

  it("moves an emergency ticket through every stage, one desk per round", () => {
    let state = run(takeTicket(initialQueue(), "emergency"), 3);
    expect(myStatus(state)).toMatchObject({ kind: "serving", stage: "reception" });
    state = run(state, 3);
    expect(myStatus(state)).toMatchObject({ stage: "exam" });
    state = run(state, 10);
    expect(myStatus(state)).toMatchObject({ kind: "done" });
  });

  it("eventually serves a normal ticket and never duplicates one", () => {
    let state = takeTicket(initialQueue(), "normal");
    for (let i = 0; i < 120; i++) {
      state = advance(state);
      const numbers = Object.values(state.desks).flatMap((d) => [d.serving, ...d.waiting].flatMap((t) => t?.number ?? []));
      expect(new Set(numbers).size).toBe(numbers.length);
    }
    expect(myStatus(state).kind).toBe("done");
  });
});
