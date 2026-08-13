import React from 'react';
import { MarketCategory } from '../types';

interface SidebarProps {
  activeCategory: MarketCategory | 'news';
  onSelectCategory: (category: MarketCategory | 'news') => void;
  watchlistCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeCategory,
  onSelectCategory,
  watchlistCount
}) => {
  const categories: { id: MarketCategory | 'news'; label: string; icon: string }[] = [
    { id: 'indices', label: 'Indices', icon: 'leaderboard' },
    { id: 'stocks', label: 'Stocks', icon: 'show_chart' },
    { id: 'crypto', label: 'Crypto', icon: 'currency_bitcoin' },
    { id: 'forex', label: 'Forex', icon: 'currency_exchange' },
    { id: 'futures', label: 'Futures', icon: 'query_stats' },
    { id: 'bonds', label: 'Bonds', icon: 'account_balance' },
    { id: 'news', label: 'Market News', icon: 'newspaper' }
  ];

  return (
    <aside className="bg-[#171b26] text-[#2962FF] font-medium w-64 border-r border-[#2A2E39] hidden lg:flex flex-col h-[calc(100vh-4rem)] sticky top-16 z-40">
      <div className="p-4 pb-3">
        <h2 className="text-lg font-semibold text-[#dfe2f2]">Markets</h2>
        <p className="text-xs text-[#c3c5d8]">Global Overview</p>
      </div>

      <nav className="flex-1 flex flex-col pt-2">
        {categories.map((item) => {
          const isActive = activeCategory === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectCategory(item.id)}
              className={`flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ease-in-out w-full text-left ${
                isActive
                  ? 'bg-[#313441] text-[#2962FF] border-r-4 border-[#2962FF]'
                  : 'text-[#c3c5d8] hover:bg-[#262a35] hover:text-[#dfe2f2]'
              }`}
            >
              <span className="material-symbols-outlined mr-3 text-lg">
                {item.icon}
              </span>
              <span className="flex-1">{item.label}</span>
              {item.id === 'indices' && (
                <span className="bg-[#089981]/20 text-[#089981] text-[9px] px-1.5 py-0.5 rounded font-bold">
                  LIVE
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Watchlist Quick Summary Footer Card */}
      <div className="p-4 border-t border-[#2A2E39] bg-[#0f131e]/50">
        <div className="flex justify-between items-center text-xs">
          <span className="text-[#c3c5d8] font-medium">Saved Watchlist</span>
          <span className="bg-[#2962FF]/20 text-[#2962FF] font-bold px-2 py-0.5 rounded-full text-[10px]">
            {watchlistCount} Assets
          </span>
        </div>
      </div>
    </aside>
  );
};
