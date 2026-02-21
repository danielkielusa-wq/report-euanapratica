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

export const Step2Professional = ({ data, updateData, onNext, onBack }: StepProps) => {
  const isValid =
    data.area &&
    data.role &&
    data.internationalWork !== undefined &&
    data.experience &&
    data.englishLevel;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Seu Perfil Profissional</h2>
        <p className="text-gray-500 text-lg max-w-lg">
          Entender sua bagagem nos ajuda a traçar a melhor rota.
        </p>
      </motion.div>

      <div className="space-y-8 max-w-2xl">
        {/* Area */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Área de atuação
          </label>
          <div className="flex flex-wrap gap-3">
            {['Tecnologia/TI', 'SAP/ERP', 'Gestão/Business', 'Engenharia', 'Outros'].map((opt) => (
              <motion.button
                key={opt}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateData('area', opt)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm ${
                  data.area === opt
                    ? 'bg-[#0055B8] text-white shadow-blue-900/20'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-200 hover:bg-blue-50'
                }`}
              >
                {opt}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Role */}
        <motion.div variants={itemVariants} className="space-y-3 group">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Cargo atual
          </label>
          <input
            type="text"
            value={data.role || ''}
            onChange={(e) => updateData('role', e.target.value)}
            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all font-medium text-gray-900 placeholder-gray-400"
            placeholder="Ex: Desenvolvedor Senior, Product Manager..."
          />
        </motion.div>

        {/* International Work */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Experiência internacional?
          </label>
          <div className="grid grid-cols-2 gap-4">
            {['Sim, já trabalho', 'Ainda não'].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.internationalWork === opt}
                onClick={() => updateData('internationalWork', opt)}
              />
            ))}
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Tempo de experiência
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['Iniciante (< 2 anos)', 'Júnior (2-5 anos)', 'Pleno/Sênior (5-10 anos)', 'Expert (+10 anos)'].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.experience === opt}
                onClick={() => updateData('experience', opt)}
              />
            ))}
          </div>
        </motion.div>

        {/* English Level */}
        <motion.div variants={itemVariants} className="space-y-3">
          <label className="text-sm font-semibold text-gray-900 uppercase tracking-wider opacity-80">
            Nível de inglês
          </label>
          <div className="space-y-2">
            {[
              'Básico (Leitura técnica)',
              'Intermediário (Comunicação básica)',
              'Avançado (Boa fluência)',
              'Fluente (Nativo/Bilingue)',
            ].map((opt) => (
              <RadioOption
                key={opt}
                label={opt}
                selected={data.englishLevel === opt}
                onClick={() => updateData('englishLevel', opt)}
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
