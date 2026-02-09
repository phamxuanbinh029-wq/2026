import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { STATISTICS_DATA } from '../constants';
import { TrendingUp, Users, Home } from 'lucide-react';

export const MarketAnalysis: React.FC = () => {
  return (
    <section id="overview" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl text-stone-900 mb-6">市场范式转移 (Market Paradigm Shift)</h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              在 2025-2026 周期中，吊灯正在超越单纯的硬件角色，成为家庭的“皇冠上的宝石”——定义空间性格和情感节奏的核心媒介。
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 bg-stone-50 rounded-xl">
                <Users className="w-8 h-8 text-clay mb-4" />
                <div className="text-3xl font-serif font-bold text-stone-900">91%</div>
                <div className="text-sm text-stone-500 mt-2">房主重视照明设计</div>
              </div>
              <div className="p-6 bg-stone-50 rounded-xl">
                <Home className="w-8 h-8 text-amber mb-4" />
                <div className="text-3xl font-serif font-bold text-stone-900">75%</div>
                <div className="text-sm text-stone-500 mt-2">作为装修首要因素</div>
              </div>
              <div className="p-6 bg-stone-50 rounded-xl">
                <TrendingUp className="w-8 h-8 text-forest mb-4" />
                <div className="text-3xl font-serif font-bold text-stone-900">+25%</div>
                <div className="text-sm text-stone-500 mt-2">展厅客流增长</div>
              </div>
            </div>
          </div>

          <div className="h-[400px] bg-stone-50 rounded-2xl p-8 shadow-inner">
            <h3 className="text-sm font-medium uppercase tracking-wider text-stone-500 mb-8">消费者情绪数据</h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={STATISTICS_DATA} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={150} 
                  tick={{ fontSize: 12, fill: '#57534e' }} 
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {STATISTICS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
