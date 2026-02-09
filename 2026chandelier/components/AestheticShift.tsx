import React from 'react';
import { COMPARISON_DATA } from '../constants';

export const AestheticShift: React.FC = () => {
  return (
    <section id="aesthetics" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-stone-900 mb-6">情感极简主义 (Emotional Minimalism)</h2>
          <p className="text-stone-600 text-lg">
            僵硬的工业主义时代正在消退。2026年迎来了流动的叙事，不完美被歌颂，灯具变成抚慰心灵的雕塑艺术。
          </p>
        </div>

        <div className="overflow-hidden bg-white rounded-2xl shadow-xl border border-stone-200">
          <div className="grid grid-cols-4 bg-stone-900 text-white p-6 font-serif text-lg hidden md:grid">
            <div>维度</div>
            <div>2024-2025 时代</div>
            <div>2026 演变</div>
            <div>驱动因素</div>
          </div>
          
          <div className="divide-y divide-stone-100">
            {COMPARISON_DATA.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-4 p-6 gap-4 hover:bg-stone-50 transition-colors">
                <div className="font-medium text-stone-400 uppercase tracking-widest text-xs md:text-sm md:normal-case md:text-stone-900 md:font-semibold">
                  {item.attribute}
                </div>
                
                <div className="md:border-l md:pl-4 border-stone-100">
                  <span className="md:hidden font-bold block mb-1 text-stone-500 text-xs">过去:</span>
                  <p className="text-stone-500">{item.past}</p>
                </div>
                
                <div className="md:border-l md:pl-4 border-stone-100">
                  <span className="md:hidden font-bold block mb-1 text-clay text-xs">未来:</span>
                  <p className="text-clay font-medium">{item.future}</p>
                </div>
                
                <div className="md:border-l md:pl-4 border-stone-100">
                  <span className="md:hidden font-bold block mb-1 text-stone-400 text-xs">原因:</span>
                  <p className="text-stone-600 italic text-sm">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
