export const STAGES = ["reception", "exam", "results"] as const;
export type Stage = (typeof STAGES)[number];

export const PRIORITIES = ["normal", "booked", "emergency"] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Ticket {
  number: number;
  priority: Priority;
  mine: boolean;
}

export interface Desk {
  serving: Ticket | null;
  /** In arrival order. Priority decides who is called, not where they sit in this list. */
  waiting: Ticket[];
}

export interface QueueState {
  desks: Record<Stage, Desk>;
  nextNumber: number;
  step: number;
  mine: { number: number; done: boolean } | null;
}

const RANK: Record<Priority, number> = { emergency: 0, booked: 1, normal: 2 };
const MIN_WAITING = 3;

/** Highest priority first; Array.prototype.sort is stable, so equals keep arrival order. */
export function callOrder(waiting: Ticket[]): Ticket[] {
  return [...waiting].sort((a, b) => RANK[a.priority] - RANK[b.priority]);
}

const ticket = (number: number, priority: Priority = "normal"): Ticket => ({ number, priority, mine: false });

export function initialQueue(): QueueState {
  return {
    desks: {
      reception: { serving: ticket(16), waiting: [ticket(17), ticket(18, "booked"), ticket(19)] },
      exam: { serving: ticket(14), waiting: [ticket(15)] },
      results: { serving: ticket(12), waiting: [ticket(13)] },
    },
    nextNumber: 20,
    step: 0,
    mine: null,
  };
}

export function takeTicket(state: QueueState, priority: Priority): QueueState {
  const added: Ticket = { number: state.nextNumber, priority, mine: true };
  const { reception } = state.desks;
  return {
    ...state,
    desks: { ...state.desks, reception: { ...reception, waiting: [...reception.waiting, added] } },
    nextNumber: state.nextNumber + 1,
    mine: { number: added.number, done: false },
  };
}

/** Finishes one desk's ticket, passes it to the next stage, and calls the next person. */
export function advance(state: QueueState): QueueState {
  // Last stage first, so a ticket never crosses two desks in one round.
  const index = STAGES.length - 1 - (state.step % STAGES.length);
  const stage = STAGES[index];
  const desks = { ...state.desks };
  let { nextNumber, mine } = state;

  const finished = desks[stage].serving;
  if (finished) {
    const next = STAGES[index + 1];
    if (next) desks[next] = { ...desks[next], waiting: [...desks[next].waiting, finished] };
    else if (mine?.number === finished.number) mine = { ...mine, done: true };
  }

  const called = callOrder(desks[stage].waiting)[0] ?? null;
  desks[stage] = { serving: called, waiting: desks[stage].waiting.filter((t) => t !== called) };

  if (desks.reception.waiting.length < MIN_WAITING) {
    const priority: Priority = nextNumber % 5 === 0 ? "booked" : "normal";
    desks.reception = { ...desks.reception, waiting: [...desks.reception.waiting, ticket(nextNumber, priority)] };
    nextNumber += 1;
  }

  return { desks, nextNumber, step: state.step + 1, mine };
}

export type MyStatus =
  | { kind: "none" }
  | { kind: "done"; number: number }
  | { kind: "serving"; number: number; stage: Stage }
  | { kind: "waiting"; number: number; stage: Stage; ahead: number };

export function myStatus({ mine, desks }: QueueState): MyStatus {
  if (!mine) return { kind: "none" };
  const { number } = mine;
  if (mine.done) return { kind: "done", number };
  for (const stage of STAGES) {
    if (desks[stage].serving?.number === number) return { kind: "serving", number, stage };
    const ahead = callOrder(desks[stage].waiting).findIndex((t) => t.number === number);
    if (ahead >= 0) return { kind: "waiting", number, stage, ahead };
  }
  return { kind: "none" };
}
