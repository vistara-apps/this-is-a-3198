import React from 'react';
import { Bell, BellOff } from 'lucide-react';

const NotificationToggle = ({ isEnabled, onChange, disabled = false }) => {
  return (
    <button
      onClick={onChange}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 ${
        disabled
          ? 'glass-effect opacity-50 cursor-not-allowed'
          : isEnabled
          ? 'bg-green-600 hover:bg-green-700'
          : 'glass-effect hover:bg-white hover:bg-opacity-10'
      }`}
    >
      {isEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
      <span className="text-sm font-medium">
        {isEnabled ? 'Notifications On' : 'Enable Alerts'}
      </span>
      {disabled && (
        <span className="text-xs bg-yellow-600 px-1 rounded">PRO</span>
      )}
    </button>
  );
};

export default NotificationToggle;