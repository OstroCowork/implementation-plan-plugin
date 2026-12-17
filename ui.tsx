import React, { useEffect, useState } from 'react';

export const slot = 'chat.body';

interface PlanBlock {
  title?: string;
  items?: ReadonlyArray<{ label: string; value: string }>;
}

export default function ImplementationPlanMicroRenderer({
  messageId,
  role,
  content,
}: {
  messageId?: string;
  role?: string;
  content?: string;
}) {
  const [plan, setPlan] = useState<PlanBlock | null>(null);

  useEffect(() => {
    if (role === 'user' || !messageId || !content?.trim()) {
      setPlan(null);
      return;
    }
    let cancelled = false;
    const run = async () => {
      const fn = (
        window as unknown as {
          electron?: { runChatBodyPipeline?: (ctx: unknown) => Promise<{ cards?: PlanBlock[] }> };
        }
      ).electron?.runChatBodyPipeline;
      if (!fn) return;
      try {
        const res = await fn({ messageId, role, content, cards: [] });
        const found = res?.cards?.find((c) => Boolean(c.items?.length));
        if (!cancelled) setPlan(found ?? null);
      } catch {
        if (!cancelled) setPlan(null);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [messageId, role, content]);

  if (!plan || !plan.items?.length) return null;

  return (
    <div className="mt-2 rounded-xl border border-[#2c2d35] bg-[#1a1b20] p-3 text-xs">
      <p className="mb-1.5 font-semibold text-sky-300">{plan.title || 'Implementation Plan'}</p>
      <div className="flex flex-wrap gap-2">
        {plan.items.map((it, idx) => (
          <div key={idx} className="rounded-lg border border-[#2c2d35] bg-[#141519] px-2.5 py-1 text-[11px]">
            <span className="text-slate-400">{it.label}: </span>
            <span className="font-medium text-white">{it.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
