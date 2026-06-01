import { BrainCircuit, Heart, Sparkles } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { PlayerState } from '@/game/core/types';

interface HeroPanelProps {
  player: PlayerState;
  portrait: string;
  isCurrentTurn: boolean;
  isAi?: boolean;
  onHeroClick?: () => void;
  disabled?: boolean;
}

export default function HeroPanel({
  player,
  portrait,
  isCurrentTurn,
  isAi = false,
  onHeroClick,
  disabled = false,
}: HeroPanelProps) {
  return (
    <button
      className={cn(
        'relative w-full overflow-hidden rounded-[30px] border text-left transition',
        isCurrentTurn
          ? 'border-amber-300/70 bg-amber-100/10 shadow-[0_0_40px_rgba(245,200,120,0.15)]'
          : 'border-white/10 bg-white/5',
        onHeroClick && !disabled && 'hover:border-sky-300/50 hover:bg-sky-300/10',
        disabled && 'cursor-not-allowed',
      )}
      disabled={!onHeroClick || disabled}
      onClick={onHeroClick}
      type="button"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/50 to-slate-950" />
      <div className="relative flex items-center gap-4 p-4">
        <img alt={player.name} className="h-24 w-24 rounded-2xl border border-white/10 object-cover" src={portrait} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {isAi && <BrainCircuit className="h-4 w-4 text-rose-300" />}
            <p className="font-display text-xl text-amber-100">{player.name}</p>
          </div>
          <p className="mt-1 text-sm text-slate-300">手牌 {player.hand.length} 张，牌库 {player.deck.length} 张</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-100/85">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-rose-300/10 px-3 py-1">
              <Heart className="h-4 w-4 text-rose-200" />
              生命 {player.heroHealth}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1">
              <Sparkles className="h-4 w-4 text-sky-200" />
              法力 {player.currentResource}/{player.maxResource}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
