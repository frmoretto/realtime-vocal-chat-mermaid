'use client';

import { useAppState } from '@/contexts/AppContext';

export function StepsProgress() {
  const { steps } = useAppState();

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-lg font-semibold text-purple-900 mb-4">
        Required Steps Before Price
      </h2>
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div 
            key={index}
            className="flex items-center space-x-3"
          >
            <div className={`
              w-6 h-6 rounded-full flex items-center justify-center text-sm
              ${step.completed 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-200 text-gray-600'
              }
            `}>
              {step.completed ? '✓' : (index + 1)}
            </div>
            <span className={`
              ${step.completed ? 'text-green-600' : 'text-gray-600'}
              font-medium
            `}>
              {step.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}