import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Eye, TrendingUp, Bell, Zap, Activity, DollarSign } from 'lucide-react';
import GasPriceCard from './components/GasPriceCard';
import PredictionChart from './components/PredictionChart';
import NotificationToggle from './components/NotificationToggle';
import ActionableButton from './components/ActionableButton';
import PremiumModal from './components/PremiumModal';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockGasData, generatePredictionData } from './utils/mockData';

function App() {
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [gasData, setGasData] = useState({});
  const [predictions, setPredictions] = useState({});
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [notifications, setNotifications] = useState({
    ethereum: false,
    polygon: false,
    optimism: false
  });
  const [targetFees, setTargetFees] = useState({
    ethereum: 20,
    polygon: 30,
    optimism: 15
  });

  const { createSession } = usePaymentContext();

  // Simulate real-time gas data fetching
  useEffect(() => {
    const fetchGasData = () => {
      const newGasData = mockGasData();
      setGasData(newGasData);
      
      if (isPremiumUser) {
        const newPredictions = {};
        Object.keys(newGasData).forEach(chain => {
          newPredictions[chain] = generatePredictionData(newGasData[chain].gasPrice);
        });
        setPredictions(newPredictions);
      }
    };

    fetchGasData();
    const interval = setInterval(fetchGasData, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [isPremiumUser]);

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      setIsPremiumUser(true);
      setShowPremiumModal(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleNotificationToggle = (chain) => {
    if (!isPremiumUser) {
      setShowPremiumModal(true);
      return;
    }
    setNotifications(prev => ({
      ...prev,
      [chain]: !prev[chain]
    }));
  };

  const handlePredictClick = () => {
    if (!isPremiumUser) {
      setShowPremiumModal(true);
      return;
    }
    // Prediction functionality is already available for premium users
  };

  const chains = [
    { id: 'ethereum', name: 'Ethereum', icon: '⟠', color: 'text-blue-400' },
    { id: 'polygon', name: 'Polygon', icon: '⬟', color: 'text-purple-400' },
    { id: 'optimism', name: 'Optimism', icon: '○', color: 'text-red-400' }
  ];

  return (
    <div className="min-h-screen gradient-bg text-white">
      {/* Header */}
      <header className="px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">GasGazer</h1>
            <p className="text-sm text-gray-300">Crystal Ball for Cheaper Crypto</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isPremiumUser && (
            <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-semibold rounded-full">
              PRO
            </span>
          )}
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pb-6 max-w-7xl mx-auto">
        {/* Chain Selector */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Select Network
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {chains.map((chain) => (
              <button
                key={chain.id}
                onClick={() => setSelectedChain(chain.id)}
                className={`p-4 rounded-lg glass-effect transition-all duration-200 ${
                  selectedChain === chain.id
                    ? 'ring-2 ring-blue-400 gas-price-glow'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-2xl ${chain.color}`}>{chain.icon}</span>
                  <div className="text-left">
                    <p className="font-medium">{chain.name}</p>
                    {gasData[chain.id] && (
                      <p className="text-sm text-gray-300">
                        {gasData[chain.id].gasPrice} gwei
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Gas Price Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Current Gas Prices */}
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Real-time Gas Prices
            </h2>
            <div className="space-y-3">
              {chains.map((chain) => (
                <GasPriceCard
                  key={chain.id}
                  chain={chain}
                  gasData={gasData[chain.id]}
                  isSelected={selectedChain === chain.id}
                  onClick={() => setSelectedChain(chain.id)}
                />
              ))}
            </div>
          </div>

          {/* Prediction Chart */}
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Gas Price Predictions
              {!isPremiumUser && (
                <span className="text-xs bg-yellow-600 px-2 py-1 rounded">PRO</span>
              )}
            </h2>
            <div className="glass-effect rounded-lg p-4 h-64">
              {isPremiumUser && predictions[selectedChain] ? (
                <PredictionChart data={predictions[selectedChain]} />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <TrendingUp className="w-12 h-12 mb-3 opacity-50" />
                  <p className="text-center mb-3">
                    {!isPremiumUser
                      ? 'Upgrade to PRO for predictive analytics'
                      : 'Loading predictions...'}
                  </p>
                  {!isPremiumUser && (
                    <ActionableButton
                      variant="confirm"
                      onClick={() => setShowPremiumModal(true)}
                    >
                      Upgrade Now
                    </ActionableButton>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <ActionableButton
            variant="schedule"
            onClick={handlePredictClick}
            className="flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            Predict Trends
          </ActionableButton>

          <NotificationToggle
            isEnabled={notifications[selectedChain]}
            onChange={() => handleNotificationToggle(selectedChain)}
            disabled={!isPremiumUser}
          />

          <ActionableButton
            variant="confirm"
            onClick={() => setShowPremiumModal(true)}
            className="flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Set Alert
          </ActionableButton>

          <ActionableButton
            variant="schedule"
            onClick={() => setShowPremiumModal(true)}
            className="flex items-center justify-center gap-2"
          >
            <Bell className="w-4 h-4" />
            Schedule TX
          </ActionableButton>
        </div>

        {/* Fee Thresholds */}
        {isPremiumUser && (
          <div className="glass-effect rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Target Fee Thresholds</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {chains.map((chain) => (
                <div key={chain.id} className="flex items-center gap-3">
                  <span className={`text-lg ${chain.color}`}>{chain.icon}</span>
                  <div className="flex-1">
                    <label className="text-sm text-gray-300">{chain.name}</label>
                    <input
                      type="number"
                      value={targetFees[chain.id]}
                      onChange={(e) => setTargetFees(prev => ({
                        ...prev,
                        [chain.id]: parseInt(e.target.value) || 0
                      }))}
                      className="w-full mt-1 px-3 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded text-white placeholder-gray-400"
                      placeholder="gwei"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Premium Modal */}
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onUpgrade={handlePremiumUpgrade}
      />
    </div>
  );
}

export default App;