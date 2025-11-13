'use client';
import { useState } from 'react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    darkMode: true,
    autoRefresh: true,
    alertThreshold: 'Medium',
    emailNotifications: false,
  });

  function handleChange(key: string, value: any) {
    setSettings(prev => ({ ...prev, [key]: value }));
  }

  return (
    <main className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <h1 className="text-2xl font-bold text-green-400 mb-6">System Settings</h1>

      <div className="bg-gray-800 p-4 rounded-lg space-y-4">
        <div className="flex justify-between items-center">
          <span>Dark Mode</span>
          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={e => handleChange('darkMode', e.target.checked)}
          />
        </div>

        <div className="flex justify-between items-center">
          <span>Auto Refresh Alerts</span>
          <input
            type="checkbox"
            checked={settings.autoRefresh}
            onChange={e => handleChange('autoRefresh', e.target.checked)}
          />
        </div>

        <div className="flex justify-between items-center">
          <span>Email Notifications</span>
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={e => handleChange('emailNotifications', e.target.checked)}
          />
        </div>

        <div className="flex justify-between items-center">
          <span>Alert Threshold</span>
          <select
            value={settings.alertThreshold}
            onChange={e => handleChange('alertThreshold', e.target.value)}
            className="bg-gray-700 rounded p-1"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>

        <div className="pt-4 text-sm text-gray-400 border-t border-gray-700">
          Settings are saved locally and applied instantly.  
          Integration with backend configuration APIs can be added later.
        </div>
      </div>
    </main>
  );
}
