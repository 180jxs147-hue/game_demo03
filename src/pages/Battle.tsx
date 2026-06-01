import { Crown, RotateCcw, WandSparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import { HERO_PORTRAITS, UI_BACKGROUNDS } from '@/assets/gameAssets';
import BattlefieldRow from '@/components/BattlefieldRow';
import BattleLogPanel from '@/components/BattleLogPanel';
import GameCardView from '@/components/GameCardView';
import HeroPanel from '@/components/HeroPanel';
import { cn } from '@/lib/utils';
import { useGameStore } from '@/store/useGameStore';

export default function Battle() {
  const {
    gameState,
    selectedAttackerId,
    isAiThinking,
    startNewMatch,
    playCard,
    selectAttacker,
    attackTarget,
    endTurn,
  } = useGameStore();

  const player = gameState.players.player;
  const enemy = gameState.players.ai;
  const isPlayerTurn = gameState.turn.currentPlayer === 'player' && !gameState.winner;

  return (
    <main className="relative min-h-[calc(100vh-88px)] overflow-hidden px-6 py-8">
      <img alt="战斗背景" className="absolute inset-0 h-full w-full object-cover opacity-20" src={UI_BACKGROUNDS.battle} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.08),transparent_25%),radial-gradient(circle_at_bottom,rgba(56,189,248,0.15),transparent_28%),linear-gradient(180deg,rgba(2,6,23,0.9),rgba(2,6,23,0.96))]" />
      <div className="relative mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <HeroPanel
              disabled={!selectedAttackerId || !isPlayerTurn}
              isAi
              isCurrentTurn={gameState.turn.currentPlayer === 'ai'}
              onHeroClick={selectedAttackerId ? () => attackTarget({ type: 'hero', playerId: 'ai' }) : undefined}
              player={enemy}
              portrait={HERO_PORTRAITS.ai}
            />
            <div className="rounded-[30px] border border-white/10 bg-slate-950/60 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-200/70">Battle Status</p>
              <p className="mt-4 font-display text-3xl text-amber-100">第 {gameState.turn.round} 回合</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                {gameState.winner
                  ? gameState.winner === 'player'
                    ? '圣殿回应了你的召唤。'
                    : 'AI 先一步夺取了战场。'
                  : isAiThinking
                    ? 'AI 正在评估费用、场面与攻击收益。'
                    : isPlayerTurn
                      ? '你的回合，打出卡牌或发动攻击。'
                      : '等待 AI 行动。'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-200/10 px-4 py-2 text-sm text-amber-100 transition hover:bg-amber-200/20 disabled:cursor-not-allowed disabled:opacity-45"
                  disabled={!isPlayerTurn || isAiThinking || Boolean(gameState.winner)}
                  onClick={endTurn}
                  type="button"
                >
                  <WandSparkles className="h-4 w-4" />
                  结束回合
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-sky-300/40 hover:bg-sky-200/10"
                  onClick={startNewMatch}
                  type="button"
                >
                  <RotateCcw className="h-4 w-4" />
                  重新开局
                </button>
                <Link className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-sky-300/40 hover:bg-sky-200/10" to="/">
                  返回主菜单
                </Link>
              </div>
            </div>
          </div>

          <BattlefieldRow
            cards={enemy.board}
            disabled={!selectedAttackerId || !isPlayerTurn}
            onCardClick={selectedAttackerId ? (card) => attackTarget({ type: 'unit', playerId: 'ai', unitId: card.instanceId }) : undefined}
            subtitle="敌方驻场单位会在其回合自动攻击。"
            title="AI 战场"
          />

          <BattlefieldRow
            attackReadyOwner={isPlayerTurn}
            cards={player.board}
            disabled={!isPlayerTurn || isAiThinking}
            onCardClick={(card) => selectAttacker(card.instanceId)}
            selectedAttackerId={selectedAttackerId}
            subtitle="点击己方单位后，再选择敌方目标发起攻击。"
            title="你的战场"
          />

          <section className="rounded-[32px] border border-white/10 bg-slate-950/60 p-5 backdrop-blur-sm">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-2xl text-amber-100">玩家手牌</p>
                <p className="mt-1 text-sm text-slate-300">点击手牌即可打出。法术会立即生效，单位进入你的战场。</p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                当前法力 {player.currentResource}/{player.maxResource}
              </div>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {player.hand.map((card) => (
                <GameCardView
                  key={card.instanceId}
                  card={card}
                  disabled={!isPlayerTurn || isAiThinking || player.currentResource < card.cost}
                  interactive
                  onClick={() => playCard(card.instanceId)}
                />
              ))}
            </div>
          </section>
        </section>

        <aside className="space-y-6">
          <BattleLogPanel events={gameState.battleLog.slice(0, 12)} />

          <section className="rounded-[30px] border border-white/10 bg-slate-950/65 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-amber-100">
              <Crown className="h-5 w-5" />
              <h3 className="font-display text-lg tracking-wide">当前战斗提示</h3>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p className={cn('rounded-2xl border px-4 py-3', selectedAttackerId ? 'border-sky-300/40 bg-sky-300/10 text-sky-100' : 'border-white/8 bg-white/5')}>
                {selectedAttackerId ? '已选择攻击者，请点击敌方单位或敌方英雄完成攻击。' : '未选择攻击者，先点击你场上的可攻击单位。'}
              </p>
              <p className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">守护单位存在时，必须优先攻击守护单位。</p>
              <p className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3">未来可在当前引擎上扩充更多区域、支付成本与触发器。</p>
            </div>
          </section>
        </aside>
      </div>

      {gameState.winner && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/72 px-6 backdrop-blur-sm">
          <div className="max-w-xl rounded-[36px] border border-amber-300/20 bg-slate-950/95 p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-200/70">Battle Result</p>
            <h2 className="mt-4 font-display text-5xl text-amber-100">
              {gameState.winner === 'player' ? '胜利' : '惜败'}
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              {gameState.winner === 'player'
                ? '你成功击溃 AI 对手，本轮战斗完成。'
                : '本局战斗被 AI 终结，可以立刻重开继续验证卡组。'}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                className="rounded-full border border-amber-300/40 bg-amber-200/10 px-6 py-3 text-sm text-amber-100 transition hover:bg-amber-200/20"
                onClick={startNewMatch}
                type="button"
              >
                再来一局
              </button>
              <Link className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:border-sky-300/40 hover:bg-sky-200/10" to="/assets">
                查看素材库
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
