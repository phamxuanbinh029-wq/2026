import React from 'react';
import { Cpu, Sun, Recycle, Eye } from 'lucide-react';

export const TechFuture: React.FC = () => {
  return (
    <section id="technology" className="py-24 bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Tech Section */}
          <div>
            <h2 className="font-serif text-4xl text-white mb-8">AIoT 与以人为本 (Human-Centricity)</h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0 border border-stone-700">
                  <Cpu className="w-6 h-6 text-amber" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">预测性氛围 (Predictive Ambience)</h3>
                  <p className="leading-relaxed">
                    吊灯作为神经传感器。AIoT 系统学习习惯，在你触碰开关前自动调节光线。
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0 border border-stone-700">
                  <Sun className="w-6 h-6 text-amber" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">昼夜节律同步 (HCL)</h3>
                  <p className="leading-relaxed">
                    可调白光技术模拟太阳弧。晨间冷光助专注，晚间暖琥珀光助褪黑素分泌。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Outlook */}
          <div className="bg-stone-800 rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber opacity-5 blur-[80px] rounded-full" />
            
            <h2 className="font-serif text-3xl text-white mb-8">展望 2026+</h2>
            <div className="grid grid-cols-1 gap-8">
              <div className="flex items-start gap-4">
                <Recycle className="w-6 h-6 text-emerald-400 mt-1" />
                <div>
                  <h4 className="font-bold text-white">循环经济</h4>
                  <p className="text-sm mt-1">模块化组件设计用于维修而非更换。碳足迹成为奢侈品的新度量衡。</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Eye className="w-6 h-6 text-sky-400 mt-1" />
                <div>
                  <h4 className="font-bold text-white">隐形照明</h4>
                  <p className="text-sm mt-1">光源隐入建筑。透明 LED 和结构集成让光本身成为材质。</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
