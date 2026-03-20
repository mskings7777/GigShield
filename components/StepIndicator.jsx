import React from 'react';

export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="flex gap-2 justify-center mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        
        return (
          <div
            key={stepNum}
            className={`h-2 rounded-full transition-all duration-500 ${isActive ? 'w-8 bg-primary shadow-glow-blue' : isCompleted ? 'w-4 bg-primary/50' : 'w-4 bg-white/10'}`}
          />
        );
      })}
    </div>
  );
}
