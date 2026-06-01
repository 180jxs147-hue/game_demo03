import { ArrowRight, ImageDown, Layers3, Sparkles, Swords } from 'lucide-react';
import { Link } from 'react-router-dom';

import { UI_BACKGROUNDS } from '@/assets/gameAssets';
import { useGameStore } from '@/store/useGameStore';

const features = [
  {
    title: 'AI 对战循环',
    description: '完整支持抽牌、出牌、随从攻击、结束回合与胜负结算。',
    icon: Swords,
  },
  {
    title: '生成素材资产',
    description: '所有主视觉、英雄肖像与卡牌插画均由文本生成图片接口提供。',
    icon: ImageDown,
  },
  {
    title: '可扩展规则框架',
    description: '预留区域、事件、效果和附加费用等抽象，便于加入地牌、献祭等机制。',
    icon: Layers3,
  },
];

const roadmap = ['区域系统可扩展为地牌区与祭品区', '效果系统可追加触发器、静态能力与替代式结算', 'AI 可替换为脚本树或更复杂的搜索策略'];

export default function Home() {
  const startNewMatch = useGameStore((store) => store.startNewMatch);

  return (
    <main className="relative overflow-hidden">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <img alt="主菜单背景" className="absolute inset-0 h-full w-full object-cover opacity-35" src={UI_BACKGROUNDS.menu} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.25),transparent_35%),linear-gradient(180deg,rgba(2,6,23,0.2),rgba(2,6,23,0.8)_55%,rgba(2,6,23,1)_100%)]" />
        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-200/10 px-4 py-2 text-sm text-amber-100">
              <Sparkles className="h-4 w-4" />
              奇幻卡牌对战 Demo
            </div>
            <h1 className="mt-8 max-w-4xl font-display text-5xl leading-tight text-white md:text-7xl">
              Astra Sanctum
              <span className="block text-amber-200">炉石风格的单机卡牌战斗试作</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200/86">
              这是一套可以直接开打的网页卡牌 demo：包含主菜单、对战界面、生成插画、素材库下载按钮，以及一套为未来复杂机制预留扩展位的规则骨架。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-200/15 px-6 py-3 text-sm text-amber-50 transition hover:bg-amber-200/25"
                onClick={startNewMatch}
                to="/battle"
              >
                开始对战
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:border-sky-300/40 hover:bg-sky-200/10" to="/assets">
                浏览素材库
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-950/60 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <img alt="菜单插画" className="h-[360px] w-full object-cover" src={UI_BACKGROUNDS.menu} />
            </div>
            <div className="mt-5 grid gap-3 text-sm text-slate-200/85">
              <p className="rounded-2xl border border-white/8 bg-white/5 p-4 leading-7">核心回合：自动法力增长、手牌出牌、单位攻击、AI 响应、胜负结算。</p>
              <p className="rounded-2xl border border-white/8 bg-white/5 p-4 leading-7">扩展方向：未来可加入地牌、额外支付成本、献祭、持续物、替代式效果等复杂规则。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-200/65">Core Systems</p>
            <h2 className="mt-4 font-display text-4xl text-amber-100">Demo 包含的成品能力</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            该版本不是静态样板，而是一套可运行的玩法原型，用于验证世界观、美术方向与未来规则扩展模型。
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <article key={title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur-sm">
              <Icon className="h-8 w-8 text-amber-200" />
              <h3 className="mt-5 font-display text-2xl text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-white/10 bg-slate-950/55 p-7 backdrop-blur-sm">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-200/65">How To Play</p>
          <h2 className="mt-4 font-display text-3xl text-amber-100">玩法说明</h2>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <li>每回合开始自动补满法力并增加上限，使用手牌召唤单位或施放法术。</li>
            <li>单位可攻击敌方单位或英雄，若敌方有“守护”单位则必须优先处理。</li>
            <li>AI 会优先利用费用、寻找清场机会，并尝试完成斩杀。</li>
          </ul>
        </div>
        <div className="rounded-[32px] border border-amber-300/15 bg-[linear-gradient(135deg,rgba(245,158,11,0.12),rgba(14,165,233,0.08),rgba(2,6,23,0.45))] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-100/70">Framework Vision</p>
          <h2 className="mt-4 font-display text-3xl text-white">未来机制扩展路线</h2>
          <div className="mt-6 grid gap-4">
            {roadmap.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-4 text-sm leading-7 text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
