import React, { useState } from 'react';
import { X, Star, TrendingUp, TrendingDown, DollarSign, Activity, Zap, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketAsset, PaperTrade } from '../types';

interface AssetDetailModalProps {
  asset: MarketAsset;
  onClose: () => void;
  isSaved: boolean;
  onToggleWatchlist: (id: string) => void;
  paperBalance: number;
  onExecutePaperTrade: (trade: Omit<PaperTrade, 'id' | 'timestamp'>) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isSaved,
  onToggleWatchlist,
  paperBalance,
  onExecutePaperTrade
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y'>('1D');
  const [tradeType, setTradeType] = useState<'Buy' | 'Sell'>('Buy');
  const [shares, setShares] = useState<number>(10);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const isUp = asset.change >= 0;
  const chartColor = isUp ? '#089981' : '#F23645';

  // Selected history
  const chartData = asset.history1D || [];

  const totalCost = shares * asset.last;

  const handleTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (shares <= 0) return;
    if (tradeType === 'Buy' && totalCost > paperBalance) {
      alert('Insufficient virtual balance for this order.');
      return;
    }

    onExecutePaperTrade({
      symbol: asset.symbol,
      assetName: asset.name,
      type: tradeType,
      shares,
      price: asset.last,
      totalValue: totalCost
    });

