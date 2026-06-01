import GameCardView from '@/components/GameCardView';
import { cn } from '@/lib/utils';
import type { CardInstance } from '@/game/core/types';

interface BattlefieldRowProps {
  title: string;
  subtitle: string;
  cards: CardInstance[];
  selectedAttackerId?: string | null;
  onCardClick?: (card: CardInstance) => void;
  disabled?: boolean;
  attackReadyOwner?: boolean;
}

export default function BattlefieldRow({
  title,
  subtitle,
  cards,
  selectedAttackerId,
  onCardClick,
  disabled = false,
  attackReadyOwner = false,
}: BattlefieldRowProps) {
  return (
    <section className="rounded-[30px] border border-white/10 bg-slate-950/55 p-4 shadow-[0_18px_35px_rgba(0,0,0,0.25)] backdrop-blur-sm">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-lg tracking-wide text-amber-100">{title}</p>
          <p className="text-sm text-slate-300">{subtitle}</p>
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{cards.length} / 5</p>
      </div>
      <div className={cn('flex min-h-[280px] flex-wrap gap-4 rounded-[24px] border border-dashed border-white/8 p-4', cards.length === 0 && 'items-center justify-center')}>
        {cards.length === 0 && <p className="text-sm text-slate-400">暂时没有单位驻场</p>}
        {cards.map((card) => (
          <GameCardView
            key={card.instanceId}
            canAttack={attackReadyOwner && card.canAttack}
            card={card}
            disabled={disabled}
            interactive={Boolean(onCardClick)}
            onClick={onCardClick ? () => onCardClick(card) : undefined}
            selected={selectedAttackerId === card.instanceId}
            variant="board"
          />
        ))}
      </div>
    </section>
  );
}
