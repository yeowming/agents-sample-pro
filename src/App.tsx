import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MarketTable } from './components/MarketTable';
import { AssetDetailModal } from './components/AssetDetailModal';
import { SearchModal } from './components/SearchModal';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { NewsSection } from './components/NewsSection';
import { Footer } from './components/Footer';

import { INITIAL_MARKET_ASSETS, SAMPLE_NEWS } from './data/marketData';
import { MarketAsset, MarketCategory, PaperTrade } from './types';

export default function App() {
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_MARKET_ASSETS);
  const [activeCategory, setActiveCategory] = useState<MarketCategory | 'news'>('indices');
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [lastUpdatedTickId, setLastUpdatedTickId] = useState<string | undefined>(undefined);

  // LocalStorage Watchlist
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tradingview_watchlist');
      return saved ? JSON.parse(saved) : ['spx', 'btcusd', 'nvda', 'gold'];
    } catch {
      return ['spx', 'btcusd', 'nvda', 'gold'];
    }
  });

  // Paper Trading Account
  const [paperBalance, setPaperBalance] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tradingview_paper_balance');
      return saved ? Number(saved) : 100000;
    } catch {
      return 100000;
    }
  });

  const [paperTrades, setPaperTrades] = useState<PaperTrade[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('tradingview_watchlist', JSON.stringify(watchlist));
    } catch (err) {
      console.error('Failed to save watchlist', err);
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      localStorage.setItem('tradingview_paper_balance', paperBalance.toString());
    } catch (err) {
      console.error('Failed to save balance', err);
    }
  }, [paperBalance]);

  // Simulated Real-Time Price Ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prevAssets => {
        if (prevAssets.length === 0) return prevAssets;
        const randomIndex = Math.floor(Math.random() * prevAssets.length);
        const target = prevAssets[randomIndex];
        
        // Slight fluctuation
        const deltaPercent = (Math.random() - 0.49) * 0.006;
        const newPrice = Math.max(0.01, target.last * (1 + deltaPercent));
        const diff = newPrice - target.last;
        const newChange = target.change + diff;
        const newChangePercent = target.changePercent + deltaPercent * 100;

        const updatedHistory = target.history1D ? [...target.history1D] : [];
        if (updatedHistory.length > 0) {
          const lastPoint = updatedHistory[updatedHistory.length - 1];
          updatedHistory[updatedHistory.length - 1] = {
            ...lastPoint,
            price: Number(newPrice.toFixed(2))
          };
        }

        const updatedAsset: MarketAsset = {
          ...target,
          last: Number(newPrice.toFixed(target.category === 'forex' ? 4 : 2)),
          change: Number(newChange.toFixed(target.category === 'forex' ? 4 : 2)),
          changePercent: Number(newChangePercent.toFixed(2)),
          isUp: newChange >= 0,
          history1D: updatedHistory
        };

        setLastUpdatedTickId(target.id);
        
        // If modal open, keep active modal asset in sync
        setSelectedAsset(curr => curr && curr.id === target.id ? updatedAsset : curr);

        const newArr = [...prevAssets];
        newArr[randomIndex] = updatedAsset;
        return newArr;
      });
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const handleToggleWatchlist = (assetId: string) => {
    setWatchlist(prev => 
      prev.includes(assetId) ? prev.filter(id => id !== assetId) : [...prev, assetId]
    );
  };

  const handleExecutePaperTrade = (tradeData: Omit<PaperTrade, 'id' | 'timestamp'>) => {
    const newTrade: PaperTrade = {
      ...tradeData,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString()
    };
    setPaperTrades(prev => [newTrade, ...prev]);
    if (tradeData.type === 'Buy') {
      setPaperBalance(prev => prev - tradeData.totalValue);
    } else {
      setPaperBalance(prev => prev + tradeData.totalValue);
    }
  };

  const handleSelectAssetBySymbol = (symbol: string) => {
    const found = assets.find(a => a.symbol === symbol);
    if (found) {
      setSelectedAsset(found);
    }
  };

  return (
    <div className="bg-[#0f131e] text-[#dfe2f2] min-h-screen flex flex-col font-sans antialiased">
      {/* Navigation Header */}
      <Header
        activeTab={activeCategory}
        setActiveTab={(tab) => setActiveCategory(tab)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleWatchlist={() => setIsWatchlistOpen(!isWatchlistOpen)}
        watchlistCount={watchlist.length}
        paperBalance={paperBalance}
      />

      {/* Main Container */}
      <div className="flex flex-1 w-full">
        {/* Left Sidebar */}
        <Sidebar
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
          watchlistCount={watchlist.length}
        />

        {/* Content Area */}
        <main className="flex-1 p-4 md:p-6 max-w-[1280px] mx-auto w-full overflow-x-hidden">
          {/* Page Title & Status Header */}
          <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2E39] pb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-ibm text-white mb-1">
                Market Summary
              </h1>
              <p className="text-xs md:text-sm text-[#c3c5d8]">
                Real-time quotes, technical analysis and financial news streaming live.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="font-mono text-xs text-[#c3c5d8] flex items-center bg-[#1E222D] px-3 py-1.5 rounded border border-[#2A2E39]">
                <span className="w-2 h-2 rounded-full bg-[#089981] mr-2 animate-pulse" />
                Market Open
              </div>
            </div>
          </div>

          {/* Render Active View */}
          {activeCategory === 'news' ? (
            <NewsSection
              articles={SAMPLE_NEWS}
              assets={assets}
              onSelectAssetBySymbol={handleSelectAssetBySymbol}
            />
          ) : (
            <MarketTable
              assets={assets}
              category={activeCategory}
              onSelectAsset={(asset) => setSelectedAsset(asset)}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
              lastUpdatedTickId={lastUpdatedTickId}
            />
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Asset Detail Dialog */}
      {selectedAsset && (
        <AssetDetailModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
          isSaved={watchlist.includes(selectedAsset.id)}
          onToggleWatchlist={handleToggleWatchlist}
          paperBalance={paperBalance}
          onExecutePaperTrade={handleExecutePaperTrade}
        />
      )}

      {/* Search Keyboard / Trigger Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        assets={assets}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />

      {/* Saved Watchlist Drawer */}
      <WatchlistDrawer
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        watchlistIds={watchlist}
        allAssets={assets}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
        onRemoveFromWatchlist={handleToggleWatchlist}
      />
    </div>
  );
}
