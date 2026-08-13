import React from 'react';
import { X, Star, Trash2, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { MarketAsset } from '../types';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistIds: string[];
  allAssets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  onRemoveFromWatchlist: (id: string) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlistIds,
  allAssets,
  onSelectAsset,
  onRemoveFromWatchlist
}) => {
  if (!isOpen) return null;

  const savedAssets = allAssets.filter(a => watchlistIds.includes(a.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      <div className="bg-[#1E222D] border-l border-[#2A2E39] w-full max-w-sm h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#2A2E39] bg-[#171b26] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h3 className="font-bold text-white text-base">Saved Watchlist</h3>
            <span className="bg-[#2962FF]/20 text-[#2962FF] text-xs font-bold px-2 py-0.5 rounded-full">
              {savedAssets.length}
            </span>
          </div>

          <button onClick={onClose} className="text-[#c3c5d8] hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Assets List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#2A2E39] p-2">
          {savedAssets.length === 0 ? (
            <div className="p-8 text-center text-[#8d90a2] text-xs space-y-2">
              <Star className="w-8 h-8 text-[#313441] mx-auto" />
              <p className="text-white font-semibold">Your watchlist is empty</p>
              <p>Star any symbol in the market summary table to track it here in real-time.</p>
            </div>
          ) : (
            savedAssets.map((asset) => {
              const isUp = asset.change >= 0;
              return (
                <div
                  key={asset.id}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="p-3 hover:bg-[#262a35] rounded-lg cursor-pointer flex items-center justify-between group transition-colors my-1"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm font-ibm group-hover:text-[#2962FF] transition-colors">
                        {asset.symbol}
                      </span>
                      <span className="text-[10px] text-[#8d90a2] uppercase bg-[#171b26] px-1.5 py-0.2 rounded border border-[#2A2E39]">
                        {asset.countryOrType}
                      </span>
                    </div>
                    <p className="text-xs text-[#c3c5d8] truncate max-w-[150px]">{asset.name}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-tabular font-bold text-xs text-white">
                        ${asset.last.toFixed(asset.category === 'forex' ? 4 : 2)}
                      </div>
                      <div className={`text-[11px] font-tabular font-semibold flex items-center justify-end ${
                        isUp ? 'text-[#089981]' : 'text-[#F23645]'
                      }`}>
                        {isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromWatchlist(asset.id);
                      }}
                      className="text-[#8d90a2] hover:text-[#F23645] p-1.5 rounded hover:bg-[#171b26] transition-colors"
                      title="Remove from Watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
