import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-100">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-clay rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-forest rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="inline-block py-1 px-3 border border-stone-800 rounded-full text-xs font-medium tracking-widest uppercase mb-6 text-stone-600">
          深度研究报告
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-stone-900 mb-8 leading-tight">
          Lumina <span className="text-clay italic">2026</span>
        </h1>
        <p className="font-serif text-2xl md:text-3xl text-stone-600 mb-6">
          美国吊灯演变趋势深度研究
        </p>
        <p className="max-w-2xl mx-auto text-lg text-stone-500 font-sans leading-relaxed mb-12">
          从功能性工具到情感资产。深度解析定义下一代室内照明的范式转移。
        </p>
        
        <a href="#overview" className="inline-flex items-center gap-2 text-stone-800 border-b border-stone-800 pb-1 hover:text-clay hover:border-clay transition-colors duration-300">
          探索趋势 <ArrowDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
