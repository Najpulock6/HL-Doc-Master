import React from 'react';
import { ProcessStatus } from '../types';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

interface StatusStepperProps {
  status: ProcessStatus;
}

const steps = [
  { id: ProcessStatus.UPLOADING, label: 'Uploading' },
  { id: ProcessStatus.ANALYZING, label: 'Analyzing Layout' },
  { id: ProcessStatus.CONVERTING, label: 'Converting' },
  { id: ProcessStatus.COMPLETED, label: 'Ready' },
];

const StatusStepper: React.FC<StatusStepperProps> = ({ status }) => {
  // Determine current step index
  const getCurrentStepIndex = () => {
    if (status === ProcessStatus.IDLE) return -1;
    if (status === ProcessStatus.ERROR) return 0;
    return steps.findIndex(s => s.id === status);
  };

  const currentIndex = getCurrentStepIndex();

  if (status === ProcessStatus.IDLE) return null;

  return (
    <div className="w-full max-w-2xl mx-auto my-8 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700">
      <div className="flex justify-between relative">
        {/* Connector Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0" />
        
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex || status === ProcessStatus.COMPLETED;
          const isCurrent = step.id === status;
          const isPending = index > currentIndex && status !== ProcessStatus.COMPLETED;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div
                className={clsx(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  isCompleted ? "bg-brand-500 border-brand-500 text-white" :
                  isCurrent ? "bg-white dark:bg-slate-800 border-brand-500 text-brand-500" :
                  "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400"
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 size={20} />
                ) : isCurrent ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <Circle size={20} />
                )}
              </div>
              <span className={clsx(
                "absolute -bottom-8 text-xs font-semibold whitespace-nowrap transition-colors duration-300",
                isCurrent || isCompleted ? "text-brand-600 dark:text-brand-400" : "text-slate-400 dark:text-slate-500"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Dynamic Status Text */}
      <div className="text-center mt-10">
         <p className="text-sm font-medium text-slate-500 dark:text-slate-400 animate-pulse">
            {status === ProcessStatus.UPLOADING && "Securely uploading your document..."}
            {status === ProcessStatus.ANALYZING && "Gemini AI is analyzing structure and text..."}
            {status === ProcessStatus.CONVERTING && "Formatting your document for export..."}
            {status === ProcessStatus.COMPLETED && "Conversion complete!"}
            {status === ProcessStatus.ERROR && "An error occurred during processing."}
         </p>
      </div>
    </div>
  );
};

export default StatusStepper;