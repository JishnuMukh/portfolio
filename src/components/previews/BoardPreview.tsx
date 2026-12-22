"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Illustrative preview for the scouting app: messy match entries get
 * cleaned row by row when the board scrolls into view. Fictional data.
 */
const rows = [
  { match: "Q12", team: "Red 1", messy: ["4", "1O", "—"], clean: ["4", "10", "2"] },
  { match: "Q12", team: "Red 2", messy: ["?", "8", "1"], clean: ["3", "8", "1"] },
  { match: "Q13", team: "Blue 1", messy: ["2", "12", "1"], clean: ["2", "12", "1"] },
  { match: "Q13", team: "Blue 2", messy: ["5", "", "2"], clean: ["5", "9", "2"] },
  { match: "Q14", team: "Red 3", messy: ["3", "11", "2"], clean: ["3", "11", "2"] },
  { match: "Q14", team: "Blue 3", messy: ["l", "7", "0"], clean: ["1", "7", "0"] },
];

export function BoardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [cleaned, setCleaned] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restart the demo each time it scrolls into view
    setCleaned(0);
    const id = setInterval(() => setCleaned((c) => (c >= rows.length ? c : c + 1)), 380);
    return () => clearInterval(id);
  }, [inView]);

  const flagged = rows.filter((r, i) => i >= cleaned && r.messy.join() !== r.clean.join()).length;

  return (
    <div ref={ref} className="rounded-[1.75rem] border border-line bg-navy/55 p-5 backdrop-blur-md md:p-7">
      <div className="mb-5 flex items-center justify-between">
        <span className="label text-mist">Match entries</span>
        <span className={`label tabular-nums transition-colors ${flagged ? "text-[#f0a7a7]" : "text-signal"}`}>
          {flagged ? `${flagged} flagged` : "All clean"}
        </span>
      </div>
      <table className="w-full font-mono text-sm">
        <thead>
          <tr className="label text-left text-[10px] text-mist">
            <th className="pb-3 font-normal">Match</th>
            <th className="pb-3 font-normal">Robot</th>
            <th className="pb-3 text-right font-normal">Auto</th>
            <th className="pb-3 text-right font-normal">Teleop</th>
            <th className="pb-3 text-right font-normal">End</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const done = i < cleaned;
            const vals = done ? r.clean : r.messy;
            return (
              <tr key={i} className="border-t border-line transition-colors hover:bg-signal/[0.05]">
                <td className="py-2.5 text-mist">{r.match}</td>
                <td className="py-2.5">{r.team}</td>
                {vals.map((v, j) => {
                  const bad = !done && r.messy[j] !== r.clean[j];
                  return (
                    <td key={j} className="py-2.5 text-right tabular-nums">
                      <motion.span
                        key={`${done}-${v}`}
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: 1 }}
                        className={bad ? "rounded bg-[#f0a7a7]/10 px-1.5 text-[#f0a7a7]" : done ? "text-ink" : "text-ink/80"}
                      >
                        {v || "∅"}
                      </motion.span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="label mt-5 text-[10px] text-mist/80">Illustrative data</p>
    </div>
  );
}
