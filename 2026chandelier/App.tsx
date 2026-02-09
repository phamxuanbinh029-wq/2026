import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { MarketAnalysis } from './components/MarketAnalysis';
import { AestheticShift } from './components/AestheticShift';
import { MaterialsColors } from './components/MaterialsColors';
import { TechFuture } from './components/TechFuture';
import { TrendAssistant } from './components/TrendAssistant';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <a 
      href={href} 
      onClick={() => setIsMenuOpen(false)}
      className="text-stone-800 hover:text-clay font-medium transition-colors"
    >
      {label}
    </a>
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-clay selection:text-white">
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl font-bold tracking-tight">
            Lumina<span className="text-clay">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            <NavLink href="#overview" label="综述" />
            <NavLink href="#aesthetics" label="美学" />
            <NavLink href="#materials" label="材质" />
            <NavLink href="#technology" label="科技" />
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white flex flex-col items-center justify-center gap-8 md:hidden">
            <NavLink href="#overview" label="综述" />
            <NavLink href="#aesthetics" label="美学" />
            <NavLink href="#materials" label="材质" />
            <NavLink href="#technology" label="科技" />
        </div>
      )}

      <main>
        <Hero />
        <MarketAnalysis />
        <AestheticShift />
        <MaterialsColors />
        <TechFuture />
      </main>

      <footer className="bg-stone-900 text-stone-500 py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-serif text-2xl text-stone-400 mb-4">Lumina 2026</p>
          <p className="text-sm">基于《2025-2026 美国吊灯演变趋势深度研究报告》</p>
          <p className="text-xs mt-8 opacity-50">&copy; 2025 Lumina 研究组. 版权所有.</p>
        </div>
      </footer>

      <TrendAssistant />
    </div>
  );
};

export default App;
