import { Flame, Shield, Sparkles, Sword } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { CardInstance } from '@/game/core/types';

interface GameCardViewProps {
  card: CardInstance;
  variant?: 'hand' | 'board';
  interactive?: boolean;
  selected?: boolean;
  disabled?: boolean;
  canAttack?: boolean;
  onClick?: () => void;
}

export default function GameCardView({
  card,
  variant = 'hand',
  interactive = false,
  selected = false,
  disabled = false,
  canAttack = false,
  onClick,
}: GameCardViewProps) {
  const isUnit = card.type === 'unit';

  return (
    <button
      className={cn(
        'group relative overflow-hidden rounded-[26px] border bg-slate-950/80 text-left shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition duration-300',
        variant === 'hand' ? 'h-[320px] w-[210px]' : 'h-[260px] w-[178px]',
        interactive && 'hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(72,187,255,0.18)]',
        selected && 'border-sky-300/80 ring-2 ring-sky-300/40',
        canAttack && 'border-amber-300/70 shadow-[0_0_35px_rgba(250,204,21,0.22)]',
        disabled && 'cursor-not-allowed opacity-55',
        !selected && !canAttack && 'border-white/10',
      )}
      disabled={!interactive || disabled}
      onClick={onClick}
      type="button"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.15),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.14),rgba(2,6,23,0.06)_25%,rgba(2,6,23,0.78)_100%)]" />
      <div className="relative flex h-full flex-col">
        <div className="relative h-32 overflow-hidden border-b border-white/10">
          <img alt={card.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={card.art} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/40 bg-slate-950/80 font-display text-lg text-amber-200">
            {card.cost}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div>
            <p className="font-display text-lg tracking-wide text-amber-100">{card.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-sky-100/60">
              {card.type === 'unit' ? '单位' : '法术'}
            </p>
          </div>
          <p className="text-sm leading-6 text-slate-200/85">{card.text}</p>
          <div className="mt-auto flex flex-wrap gap-2 text-[11px] text-slate-100/70">
            {card.keywords.map((keyword) => (
              <span key={keyword} className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
                {keyword === 'guard' ? '守护' : keyword === 'charge' ? '冲锋' : '仪式'}
              </span>
            ))}
            {card.keywords.length === 0 && <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">基础卡</span>}
          </div>
        </div>
        <div className="relative grid grid-cols-2 border-t border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100/80">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-300" />
            {isUnit ? `${card.attack} 攻击` : '法术'}
          </div>
          <div className="flex items-center justify-end gap-2">
            {isUnit ? <Sword className="h-4 w-4 text-rose-300" /> : <Sparkles className="h-4 w-4 text-sky-300" />}
            {isUnit ? `${card.health} 生命` : '生效'}
          </div>
        </div>
        {isUnit && (
          <div className="absolute bottom-14 right-3 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-100/80">
            <span className="inline-flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-sky-300" />
              {card.canAttack ? '可攻击' : card.summoningSickness ? '召唤中' : '已行动'}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
