import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Star, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import { MarketAsset, MarketCategory, Rating } from '../types';

interface MarketTableProps {
  assets: MarketAsset[];
  category: MarketCategory;
  onSelectAsset: (asset: MarketAsset) => void;
  watchlist: string[];
  onToggleWatchlist: (assetId: string) => void;
  lastUpdatedTickId?: string;
}

export const MarketTable: React.FC<MarketTableProps> = ({
  assets,
  category,
  onSelectAsset,
  watchlist,
  onToggleWatchlist,
  lastUpdatedTickId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<string>('ALL');
  const [sortField, setSortField] = useState<'symbol' | 'last' | 'changePercent' | 'rating'>('changePercent');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Category Title Mapping
  const categoryTitles: Record<MarketCategory, { title: string; subtitle: string }> = {
    indices: { title: 'Major World Indices', subtitle: 'Benchmark equity indices across Americas, Europe, and Asia-Pacific.' },
    stocks: { title: 'Most Active Stocks', subtitle: 'Top performing equities by market capitalization and daily volume.' },
    crypto: { title: 'Top Digital Assets', subtitle: 'Leading cryptocurrencies, DeFi tokens, and digital currencies.' },
    forex: { title: 'Major Currency Pairs', subtitle: 'Global foreign exchange rates and currency crosses.' },
    futures: { title: 'Commodity & Index Futures', subtitle: 'Raw materials, metals, energy, and stock index futures.' },
    bonds: { title: 'Sovereign Bond Yields', subtitle: 'Government debt instruments and benchmark treasury yields.' }
  };

  const currentCategoryInfo = categoryTitles[category] || {
    title: 'Market Overview',
    subtitle: 'Real-time financial assets streaming quotes.'
  };

  // Filter & Search
  const filteredAssets = assets.filter(asset => {
    const matchesCategory = asset.category === category;
    const matchesSearch = 
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = ratingFilter === 'ALL' || asset.rating.toUpperCase() === ratingFilter.toUpperCase();
    return matchesCategory && matchesSearch && matchesRating;
  });

  // Sort
  const sortedAssets = [...filteredAssets].sort((a, b) => {
    let aVal: number | string = a[sortField];
    let bVal: number | string = b[sortField];

    if (sortField === 'rating') {
      const ratingWeights: Record<Rating, number> = {
        'Strong Buy': 5,
        'Buy': 4,
        'Neutral': 3,
        'Sell': 2,
        'Strong Sell': 1
      };
      aVal = ratingWeights[a.rating];
      bVal = ratingWeights[b.rating];
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field: 'symbol' | 'last' | 'changePercent' | 'rating') => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getRatingBadge = (rating: Rating) => {
    switch (rating) {
      case 'Strong Buy':
        return 'bg-[#2962FF]/20 text-[#2962FF] border border-[#2962FF]/30';
      case 'Buy':
        return 'bg-[#089981]/20 text-[#089981] border border-[#089981]/30';
      case 'Neutral':
        return 'bg-[#313441] text-[#c3c5d8] border border-[#434656]';
      case 'Sell':
        return 'bg-[#F23645]/20 text-[#F23645] border border-[#F23645]/30';
      case 'Strong Sell':
        return 'bg-[#F23645]/30 text-[#F23645] border border-[#F23645]/50 font-bold';
      default:
        return 'bg-[#313441] text-[#c3c5d8]';
    }
  };

  return (
    <section className="mb-12 bg-[#1E222D] border border-[#2A2E39] rounded-lg overflow-hidden flex flex-col shadow-lg">
      {/* Table Header Controls */}
      <div className="p-4 border-b border-[#2A2E39] bg-[#353945]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#dfe2f2] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962FF]">public</span>
            {currentCategoryInfo.title}
          </h3>
          <p className="text-xs text-[#c3c5d8] mt-0.5">{currentCategoryInfo.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-[#8d90a2]" />
            <input
              type="text"
              placeholder="Filter symbol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#171b26] border border-[#2A2E39] rounded text-xs text-white pl-8 pr-3 py-1 focus:outline-none focus:border-[#2962FF] w-36 sm:w-44"
            />
          </div>

          {/* Rating Filter Dropdown */}
          <div className="flex items-center gap-1 bg-[#171b26] border border-[#2A2E39] rounded px-2 py-1">
            <SlidersHorizontal className="w-3 h-3 text-[#8d90a2]" />
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="bg-transparent text-xs text-[#c3c5d8] focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#1E222D]">All Ratings</option>
              <option value="STRONG BUY" className="bg-[#1E222D]">Strong Buy</option>
              <option value="BUY" className="bg-[#1E222D]">Buy</option>
              <option value="NEUTRAL" className="bg-[#1E222D]">Neutral</option>
              <option value="SELL" className="bg-[#1E222D]">Sell</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="font-semibold text-[11px] uppercase tracking-wider text-[#c3c5d8] border-b border-[#2A2E39] bg-[#171b26]/60">
              <th className="py-3 px-4 w-10"></th>
              <th 
                onClick={() => handleSort('symbol')} 
                className="py-3 px-4 font-normal cursor-pointer hover:text-white transition-colors"
              >
                Symbol {sortField === 'symbol' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th 
                onClick={() => handleSort('last')} 
                className="py-3 px-4 font-normal text-right cursor-pointer hover:text-white transition-colors"
              >
                Last {sortField === 'last' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th className="py-3 px-4 font-normal text-right">Chg</th>
              <th 
                onClick={() => handleSort('changePercent')} 
                className="py-3 px-4 font-normal text-right cursor-pointer hover:text-white transition-colors"
              >
                Chg % {sortField === 'changePercent' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
              </th>
              <th className="py-3 px-4 font-normal text-center w-28">7D Trend</th>
              <th 
                onClick={() => handleSort('rating')} 
                className="py-3 px-4 font-normal cursor-pointer hover:text-white transition-colors"
              >
                Technical Rating {sortField === 'rating' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
              </th>
            </tr>
          </thead>
          <tbody className="font-tabular text-xs">
            {sortedAssets.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#c3c5d8]">
                  No matching assets found for "{searchTerm}" in this view.
                </td>
              </tr>
            ) : (
              sortedAssets.map((asset, index) => {
                const isSaved = watchlist.includes(asset.id);
                const isJustUpdated = lastUpdatedTickId === asset.id;
                const isUp = asset.change >= 0;

                return (
                  <tr
                    key={asset.id}
                    onClick={() => onSelectAsset(asset)}
                    className={`border-b border-[#2A2E39] transition-colors cursor-pointer group hover:bg-[#262a35] ${
                      index % 2 === 1 ? 'bg-white/[0.015]' : ''
                    } ${
                      isJustUpdated ? (isUp ? 'tick-flash-up' : 'tick-flash-down') : ''
                    }`}
                  >
                    {/* Star Bookmark */}
                    <td 
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(asset.id);
                      }} 
                      className="py-3 px-2 text-center"
                    >
                      <button className="text-[#8d90a2] hover:text-amber-400 transition-colors p-1">
                        <Star className={`w-3.5 h-3.5 ${isSaved ? 'text-amber-400 fill-amber-400' : ''}`} />
                      </button>
                    </td>

                    {/* Symbol & Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded bg-[#313441] flex items-center justify-center text-[10px] font-bold text-[#c3c5d8] border border-[#2A2E39]">
                          {asset.countryOrType}
                        </div>
                        <div>
                          <div className="text-white font-sans text-sm font-semibold flex items-center gap-1">
                            {asset.name}
                          </div>
                          <div className="text-[#c3c5d8] text-[11px] font-mono">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>

                    {/* Last Price */}
                    <td className="py-3 px-4 text-right text-white font-bold text-sm">
                      {asset.last.toLocaleString('en-US', {
                        minimumFractionDigits: asset.category === 'forex' ? 4 : 2,
                        maximumFractionDigits: asset.category === 'forex' ? 4 : 2
                      })}
                    </td>

                    {/* Net Change */}
                    <td className={`py-3 px-4 text-right font-semibold ${isUp ? 'text-[#089981]' : 'text-[#F23645]'}`}>
                      {isUp ? '+' : ''}{asset.change.toFixed(asset.category === 'forex' ? 4 : 2)}
                    </td>

                    {/* Change % Badge */}
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-flex items-center justify-end px-2 py-1 rounded text-xs font-semibold ${
                        isUp ? 'text-[#089981] bg-[#089981]/15' : 'text-[#F23645] bg-[#F23645]/15'
                      }`}>
                        {isUp ? <ArrowUp className="w-3 h-3 mr-0.5" /> : <ArrowDown className="w-3 h-3 mr-0.5" />}
                        {Math.abs(asset.changePercent).toFixed(2)}%
                      </span>
                    </td>

                    {/* 7D Sparkline */}
                    <td className="py-3 px-4">
                      <div className="flex justify-center">
                        <div className={isUp ? 'sparkline-up' : 'sparkline-down'} />
                      </div>
                    </td>

                    {/* Technical Rating */}
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${getRatingBadge(asset.rating)}`}>
                        {asset.rating}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
