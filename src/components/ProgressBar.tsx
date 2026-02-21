import { User, Briefcase, Target, DollarSign, CheckCircle, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface ProgressBarProps {
  currentStep: number;
}

const steps = [
  { id: 1, title: 'Dados', icon: User },
  { id: 2, title: 'Perfil', icon: Briefcase },
  { id: 3, title: 'Objetivos', icon: Target },
  { id: 4, title: 'Financeiro', icon: DollarSign },
  { id: 5, title: 'Fechamento', icon: FileText },
  { id: 6, title: 'Confirmação', icon: CheckCircle },
];

export const ProgressBar = ({ currentStep }: ProgressBarProps) => {
  return (
    <div className="w-full">
      {/* Mobile: simple bar */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-500">Passo {currentStep} de 6</span>
          <span className="text-xs font-bold text-[#0055B8] uppercase tracking-wide">
            {steps[currentStep - 1].title}
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#0055B8] to-[#0070E0] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / 6) * 100}%` }}
            transition={{ duration: 0.5, ease: 'circOut' }}
          />
        </div>
      </div>

      {/* Desktop: step dots */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gray-200 mx-6 z-0"></div>
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#0055B8] to-[#0070E0] mx-6 z-0"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep - 1) / 5) * 100}%` }}
          transition={{ duration: 0.5, ease: 'circOut' }}
        />

        {steps.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          const Icon = step.icon;

          return (
            <div key={step.id} className="flex flex-col items-center gap-1.5 z-10 relative">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: isActive ? '#0055B8' : isCompleted ? '#4ADE80' : '#E5E7EB',
                  scale: isActive ? 1.15 : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                  isActive || isCompleted ? 'text-white' : 'text-gray-400'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <Icon className="w-4.5 h-4.5" />
                )}
              </motion.div>
              <span
                className={`text-[10px] font-semibold tracking-wide uppercase transition-colors ${
                  isActive ? 'text-[#0055B8]' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
