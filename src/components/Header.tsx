import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Star, TrendingUp, X, Check } from 'lucide-react';
import { MarketCategory } from '../types';

interface HeaderProps {
  activeTab: MarketCategory | 'news';
  setActiveTab: (tab: MarketCategory | 'news') => void;
  onOpenSearch: () => void;
  onToggleWatchlist: () => void;
  watchlistCount: number;
  paperBalance: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onToggleWatchlist,
  watchlistCount,
  paperBalance
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showGetStartedModal, setShowGetStartedModal] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: '1', text: 'S&P 500 reached a new session high (+0.83%)', time: '5m ago', read: false },
    { id: '2', text: 'BTC/USD broke resistance at $64,000', time: '18m ago', read: false },
    { id: '3', text: 'Federal Reserve rate statement released', time: '1h ago', read: true }
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="bg-[#0f131e] text-[#dfe2f2] border-b border-[#2A2E39] h-16 sticky top-0 z-50 flex items-center justify-between px-4 md:px-6">
      {/* Brand & Desktop Links */}
      <div className="flex items-center gap-6">
        <div 
          onClick={() => setActiveTab('indices')} 
          className="font-ibm text-2xl font-bold flex items-center gap-2 cursor-pointer text-white hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-[#2962FF]" style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}>
            ssid_chart
          </span>
          TradingView
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center h-16 text-sm font-medium">
          <button 
            onClick={() => setActiveTab('indices')}
            className="h-16 px-4 text-[#c3c5d8] hover:text-[#dfe2f2] hover:bg-[#262a35] transition-colors"
          >
            Products
          </button>
          <button 
            onClick={() => setActiveTab('indices')}
            className="h-16 px-4 text-[#c3c5d8] hover:text-[#dfe2f2] hover:bg-[#262a35] transition-colors"
          >
            Community
          </button>
          {/* Active Item: Markets */}
          <button 
            onClick={() => setActiveTab('indices')}
            className={`h-16 px-4 flex items-center transition-colors border-b-2 ${
              activeTab !== 'news' 
                ? 'text-[#2962FF] border-[#2962FF]' 
                : 'text-[#c3c5d8] border-transparent hover:text-[#dfe2f2] hover:bg-[#262a35]'
            }`}
          >
            Markets
          </button>
          <button 
            onClick={() => setActiveTab('news')}
            className={`h-16 px-4 flex items-center transition-colors border-b-2 ${
              activeTab === 'news' 
                ? 'text-[#2962FF] border-[#2962FF]' 
                : 'text-[#c3c5d8] border-transparent hover:text-[#dfe2f2] hover:bg-[#262a35]'
            }`}
          >
            News
          </button>
          <button 
            onClick={() => setActiveTab('forex')}
            className="h-16 px-4 text-[#c3c5d8] hover:text-[#dfe2f2] hover:bg-[#262a35] transition-colors"
          >
            Brokers
          </button>
        </nav>
      </div>

      {/* Right Actions & Search */}
      <div className="flex items-center gap-3">
        {/* Search Bar Button */}
        <button
          onClick={onOpenSearch}
          className="hidden sm:flex items-center bg-[#262a35] rounded-full px-4 py-1.5 border border-[#2A2E39] hover:border-[#8d90a2] transition-colors text-xs text-[#c3c5d8] group"
        >
          <Search className="w-4 h-4 mr-2 text-[#c3c5d8] group-hover:text-white" />
          <span className="w-36 text-left truncate">Search markets...</span>
          <div className="flex items-center gap-1 ml-2 text-[10px] opacity-60">
            <kbd className="border border-[#2A2E39] rounded px-1">Ctrl</kbd>
            <kbd className="border border-[#2A2E39] rounded px-1">K</kbd>
          </div>
        </button>

        {/* Watchlist Quick Drawer Toggle */}
        <button
          onClick={onToggleWatchlist}
          className="relative text-[#c3c5d8] hover:text-white hover:bg-[#262a35] p-2 rounded-full transition-colors flex items-center"
          title="Open Watchlist"
        >
          <Star className="w-5 h-5 text-amber-400 fill-amber-400/20" />
          {watchlistCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#2962FF] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {watchlistCount}
            </span>
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative text-[#c3c5d8] hover:text-white hover:bg-[#262a35] p-2 rounded-full transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#089981] rounded-full animate-pulse" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-[#1E222D] border border-[#2A2E39] rounded-lg shadow-xl p-3 z-50 text-xs">
              <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#2A2E39]">
                <span className="font-semibold text-white">Alerts & Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-[#2962FF] hover:underline flex items-center gap-1">
                    <Check className="w-3 h-3" /> Mark read
                  </button>
                )}
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className={`p-2 rounded ${n.read ? 'bg-[#171b26] text-[#c3c5d8]' : 'bg-[#262a35] text-white'}`}>
                    <p className="font-medium">{n.text}</p>
                    <span className="text-[10px] text-[#8d90a2]">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Paper Trading Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="text-[#c3c5d8] hover:text-white hover:bg-[#262a35] p-2 rounded-full transition-colors"
          >
            <User className="w-5 h-5" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-[#1E222D] border border-[#2A2E39] rounded-lg shadow-xl p-4 z-50 text-xs">
              <div className="flex items-center gap-3 pb-3 border-b border-[#2A2E39]">
                <div className="w-9 h-9 rounded-full bg-[#2962FF] flex items-center justify-center font-bold text-white text-sm">
                  TV
                </div>
                <div>
                  <p className="font-semibold text-white">Paper Trader</p>
                  <p className="text-[11px] text-[#8d90a2]">Pro Account Active</p>
                </div>
              </div>

              <div className="py-3 border-b border-[#2A2E39] space-y-1">
                <div className="flex justify-between text-[#c3c5d8]">
                  <span>Virtual Capital:</span>
                  <span className="font-tabular font-bold text-[#089981]">${paperBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-[#c3c5d8]">
                  <span>Status:</span>
                  <span className="text-emerald-400 font-medium">Live Feed Connected</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    setShowGetStartedModal(true);
                  }}
                  className="w-full bg-[#262a35] hover:bg-[#313441] text-white font-medium py-1.5 rounded transition-colors text-center"
                >
                  Account Settings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Primary Action Button */}
        <button
          onClick={() => setShowGetStartedModal(true)}
          className="bg-[#2962FF] text-white font-semibold rounded text-xs px-4 py-2 hover:opacity-90 transition-opacity ml-1"
        >
          Get started
        </button>
      </div>

      {/* Get Started Modal */}
      {showGetStartedModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1E222D] border border-[#2A2E39] rounded-lg w-full max-w-md p-6 relative shadow-2xl">
            <button
              onClick={() => setShowGetStartedModal(false)}
              className="absolute top-4 right-4 text-[#c3c5d8] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-[#2962FF]" style={{ fontSize: '36px' }}>
                ssid_chart
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">Welcome to TradingView</h3>
                <p className="text-xs text-[#c3c5d8]">Precision Financial Terminal & Real-Time Analytics</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#c3c5d8] mb-6">
              <div className="p-3 bg-[#171b26] rounded border border-[#2A2E39] flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-[#089981] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Real-Time Market Streaming</p>
                  <p className="text-[11px] mt-0.5">Track global indices, equities, crypto, and forex pairs with live price tick indicators.</p>
                </div>
              </div>

              <div className="p-3 bg-[#171b26] rounded border border-[#2A2E39] flex items-start gap-2">
                <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Interactive Paper Trading</p>
                  <p className="text-[11px] mt-0.5">Simulate buy and sell orders with a $100,000 virtual balance without real risk.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowGetStartedModal(false)}
              className="w-full bg-[#2962FF] hover:opacity-90 text-white font-semibold py-2.5 rounded transition-opacity"
            >
              Start Exploring Markets
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
