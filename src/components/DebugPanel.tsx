'use client';

import { useAppState } from '@/contexts/AppContext';

export function DebugPanel() {
  const state = useAppState();

  return (
    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-auto max-h-[300px]">
      <h3 className="text-white mb-2 font-bold">Debug Messages</h3>
      <div className="space-y-1">
        {state.debugMessages?.map((msg, index) => (
          <div key={index} className="flex gap-2">
            <span className="opacity-50">[{msg.timestamp}]</span>
            <span className={`${msg.type === 'error' ? 'text-red-400' : msg.type === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>
              {msg.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}