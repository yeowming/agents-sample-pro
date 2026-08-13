import React, { useState } from 'react';
import { Newspaper, Flame, Clock, Tag, ExternalLink, ArrowRight } from 'lucide-react';
import { NewsArticle, MarketAsset } from '../types';

interface NewsSectionProps {
  articles: NewsArticle[];
  assets: MarketAsset[];
  onSelectAssetBySymbol: (symbol: string) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  articles,
  assets,
  onSelectAssetBySymbol
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Macroeconomics', 'Equities', 'Crypto', 'Commodities'];

  const filteredArticles = articles.filter(a => 
    selectedCategory === 'ALL' || a.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  return (
    <section className="mb-12 bg-[#1E222D] border border-[#2A2E39] rounded-lg p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#2A2E39]">
        <div>
          <h2 className="text-xl font-bold text-white font-ibm flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#2962FF]" /> Live Financial News & Analysis
          </h2>
          <p className="text-xs text-[#c3c5d8] mt-1">Real-time market insights, central bank communications, and earnings highlights.</p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#2962FF] text-white font-bold'
                  : 'bg-[#171b26] text-[#c3c5d8] hover:text-white border border-[#2A2E39]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredArticles.map((article) => {
          const relatedAsset = assets.find(a => a.symbol === article.relatedSymbol);

          return (
            <div
              key={article.id}
              className="bg-[#171b26] border border-[#2A2E39] rounded-lg p-4 hover:border-[#434656] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#2962FF]/20 text-[#2962FF]">
                    {article.category}
                  </span>

                  <span className="text-[10px] text-[#8d90a2] flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {article.timeAgo}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white hover:text-[#2962FF] transition-colors leading-snug mb-2">
                  {article.title}
                </h3>

                <p className="text-xs text-[#c3c5d8] line-clamp-3 mb-4 leading-relaxed">
                  {article.snippet}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#2A2E39]/50 text-xs">
                <span className="text-[#8d90a2] font-medium">{article.source}</span>

                {article.relatedSymbol && (
                  <button
                    onClick={() => onSelectAssetBySymbol(article.relatedSymbol!)}
                    className="flex items-center gap-1 text-[#2962FF] hover:underline font-medium"
                  >
                    View {article.relatedSymbol} <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
