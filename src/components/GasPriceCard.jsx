import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const GasPriceCard = ({ chain, gasData, isSelected, onClick }) => {
  if (!gasData) {
    return (
      <div className="glass-effect rounded-lg p-4 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-xl ${chain.color}`}>{chain.icon}</span>
            <div>
              <div className="h-4 bg-white bg-opacity-20 rounded w-16 mb-1"></div>
              <div className="h-3 bg-white bg-opacity-20 rounded w-12"></div>
            </div>
          </div>
          <div className="text-right">
            <div className="h-5 bg-white bg-opacity-20 rounded w-12 mb-1"></div>
            <div className="h-3 bg-white bg-opacity-20 rounded w-8"></div>
          </div>
        </div>
      </div>
    );
  }

  const getPriceLevel = (price) => {
    if (price < 20) return { level: 'low', color: 'text-green-400', bg: 'bg-green-400' };
    if (price < 50) return { level: 'medium', color: 'text-yellow-400', bg: 'bg-yellow-400' };
    return { level: 'high', color: 'text-red-400', bg: 'bg-red-400' };
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-red-400" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const priceLevel = getPriceLevel(gasData.gasPrice);

  return (
    <button
      onClick={onClick}
      className={`w-full glass-effect rounded-lg p-4 transition-all duration-200 ${
        isSelected
          ? 'ring-2 ring-blue-400 gas-price-glow'
          : 'hover:bg-white hover:bg-opacity-10'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`text-xl ${chain.color}`}>{chain.icon}</span>
          <div className="text-left">
            <p className="font-medium text-white">{chain.name}</p>
            <p className="text-sm text-gray-300">
              Est. Fee: ${gasData.estimatedFee}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-lg font-bold ${priceLevel.color}`}>
              {gasData.gasPrice}
            </span>
            <span className="text-sm text-gray-300">gwei</span>
          </div>
          <div className="flex items-center gap-1">
            {getTrendIcon(gasData.trend)}
            <span className="text-xs text-gray-400">
              {Math.abs(gasData.trend)}%
            </span>
          </div>
        </div>
      </div>
      
      {/* Price level indicator */}
      <div className="mt-3 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${priceLevel.bg}`}></div>
        <span className={`text-xs font-medium ${priceLevel.color}`}>
          {priceLevel.level.toUpperCase()} FEES
        </span>
      </div>
    </button>
  );
};

export default GasPriceCard;