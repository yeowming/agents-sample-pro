import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { MarketAsset } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  assets,
  onSelectAsset
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = assets.filter(a => {
    const matchesCat = selectedCategory === 'ALL' || a.category === selectedCategory;
    const matchesQ = a.symbol.toLowerCase().includes(query.toLowerCase()) ||
                     a.name.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-start justify-center pt-20 p-4">
      <div className="bg-[#1E222D] border border-[#2A2E39] rounded-lg w-full max-w-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Header Input */}
        <div className="p-3 border-b border-[#2A2E39] bg-[#171b26] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#2962FF] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search symbol, company, crypto or index (e.g., SPX, AAPL, BTC)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none text-white text-sm focus:outline-none placeholder-[#8d90a2]"
          />
          <button onClick={onClose} className="text-[#c3c5d8] hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 p-2.5 bg-[#171b26]/50 border-b border-[#2A2E39] text-xs overflow-x-auto">
          {['ALL', 'indices', 'stocks', 'crypto', 'forex', 'futures', 'bonds'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full font-medium uppercase text-[10px] transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#2962FF] text-white font-bold'
                  : 'bg-[#262a35] text-[#c3c5d8] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto divide-y divide-[#2A2E39]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[#8d90a2] text-xs">
              No market instruments found matching "{query}".
            </div>
          ) : (
            filtered.map((asset) => {
              const isUp = asset.change >= 0;
              return (
                <div
                  key={asset.id}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="p-3 hover:bg-[#262a35] cursor-pointer flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded bg-[#313441] flex items-center justify-center text-[10px] font-bold text-[#c3c5d8]">
                      {asset.countryOrType}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-xs group-hover:text-[#2962FF] transition-colors">
                        {asset.name}
                      </div>
                      <div className="text-[11px] text-[#8d90a2] font-mono">{asset.symbol}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-tabular font-bold text-xs text-white">
                      ${asset.last.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                    <div className={`text-[11px] font-tabular font-semibold flex items-center justify-end ${
                      isUp ? 'text-[#089981]' : 'text-[#F23645]'
                    }`}>
                      {isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
