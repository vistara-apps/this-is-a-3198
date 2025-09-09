// Mock data for gas prices and predictions
export const mockGasData = () => {
  const basePrice = {
    ethereum: 25 + Math.random() * 30,
    polygon: 30 + Math.random() * 20,
    optimism: 15 + Math.random() * 15
  };

  return {
    ethereum: {
      gasPrice: Math.round(basePrice.ethereum),
      estimatedFee: (basePrice.ethereum * 0.000021 * 2000).toFixed(2),
      trend: (Math.random() - 0.5) * 20,
      timestamp: Date.now()
    },
    polygon: {
      gasPrice: Math.round(basePrice.polygon),
      estimatedFee: (basePrice.polygon * 0.000021 * 500).toFixed(2),
      trend: (Math.random() - 0.5) * 15,
      timestamp: Date.now()
    },
    optimism: {
      gasPrice: Math.round(basePrice.optimism),
      estimatedFee: (basePrice.optimism * 0.000021 * 1500).toFixed(2),
      trend: (Math.random() - 0.5) * 10,
      timestamp: Date.now()
    }
  };
};

export const generatePredictionData = (currentPrice) => {
  const predictions = [];
  const hours = ['Now', '1h', '2h', '3h', '4h', '6h', '12h', '24h'];
  
  let price = currentPrice;
  
  hours.forEach((hour, index) => {
    // Simulate price movement with some randomness
    if (index > 0) {
      const change = (Math.random() - 0.5) * 10;
      price = Math.max(5, price + change);
    }
    
    predictions.push({
      time: hour,
      price: Math.round(price * 10) / 10,
      confidence: Math.round(85 + Math.random() * 15)
    });
  });
  
  return predictions;
};

// Gas price thresholds for color coding
export const getGasPriceLevel = (price, chain) => {
  const thresholds = {
    ethereum: { low: 20, medium: 50 },
    polygon: { low: 30, medium: 60 },
    optimism: { low: 15, medium: 40 }
  };
  
  const threshold = thresholds[chain] || thresholds.ethereum;
  
  if (price < threshold.low) return 'low';
  if (price < threshold.medium) return 'medium';
  return 'high';
};