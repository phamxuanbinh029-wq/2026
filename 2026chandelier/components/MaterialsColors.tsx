import React from 'react';
import { COLORS } from '../constants';
import { Droplet, Leaf, Layers } from 'lucide-react';

export const MaterialsColors: React.FC = () => {
  return (
    <section id="materials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Materials Section */}
        <div className="mb-24">
          <h2 className="font-serif text-4xl text-stone-900 mb-12">材质叙事 (Material Narrative)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl h-80 bg-stone-200">
              <img src="https://picsum.photos/600/800?grayscale&blur=2" alt="Glass" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <Droplet className="w-8 h-8 mb-4 opacity-80" />
                <h3 className="font-serif text-2xl mb-2">手工吹制玻璃</h3>
                <p className="text-sm text-stone-200 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  不完美即奢华。气泡、波纹和厚度变化诉说着工匠的呼吸。
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl h-80 bg-stone-200">
              <img src="https://picsum.photos/601/800?grayscale&blur=2" alt="Biophilia" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <Leaf className="w-8 h-8 mb-4 opacity-80" />
                <h3 className="font-serif text-2xl mb-2">生物亲和 2.0</h3>
                <p className="text-sm text-stone-200 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  超越植物。雪花石膏、胡桃木、藤条和可持续复合材料将自然直接带入结构。
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl h-80 bg-stone-200">
              <img src="https://picsum.photos/602/800?grayscale&blur=2" alt="Mixed" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <Layers className="w-8 h-8 mb-4 opacity-80" />
                <h3 className="font-serif text-2xl mb-2">混合质感</h3>
                <p className="text-sm text-stone-200 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  张力创造美。冷金属遇上暖皮革；网格遇上玻璃。工业与有机的平衡。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div>
          <h2 className="font-serif text-4xl text-stone-900 mb-12">2026 色彩趋势</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {COLORS.map((color, idx) => (
              <div key={idx} className="space-y-3 group cursor-default">
                <div 
                  className="w-full aspect-square rounded-full shadow-lg transform transition-transform group-hover:scale-105 border-4 border-white"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="text-center">
                  <h4 className="font-serif font-bold text-stone-900">{color.name}</h4>
                  <p className="text-xs text-stone-500 mt-1">{color.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
