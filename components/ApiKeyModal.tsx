import React, { useState } from 'react';
import { Key, ArrowRight } from 'lucide-react';
import { Button } from './Button';

interface ApiKeyModalProps {
  onSubmit: (key: string) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSubmit }) => {
  const [inputKey, setInputKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim()) {
      onSubmit(inputKey.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 animate-fade-in-up">
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-indigo-500/20 rounded-full">
            <Key className="w-8 h-8 text-indigo-400" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center text-white mb-2">Enter OpenRouter API Key</h2>
        <p className="text-slate-400 text-center text-sm mb-6">
          This app uses DeepSeek via OpenRouter. 
          The key is stored locally in your browser.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="sk-or-..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              autoFocus
            />
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={!inputKey.trim()}
          >
            Start Revision <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-xs text-center text-slate-600 mt-4">
            Don't have a key? <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Get one from OpenRouter</a>.
          </p>
        </form>
      </div>
    </div>
  );
};