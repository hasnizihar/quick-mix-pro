import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';

const STEPS = [
  { num: 1, label: 'Strength' },
  { num: 2, label: 'Water' },
  { num: 3, label: 'Cement' },
  { num: 4, label: 'Density' },
  { num: 5, label: 'Aggregate' },
  { num: 6, label: 'Results' },
];

export default function StepNav() {
  const { currentStep, maxReached, setStep } = useMixDesign();

  return (
    <nav className="mb-6 sm:mb-8 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0" role="tablist">
      <div className="flex items-center justify-evenly sm:justify-center gap-0.5 sm:gap-1 min-w-max sm:min-w-0">
        {STEPS.map((step, i) => {
          const isActive = currentStep === step.num;
          const isCompleted = step.num < currentStep;
          const isAccessible = step.num <= maxReached;
          const isLast = i === STEPS.length - 1;

          return (
            <React.Fragment key={step.num}>
              <button
                onClick={() => isAccessible && setStep(step.num)}
                disabled={!isAccessible}
                className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-xs font-medium transition-all shrink-0 ${isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : isCompleted
                      ? 'text-emerald-400 hover:bg-white/5'
                      : isAccessible
                        ? 'text-slate-400 hover:bg-white/5 hover:text-slate-300'
                        : 'text-slate-600 cursor-not-allowed'
                  }`}
                role="tab"
                aria-selected={isActive}
              >
                <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold ${isActive ? 'bg-sky-500 text-white' : isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-500'
                  }`}>
                  {isCompleted && !isActive ? (
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.num
                  )}
                </span>
                <span className="hidden xs:inline sm:inline">{step.label}</span>
              </button>
              {!isLast && (
                <div className={`w-2 sm:w-4 h-px shrink-0 ${isCompleted ? 'bg-emerald-500/30' : 'bg-white/5'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
