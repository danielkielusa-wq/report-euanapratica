import { ArrowLeft, Loader2 } from 'lucide-react';
import { RadioOption } from './RadioOption';
import { motion } from 'motion/react';

interface StepProps {
  data: any;
  updateData: (key: string, value: any) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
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

export const Step5Closing = ({ data, updateData, onSubmit, onBack, isSubmitting }: StepProps) => {
  const isValid = data.obstacle && !isSubmitting;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Quase lá!</h2>
        <p className="text-gray-500 text-lg max-w-lg">
          Última pergunta antes de gerarmos sua análise personalizada.
        </p>
      </motion.div>

      <div className="space-y-8 max-w-2xl">
        {/* Obstacle */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Qual seu maior desafio hoje?
          </label>
          <div className="space-y-2">
            {[
              'Nenhum – Estou pronto para agir',
              'Financeiro (Investimento)',
              'Tempo / Rotina corrida',
              'Inglês / Idioma',
              'Insegurança / Medo do desconhecido',
              'Falta de apoio familiar',
              'Outro motivo',
            ].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.obstacle === opt}
                onClick={() => updateData('obstacle', opt)}
              />
            ))}
          </div>
        </motion.div>

        {/* Optional Question */}
        <motion.div variants={itemVariants} className="space-y-3 group">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80 group-focus-within:text-[#0055B8] transition-colors">
            Algo mais que devamos saber? (Opcional)
          </label>
          <textarea
            value={data.concern || ''}
            onChange={(e) => updateData('concern', e.target.value)}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all resize-none h-32 font-medium text-gray-900 placeholder-gray-400"
            placeholder="Compartilhe suas dúvidas ou contexto específico..."
          />
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="flex items-center gap-4 pt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          disabled={isSubmitting}
          className="w-14 h-14 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors border border-gray-100"
        >
          <ArrowLeft className="h-6 w-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 85, 184, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          onClick={onSubmit}
          disabled={!isValid}
          className={`flex-1 py-4 rounded-xl text-white font-semibold tracking-wide transition-all flex items-center justify-center gap-3 ${
            isValid
              ? 'bg-[#0055B8] shadow-lg shadow-blue-900/20'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Enviando...
            </>
          ) : (
            'Finalizar Análise'
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