    setOrderSuccess(`Order Executed: ${tradeType} ${shares} shares of ${asset.symbol} at $${asset.last.toFixed(2)}`);
    setTimeout(() => setOrderSuccess(null), 4000);
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#1E222D] border border-[#2A2E39] rounded-lg w-full max-w-5xl my-auto overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="p-4 sm:p-6 border-b border-[#2A2E39] bg-[#171b26] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#313441] flex items-center justify-center font-bold text-sm text-[#c3c5d8] border border-[#2A2E39]">
              {asset.countryOrType}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-white font-ibm">{asset.name}</h2>
                <span className="text-xs font-mono font-medium text-[#c3c5d8] bg-[#262a35] px-2 py-0.5 rounded border border-[#2A2E39]">
                  {asset.symbol}
                </span>
              </div>
              <p className="text-xs text-[#c3c5d8] mt-1 capitalize">Category: {asset.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatchlist(asset.id)}
              className={`p-2 rounded border transition-colors flex items-center gap-1.5 text-xs font-medium ${
                isSaved 
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                  : 'bg-[#262a35] border-[#2A2E39] text-[#c3c5d8] hover:text-white'
              }`}
            >
              <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Watchlist'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#c3c5d8] hover:text-white hover:bg-[#262a35] rounded transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Content Scrollable Area */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Price Header & Live Metrics */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 bg-[#171b26] p-4 rounded-lg border border-[#2A2E39]">
            <div>
              <span className="text-xs text-[#8d90a2] block mb-1">Live Market Price</span>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold font-tabular text-white">
                  ${asset.last.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className={`inline-flex items-center font-tabular font-bold text-sm ${isUp ? 'text-[#089981]' : 'text-[#F23645]'}`}>
                  {isUp ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {isUp ? '+' : ''}{asset.change.toFixed(2)} ({isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="text-right">
                <span className="text-[#8d90a2] block">24h High</span>
                <span className="font-tabular text-white font-medium">${asset.high24h ?? (asset.last * 1.02).toFixed(2)}</span>
              </div>
              <div className="w-px h-6 bg-[#2A2E39]" />
              <div className="text-right">
                <span className="text-[#8d90a2] block">24h Low</span>
                <span className="font-tabular text-white font-medium">${asset.low24h ?? (asset.last * 0.98).toFixed(2)}</span>
              </div>
              <div className="w-px h-6 bg-[#2A2E39]" />
              <div className="text-right">
                <span className="text-[#8d90a2] block">24h Vol</span>
                <span className="font-tabular text-white font-medium">{asset.volume24h ?? '12.4M'}</span>
              </div>
            </div>
          </div>

          {/* Interactive Recharts Area Chart */}
          <div className="bg-[#171b26] p-4 rounded-lg border border-[#2A2E39]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-[#dfe2f2] uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#2962FF]" /> Price Action & Volume
              </span>

              {/* Timeframe selector */}
              <div className="flex bg-[#262a35] rounded p-0.5 border border-[#2A2E39] text-xs">
                {(['1D', '1W', '1M', '1Y'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded font-medium transition-colors ${
                      timeframe === tf
                        ? 'bg-[#2962FF] text-white shadow'
                        : 'text-[#c3c5d8] hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColor} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={chartColor} stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    stroke="#8d90a2" 
                    tick={{ fill: '#8d90a2', fontSize: 10 }}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={['auto', 'auto']} 
                    orientation="right"
                    stroke="#8d90a2" 
                    tick={{ fill: '#8d90a2', fontSize: 10 }}
                    tickFormatter={(val) => `$${val.toLocaleString()}`}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1E222D', borderColor: '#2A2E39', borderRadius: '6px', color: '#fff' }}
                    labelStyle={{ color: '#c3c5d8', fontSize: '11px' }}
                    formatter={(val: any) => [`$${Number(val).toFixed(2)}`, 'Price']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke={chartColor} 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Technical Gauge & Key Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Technical Rating Analysis */}
            <div className="bg-[#171b26] p-4 rounded-lg border border-[#2A2E39] flex flex-col justify-between">
              <h4 className="text-xs font-semibold text-[#dfe2f2] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#089981]" /> Technical Gauge & Oscillators
              </h4>

              <div className="flex items-center justify-between p-3 bg-[#1E222D] rounded border border-[#2A2E39] mb-4">
                <div>
                  <span className="text-[11px] text-[#8d90a2]">Overall Signal</span>
                  <p className="text-base font-bold text-white">{asset.rating}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[#8d90a2]">RSI (14)</span>
                  <p className="text-sm font-mono font-semibold text-[#2962FF]">{asset.technicals?.rsi ?? 62.5}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-[#1E222D] rounded">
                  <span className="text-[#8d90a2] block text-[10px]">MACD (12, 26)</span>
                  <span className="font-semibold text-emerald-400">{asset.technicals?.macd ?? 'Buy'}</span>
                </div>
                <div className="p-2 bg-[#1E222D] rounded">
                  <span className="text-[#8d90a2] block text-[10px]">Stochastic %K</span>
                  <span className="font-semibold text-white">{asset.technicals?.stoch ?? 74.2}</span>
                </div>
                <div className="p-2 bg-[#1E222D] rounded">
                  <span className="text-[#8d90a2] block text-[10px]">50-Day SMA</span>
                  <span className="font-mono text-white">${asset.technicals?.ma50 ?? (asset.last * 0.96).toFixed(2)}</span>
                </div>
                <div className="p-2 bg-[#1E222D] rounded">
                  <span className="text-[#8d90a2] block text-[10px]">200-Day SMA</span>
                  <span className="font-mono text-white">${asset.technicals?.ma200 ?? (asset.last * 0.88).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Interactive Paper Trading Panel */}
            <div className="bg-[#171b26] p-4 rounded-lg border border-[#2A2E39]">
              <h4 className="text-xs font-semibold text-[#dfe2f2] uppercase tracking-wider mb-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-[#2962FF]" /> Virtual Paper Trading</span>
                <span className="text-[11px] text-[#089981] font-mono">Bal: ${paperBalance.toLocaleString()}</span>
              </h4>

              {orderSuccess && (
                <div className="mb-3 p-2.5 bg-[#089981]/20 border border-[#089981]/50 text-[#089981] text-xs rounded flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{orderSuccess}</span>
                </div>
              )}

              <form onSubmit={handleTrade} className="space-y-3 text-xs">
                {/* Buy / Sell Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTradeType('Buy')}
                    className={`py-2 rounded font-bold uppercase transition-colors ${
                      tradeType === 'Buy' 
                        ? 'bg-[#089981] text-white shadow' 
                        : 'bg-[#1E222D] text-[#c3c5d8] hover:bg-[#262a35]'
                    }`}
                  >
                    Buy (Long)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTradeType('Sell')}
                    className={`py-2 rounded font-bold uppercase transition-colors ${
                      tradeType === 'Sell' 
                        ? 'bg-[#F23645] text-white shadow' 
                        : 'bg-[#1E222D] text-[#c3c5d8] hover:bg-[#262a35]'
                    }`}
                  >
                    Sell (Short)
                  </button>
                </div>

                {/* Shares input */}
                <div>
                  <label className="text-[#8d90a2] block mb-1">Shares / Units</label>
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={shares}
                    onChange={(e) => setShares(Number(e.target.value))}
                    className="w-full bg-[#1E222D] border border-[#2A2E39] rounded px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-[#2962FF]"
                  />
                </div>

                {/* Summary */}
                <div className="p-3 bg-[#1E222D] rounded border border-[#2A2E39] space-y-1">
                  <div className="flex justify-between text-[#c3c5d8]">
                    <span>Execution Price:</span>
                    <span className="font-mono text-white">${asset.last.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#c3c5d8] font-bold">
                    <span>Est. Order Value:</span>
                    <span className="font-mono text-white">${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full py-2.5 rounded font-bold text-white transition-opacity uppercase ${
                    tradeType === 'Buy' ? 'bg-[#089981] hover:opacity-90' : 'bg-[#F23645] hover:opacity-90'
                  }`}
                >
                  Place {tradeType} Order
                </button>
              </form>
            </div>
          </div>

          {/* Asset Description */}
          {asset.description && (
            <div className="bg-[#171b26] p-4 rounded-lg border border-[#2A2E39]">
              <h4 className="text-xs font-semibold text-[#dfe2f2] uppercase tracking-wider mb-1">About {asset.name}</h4>
              <p className="text-xs text-[#c3c5d8] leading-relaxed">{asset.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
