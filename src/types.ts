export type MarketCategory = 'indices' | 'stocks' | 'crypto' | 'forex' | 'futures' | 'bonds';

export type Rating = 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell';

export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  countryOrType: string;
  category: MarketCategory;
  last: number;
  change: number;
  changePercent: number;
  rating: Rating;
  sparkline: number[]; // relative array of 10 points
  isUp: boolean;
  
  // Detailed stats
  high24h?: number;
  low24h?: number;
  volume24h?: string;
  marketCap?: string;
  peRatio?: number;
  yearHigh?: number;
  yearLow?: number;
  description?: string;
  
  // Historical chart data
  history1D?: { time: string; price: number; volume: number }[];
  history1W?: { time: string; price: number; volume: number }[];
  history1M?: { time: string; price: number; volume: number }[];
  history1Y?: { time: string; price: number; volume: number }[];
  
  // Technical Analysis indicators
  technicals?: {
    rsi: number;
    macd: 'Buy' | 'Sell' | 'Neutral';
    stoch: number;
    ma50: number;
    ma200: number;
    summaryScore: number; // -10 to +10
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  category: string;
  snippet: string;
  url?: string;
  impact: 'High' | 'Medium' | 'Low';
  relatedSymbol?: string;
}

export interface PaperTrade {
  id: string;
  symbol: string;
  assetName: string;
  type: 'Buy' | 'Sell';
  shares: number;
  price: number;
  totalValue: number;
  timestamp: string;
}
