import { useEffect, useState } from "react";
import type { Copy } from "../content/en";
import { advance, callOrder, initialQueue, myStatus, PRIORITIES, STAGES, takeTicket, type Priority, type Ticket } from "./engine";

const STEP_MS = 1800;
const VISIBLE_WAITING = 4;
const pad = (number: number) => String(number).padStart(3, "0");

const CHIP: Record<Priority, string> = {
  normal: "border-line text-ink",
  booked: "border-soft text-ink",
  emergency: "border-red text-red",
};

export function QueueBoard({ copy }: { copy: Copy["queue"] }) {
  const [queue, setQueue] = useState(initialQueue);
  const [playing, setPlaying] = useState(false);

  // Starts after hydration, and stays paused for people who asked for less motion.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) setQueue(advance);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const status = myStatus(queue);
  const waitingForTurn = status.kind === "waiting" || status.kind === "serving";

  const message = () => {
    if (status.kind === "none") return copy.none;
    const number = pad(status.number);
    if (status.kind === "done") return copy.done(number);
    const stage = copy.stages[status.stage];
    return status.kind === "serving" ? copy.servingAt(number, stage) : copy.waitingFor(number, stage, status.ahead);
  };

  const take = (priority: Priority) => {
    setQueue((current) => takeTicket(current, priority));
    setPlaying(true);
  };

  const chip = (ticket: Ticket) => (
    <li
      key={ticket.number}
      className={`rounded-sm border px-1.5 font-led text-xl leading-7 font-extrabold ${ticket.mine ? "border-mint bg-mint text-dark" : CHIP[ticket.priority]}`}
    >
      {pad(ticket.number)}
      {ticket.priority !== "normal" && <span className="sr-only"> {copy.priorities[ticket.priority]}</span>}
    </li>
  );

  return (
    <section aria-labelledby="queue-title" className="min-w-0 rounded-xl bg-board text-ink">
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <h2 id="queue-title" className="text-lg font-semibold">
            {copy.title}
          </h2>
          <p className="mt-1 max-w-[48ch] text-base leading-normal text-soft">{copy.intro}</p>
        </div>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="min-h-11 shrink-0 rounded-md px-3 text-base font-semibold ring-1 ring-line ring-inset hover:bg-line"
        >
          {playing ? copy.pause : copy.play}
        </button>
      </div>

      <dl className="grid border-y border-line sm:grid-cols-3">
        {STAGES.map((stage) => {
          const { serving, waiting } = queue.desks[stage];
          const order = callOrder(waiting);
          const mineIndex = order.findIndex((t) => t.mine);
          // Keep the visitor's own ticket in view even when it is far back.
          const shown = mineIndex >= VISIBLE_WAITING ? [...order.slice(0, VISIBLE_WAITING - 1), order[mineIndex]] : order.slice(0, VISIBLE_WAITING);
          const hidden = order.length - shown.length;
          return (
            <div
              key={stage}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-x-4 border-line px-5 py-4 not-first:border-t sm:block sm:py-5 sm:not-first:border-s sm:not-first:border-t-0 xl:px-6"
            >
              <dt className="col-span-full font-semibold">{copy.stages[stage]}</dt>
              <dd>
                <span className="sr-only">{copy.serving}: </span>
                <span
                  key={serving?.number}
                  className={`block font-led text-5xl min-[380px]:text-6xl leading-none font-black text-led sm:my-3 lg:text-[3.4rem] xl:text-7xl ${queue.step > 0 ? "animate-call" : ""}`}
                >
                  {serving ? pad(serving.number) : "---"}
                </span>
              </dd>
              <dd className="sm:min-h-26">
                <span className="text-sm text-soft">{order.length ? copy.waiting : copy.empty}</span>
                <ul className="mt-1.5 flex flex-wrap gap-1.5" dir="ltr">
                  {shown.map(chip)}
                  {hidden > 0 && <li className="self-center text-sm text-soft">+{hidden}</li>}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="p-5 sm:p-6">
        <p role="status" className={`min-h-7 font-semibold ${status.kind === "none" ? "text-soft" : "text-mint"}`}>
          {message()}
        </p>
        <fieldset disabled={waitingForTurn} className="mt-3 disabled:opacity-50">
          <legend className="sr-only">{copy.take}</legend>
          <div className="flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="me-1 text-base">
              {copy.take}
            </span>
            {PRIORITIES.map((priority) => (
              <button
                key={priority}
                type="button"
                onClick={() => take(priority)}
                className="ticket-notch min-h-11 bg-ink px-5 text-base font-semibold text-dark enabled:hover:bg-led disabled:cursor-not-allowed"
              >
                {copy.priorities[priority]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
