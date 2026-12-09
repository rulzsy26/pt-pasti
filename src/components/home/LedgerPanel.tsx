"use client";

import { motion, useReducedMotion } from "motion/react";

interface Step {
  title: string;
  text: string;
}

export function LedgerPanel({ title, steps }: { title: string; steps: Step[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative rounded-sm bg-white text-navy-900 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
      <div className="border-b-[3px] border-double border-gold-400 px-6 py-5 sm:px-8">
        <p className="font-serif text-xl font-semibold">{title}</p>
      </div>
      <ol className="divide-y divide-navy-100 px-6 sm:px-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex items-start gap-4 py-5">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-navy-100 bg-mist">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
                <motion.path
                  d="M5 12.5 10 17.5 19 7"
                  stroke="#102A43"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.7 + i * 0.55, ease: "easeOut" }}
                />
              </svg>
            </span>
            <div>
              <p className="font-semibold">{step.title}</p>
              <p className="mt-0.5 text-[0.95rem] text-navy-700">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="h-3 border-t border-navy-100 bg-mist" aria-hidden />
    </div>
  );
}
