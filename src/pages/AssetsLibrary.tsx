import { DownloadCloud, Images, Sparkles } from 'lucide-react';

import { GAME_ASSETS, UI_BACKGROUNDS, type DemoAsset } from '@/assets/gameAssets';
import AssetCard from '@/components/AssetCard';
import { downloadImage } from '@/utils/download';

export default function AssetsLibrary() {
  const handleDownload = async (asset: DemoAsset) => {
    await downloadImage(asset.url, asset.filename);
  };

  return (
    <main className="relative overflow-hidden">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <img alt="素材库背景" className="absolute inset-0 h-full w-full object-cover opacity-30" src={UI_BACKGROUNDS.assets} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.35),rgba(2,6,23,0.9)_70%,rgba(2,6,23,1)_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl rounded-[32px] border border-white/10 bg-slate-950/55 p-7 backdrop-blur-sm">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm text-sky-100">
              <Images className="h-4 w-4" />
              所有生成图片素材均在本页归档
            </div>
            <h1 className="mt-6 font-display text-5xl text-amber-100">素材库</h1>
            <p className="mt-4 text-base leading-8 text-slate-300">
              这里收录了本 Demo 当前使用的所有生成图片素材，包括主菜单背景、战斗背景、素材库头图、英雄肖像与卡牌插画。每张图片都可以直接保存到本地。
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Sparkles className="h-4 w-4 text-amber-200" />
                总素材 {GAME_ASSETS.length} 张
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <DownloadCloud className="h-4 w-4 text-sky-200" />
                支持保存到本地
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {GAME_ASSETS.map((asset) => (
            <AssetCard asset={asset} key={asset.id} onDownload={handleDownload} />
          ))}
        </div>
      </section>
    </main>
  );
}
