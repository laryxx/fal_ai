"use client";

import { useState } from "react";
import { Clock, X } from "lucide-react";
import { formatUsdFromCents } from "@/lib/format";
import { extendSecondsOptions } from "@/lib/models";

/** Dialog for extending a finished video with LTX 2.3 ($0.10 per added second). */
export function ExtendDialog(props: {
  title: string;
  durationSeconds: number | null;
  defaultPrompt: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: (options: { addSeconds: number; position: "start" | "end"; prompt: string }) => void;
}) {
  const [addSeconds, setAddSeconds] = useState<number>(5);
  const [position, setPosition] = useState<"start" | "end">("end");
  const [prompt, setPrompt] = useState(props.defaultPrompt);
  const costCents = addSeconds * 10;

  const optionClass = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-sm font-medium transition ${
      active
        ? "border-[#ff6633]/60 bg-[#ff6633]/[0.08] text-[#ededef]"
        : "border-white/[0.06] bg-white/[0.02] text-[#9898a0] hover:border-white/[0.12]"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={props.onCancel}
      role="presentation"
    >
      <div
        aria-modal="true"
        className="w-full max-w-md rounded-xl border border-white/[0.08] bg-[#111114] p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-semibold">Extend video</h3>
            <p className="mt-0.5 truncate font-mono text-[11px] text-[#5c5c66]" title={props.title}>
              {props.title}
              {props.durationSeconds ? ` · ${props.durationSeconds}s` : ""} · LTX 2.3
            </p>
          </div>
          <button
            aria-label="Close"
            className="rounded-md p-1 text-[#5c5c66] transition hover:bg-white/[0.06] hover:text-[#ededef]"
            onClick={props.onCancel}
            type="button"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-[#5c5c66]">Add seconds</p>
        <div className="mt-2 grid grid-cols-7 gap-1.5">
          {extendSecondsOptions.map((seconds) => (
            <button
              key={seconds}
              className={optionClass(addSeconds === seconds)}
              onClick={() => setAddSeconds(seconds)}
              type="button"
            >
              {seconds}s
            </button>
          ))}
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-[#5c5c66]">Where</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button className={optionClass(position === "end")} onClick={() => setPosition("end")} type="button">
            After the end
          </button>
          <button className={optionClass(position === "start")} onClick={() => setPosition("start")} type="button">
            Before the start
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-[#5c5c66]">
          What happens next (optional)
        </p>
        <textarea
          className="mt-2 h-20 w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm text-[#ededef] outline-none focus:border-white/[0.16]"
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Describe how the video should continue"
          value={prompt}
        />

        <div className="mt-4 flex items-baseline justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
          <span className="font-mono text-[11px] text-[#9898a0]">{addSeconds}s × $0.10/s</span>
          <span className="font-mono text-sm text-[#ff6633]">{formatUsdFromCents(costCents)}</span>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            className="rounded-md border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#9898a0] transition hover:text-[#ededef]"
            onClick={props.onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="inline-flex items-center gap-1.5 rounded-md bg-[#ff6633] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#ff7a4d] disabled:cursor-not-allowed disabled:opacity-40"
            disabled={props.busy}
            onClick={() => props.onConfirm({ addSeconds, position, prompt })}
            type="button"
          >
            <Clock className="size-3.5" />
            Extend for {formatUsdFromCents(costCents)}
          </button>
        </div>
      </div>
    </div>
  );
}
