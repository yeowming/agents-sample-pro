import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f131e] text-[#c3c5d8] text-xs border-t border-[#2A2E39] w-full py-8 px-6 mt-auto">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-lg font-bold text-white flex items-center gap-2 font-ibm">
          <span className="material-symbols-outlined text-[#2962FF]" style={{ fontVariationSettings: "'FILL' 1" }}>
            ssid_chart
          </span>
          TradingView
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-[#c3c5d8]">
          <a href="#" className="hover:underline hover:text-white transition-colors">About</a>
          <a href="#" className="hover:underline hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:underline hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:underline hover:text-white transition-colors">Help Center</a>
          <a href="#" className="hover:underline hover:text-white transition-colors">Terms of Use</a>
          <a href="#" className="hover:underline hover:text-white transition-colors">Privacy Policy</a>
        </nav>

        <div className="text-[#8d90a2]">
          © 2024 TradingView, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
