"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Clock, Sparkles } from "lucide-react";
import type { Messages } from "@/messages/en";
import { subjectColor } from "@/components/SubjectDot";
import { DemoBadge } from "@/components/DemoBadge";

type T = Messages["assistant"];
type Conversation = T["conversations"][number];

interface Turn {
  key: number;
  convo: Conversation;
  answered: boolean;
}

function TaskCard({
  card,
  subjects,
  t,
}: {
  card: Conversation["cards"][number];
  subjects: Messages["subjects"];
  t: T;
}) {
  const [done, setDone] = useState(false);
  const color = subjectColor(card.subject);
  return (
    <li className="flex items-center gap-3 rounded-[14px] border border-line bg-bg/60 px-3 py-2.5">
      <button
        type="button"
        onClick={() => setDone((d) => !d)}
        aria-pressed={done}
        aria-label={`${done ? t.markOpen : t.markDone}: ${card.title}`}
        className={`flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
          done ? "border-mint bg-mint text-bg" : "border-[#46526f] hover:border-ink-2"
        }`}
      >
        {done && <Check size={12} strokeWidth={3} aria-hidden />}
      </button>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[0.6875rem] text-ink-3">
          <span aria-hidden className="size-1.5 rounded-full" style={{ background: color }} />
          {subjects[card.subject as keyof typeof subjects] ?? card.subject}
        </span>
        <span className={`block truncate text-[0.875rem] font-[540] ${done ? "text-ink-3 line-through" : "text-ink"}`}>
          {card.title}
        </span>
      </span>
      <span className="shrink-0 text-right text-[0.75rem] text-ink-2">
        <span className="block">{card.due}</span>
        <span className="inline-flex items-center gap-1 text-ink-3">
          <Clock size={11} aria-hidden /> {card.minutes} min
        </span>
      </span>
    </li>
  );
}

export function AssistantDemo({ t, subjects, demoLabel }: { t: T; subjects: Messages["subjects"]; demoLabel: string }) {
  const reduce = useReducedMotion();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const counter = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [turns, reduce]);

  const ask = (convo: Conversation) => {
    if (busy) return;
    const key = ++counter.current;
    setBusy(true);
    setTurns((all) => [...all.slice(-2), { key, convo, answered: false }]);
    timer.current = setTimeout(
      () => {
        setTurns((all) => all.map((turn) => (turn.key === key ? { ...turn, answered: true } : turn)));
        setBusy(false);
      },
      reduce ? 100 : 1100,
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
      <div>
        <p className="mb-3 text-[0.875rem] font-[560] text-ink" id="assistant-questions">
          {t.pick}
        </p>
        <ul aria-labelledby="assistant-questions" className="flex flex-col gap-2">
          {t.conversations.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => ask(c)}
                disabled={busy}
                data-testid={`assistant-q-${c.id}`}
                lang={/[āēīūčšžģķļņ]/i.test(c.question) ? "lv" : undefined}
                className="w-full rounded-[16px] border border-line bg-white/[0.02] px-4 py-3.5 text-left text-[0.9375rem] text-ink transition-colors hover:border-indigo/60 hover:bg-indigo/10 disabled:opacity-60"
              >
                {c.question}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-3">{t.disclaimer}</p>
      </div>

      <div className="surface flex h-[520px] flex-col overflow-hidden rounded-[24px]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="flex items-center gap-2 text-[0.9375rem] font-[560]">
            <span className="flex size-7 items-center justify-center rounded-[9px] bg-[conic-gradient(from_210deg,#635BFF,#58C4FF,#B8A5FF,#635BFF)]">
              <Sparkles size={14} className="text-white" aria-hidden />
            </span>
            {t.syllo}
          </span>
          <DemoBadge label={demoLabel} />
        </div>
        <div ref={scroller} className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5" aria-live="polite">
          {turns.length === 0 && (
            <p className="flex h-full items-center justify-center px-6 text-center text-[0.875rem] text-ink-3">
              {t.placeholder}
            </p>
          )}
          <AnimatePresence initial={false}>
            {turns.map((turn) => (
              <motion.div
                key={turn.key}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex justify-end">
                  <p className="max-w-[80%] rounded-[18px] rounded-br-[6px] bg-indigo px-4 py-2.5 text-[0.9375rem] text-white">
                    <span className="sr-only">{t.you}: </span>
                    {turn.convo.question}
                  </p>
                </div>
                {turn.answered ? (
                  <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[94%]">
                    <p className="rounded-[18px] rounded-bl-[6px] bg-elevated px-4 py-3 text-[0.9375rem] leading-relaxed text-ink">
                      <span className="sr-only">{t.syllo}: </span>
                      {turn.convo.answer}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {turn.convo.cards.map((card) => (
                        <TaskCard key={card.title} card={card} subjects={subjects} t={t} />
                      ))}
                    </ul>
                  </motion.div>
                ) : (
                  <p className="inline-flex items-center gap-1 rounded-[18px] bg-elevated px-4 py-3.5" aria-label={t.thinking}>
                    <span className="typing-dot size-1.5 rounded-full bg-ink-2" />
                    <span className="typing-dot size-1.5 rounded-full bg-ink-2" />
                    <span className="typing-dot size-1.5 rounded-full bg-ink-2" />
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="border-t border-line px-4 py-3">
          <p className="rounded-full border border-line bg-bg/50 px-4 py-2.5 text-[0.8125rem] text-ink-3">{t.inputNote}</p>
        </div>
      </div>
    </div>
  );
}
