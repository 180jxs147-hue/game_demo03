import { ScrollText } from 'lucide-react';

import type { GameEvent } from '@/game/core/types';

interface BattleLogPanelProps {
  events: GameEvent[];
}

export default function BattleLogPanel({ events }: BattleLogPanelProps) {
  return (
    <section className="rounded-[30px] border border-white/10 bg-slate-950/65 p-5 backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-2 text-amber-100">
        <ScrollText className="h-5 w-5" />
        <h3 className="font-display text-lg tracking-wide">战局日志</h3>
      </div>
      <div className="max-h-[360px] space-y-3 overflow-y-auto pr-2">
        {events.map((event) => (
          <div key={event.id} className="rounded-2xl border border-white/6 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-200/85">
            {event.message}
          </div>
        ))}
      </div>
    </section>
  );
}
