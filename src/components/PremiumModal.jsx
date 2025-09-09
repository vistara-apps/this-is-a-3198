import React from 'react';
import { X, Zap, TrendingUp, Bell, Calendar, Star } from 'lucide-react';
import ActionableButton from './ActionableButton';

const PremiumModal = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Predictive Analytics',
      description: 'AI-powered gas fee predictions for optimal timing'
    },
    {
      icon: <Bell className="w-5 h-5" />,
      title: 'Smart Alerts',
      description: 'Get notified when fees drop to your target price'
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: 'Transaction Scheduling',
      description: 'Schedule transactions for optimal gas prices'
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: 'Advanced Insights',
      description: 'Historical data and trend analysis'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="glass-effect rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Upgrade to PRO</h2>
              <p className="text-sm text-gray-300">Unlock advanced features</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="text-center mb-4">
            <span className="text-3xl font-bold text-white">$1.99</span>
            <span className="text-gray-300">/month</span>
          </div>
          <p className="text-sm text-gray-400 text-center">
            Save money on gas fees with smart predictions
          </p>
        </div>

        <div className="space-y-4 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="text-blue-400 mt-0.5">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-medium text-white">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <ActionableButton
            variant="confirm"
            onClick={onUpgrade}
            className="w-full"
          >
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              Upgrade Now - $1.99
            </div>
          </ActionableButton>
          <ActionableButton
            onClick={onClose}
            className="w-full"
          >
            Maybe Later
          </ActionableButton>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Secure payment powered by Web3 wallet
        </p>
      </div>
    </div>
  );
};

export default PremiumModal;