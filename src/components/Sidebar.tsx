import { User, Briefcase, Target, DollarSign, CheckCircle, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentStep: number;
}

const steps = [
  { id: 1, title: 'Seus dados', subtitle: 'Informações pessoais', icon: User },
  { id: 2, title: 'Perfil Profissional', subtitle: 'Experiência e área', icon: Briefcase },
  { id: 3, title: 'Objetivos', subtitle: 'O que você busca', icon: Target },
  { id: 4, title: 'Financeiro', subtitle: 'Investimento e renda', icon: DollarSign },
  { id: 5, title: 'Fechamento', subtitle: 'Últimos detalhes', icon: FileText },
  { id: 6, title: 'Confirmação', subtitle: 'Próximos passos', icon: CheckCircle },
];

export const Sidebar = ({ currentStep }: SidebarProps) => {
  return (
    <div className="w-full lg:w-[400px] bg-gradient-to-br from-[#0055B8] to-[#00337A] text-white flex flex-col justify-between relative overflow-hidden shrink-0 transition-all duration-300 lg:min-h-screen shadow-2xl z-20">
      {/* Background Patterns */}
      <div className="absolute bottom-0 left-0 w-full h-64 opacity-10 pointer-events-none">
        <div className="absolute bottom-[-50px] left-[-50px] w-48 h-48 rounded-full border-[40px] border-white blur-sm"></div>
        <div className="absolute bottom-[-20px] left-[80px] w-48 h-48 rounded-full border-[40px] border-white blur-sm"></div>
      </div>

      <div className="p-6 lg:p-12 z-10">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 lg:mb-16">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-inner">
            <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight block leading-none">Global</span>
            <span className="text-sm font-light tracking-widest uppercase opacity-80">Career</span>
          </div>
        </div>

        {/* Mobile Progress (Visible only on mobile) */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between mb-3 text-white">
            <span className="text-sm font-medium opacity-90">Passo {currentStep} de 6</span>
            <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white">{steps[currentStep - 1].title}</span>
          </div>
          <div className="h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / 6) * 100}%` }}
              transition={{ duration: 0.5, ease: "circOut" }}
            />
          </div>
        </div>

        {/* Desktop Steps (Hidden on mobile) */}
        <div className="hidden lg:block space-y-0 relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] top-4 bottom-10 w-[2px] bg-white/10 -z-0 rounded-full"></div>

          {steps.map((step) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            const Icon = step.icon;

            return (
              <div key={step.id} className="relative flex items-start gap-5 pb-10 last:pb-0 z-10 group">
                {/* Icon Circle */}
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isActive ? '#FFFFFF' : isCompleted ? '#4ADE80' : 'rgba(255,255,255,0.1)',
                    borderColor: isActive ? '#FFFFFF' : isCompleted ? '#4ADE80' : 'rgba(255,255,255,0.2)',
                    scale: isActive ? 1.1 : 1,
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg transition-all duration-300 shrink-0 z-10 ${
                    isActive ? 'text-[#0055B8]' : 'text-white'
                  }`}
                >
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </motion.div>

                {/* Text */}
                <motion.div
                  animate={{ opacity: isActive || isCompleted ? 1 : 0.5, x: isActive ? 5 : 0 }}
                  className="pt-1"
                >
                  <h3 className="font-bold text-base leading-none mb-1.5">{step.title}</h3>
                  <p className="text-xs text-white/70 font-medium tracking-wide">{step.subtitle}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="hidden lg:block p-8 lg:p-12 text-xs text-white/30 z-10 font-medium tracking-wider">
        &copy; 2025 EUA NA PRÁTICA. TODOS OS DIREITOS RESERVADOS.
      </div>
    </div>
  );
};
