import { Download, Sparkles } from 'lucide-react';

import type { DemoAsset } from '@/assets/gameAssets';

interface AssetCardProps {
  asset: DemoAsset;
  onDownload: (asset: DemoAsset) => void | Promise<void>;
}

export default function AssetCard({ asset, onDownload }: AssetCardProps) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 shadow-[0_20px_45px_rgba(0,0,0,0.26)]">
      <div className="relative h-56 overflow-hidden">
        <img alt={asset.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" src={asset.url} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-amber-300/30 bg-slate-950/70 px-3 py-1 text-xs tracking-[0.25em] text-amber-100">
          {asset.category.toUpperCase()}
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="font-display text-xl text-amber-100">{asset.title}</h3>
          <p className="mt-1 text-sm text-slate-300">用途：{asset.usedIn}</p>
        </div>
        <p className="text-sm leading-6 text-slate-200/85">{asset.description}</p>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-3 text-xs leading-6 text-slate-300">
          <p className="inline-flex items-center gap-2 text-sky-100">
            <Sparkles className="h-4 w-4" />
            生成提示词摘要
          </p>
          <p className="mt-2 line-clamp-4">{asset.prompt}</p>
        </div>
        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-300/40 bg-amber-200/10 px-4 py-3 text-sm text-amber-100 transition hover:bg-amber-200/20"
          onClick={() => onDownload(asset)}
          type="button"
        >
          <Download className="h-4 w-4" />
          保存到本地
        </button>
      </div>
    </article>
  );
}
