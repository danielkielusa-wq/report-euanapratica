import { ArrowRight, ArrowLeft } from 'lucide-react';
import { RadioOption } from './RadioOption';
import { motion } from 'motion/react';

interface StepProps {
  data: any;
  updateData: (key: string, value: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

export const Step4Financial = ({ data, updateData, onNext, onBack }: StepProps) => {
  const isValid = data.income && data.investment;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Investimento e Retorno</h2>
        <p className="text-gray-500 text-lg max-w-lg">
          Para alinhar expectativas e sugerir os programas adequados.
        </p>
      </motion.div>

      <div className="space-y-8 max-w-2xl">
        {/* Income */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Renda Mensal Atual
          </label>
          <div className="space-y-2">
            {[
              'Até R$ 5.000',
              'R$ 5.000 - R$ 10.000',
              'R$ 10.000 - R$ 20.000',
              'Acima de R$ 20.000',
              'Prefiro não informar',
            ].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.income === opt}
                onClick={() => updateData('income', opt)}
              />
            ))}
          </div>
        </motion.div>

        {/* Investment */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Capacidade de Investimento (Imediato)
          </label>
          <div className="space-y-2">
            {[
              'Até R$ 1.500',
              'R$ 1.500 - R$ 3.000',
              'R$ 3.000 - R$ 5.000',
              'Acima de R$ 5.000',
              'Estou apenas pesquisando',
            ].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.investment === opt}
                onClick={() => updateData('investment', opt)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="flex items-center gap-4 pt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="w-14 h-14 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors border border-gray-100"
        >
          <ArrowLeft className="h-6 w-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 85, 184, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          disabled={!isValid}
          className={`flex-1 py-4 rounded-xl text-white font-semibold tracking-wide transition-all ${
            isValid
              ? 'bg-[#0055B8] shadow-lg shadow-blue-900/20'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continuar
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
