import { ArrowRight, User, Phone, Mail, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface StepProps {
  data: any;
  updateData: (key: string, value: any) => void;
  onNext: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Step1Personal = ({ data, updateData, onNext }: StepProps) => {
  const isValid = data.name && data.whatsapp && data.email && data.marketingConsent;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="space-y-3">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
          Vamos começar sua jornada
        </h1>
        <p className="text-gray-500 text-lg max-w-lg leading-relaxed">
          Conta pra gente quem é você. Esses dados são essenciais para personalizarmos sua análise.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-6 max-w-lg">
        <div className="space-y-2 group">
          <label className="text-sm font-semibold text-gray-700 group-focus-within:text-[#0055B8] transition-colors">
            Nome Completo
          </label>
          <div className="relative">
            <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-[#0055B8] transition-colors" />
            <input
              type="text"
              value={data.name || ''}
              onChange={(e) => updateData('name', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all text-gray-900 placeholder-gray-400 font-medium"
              placeholder="Como você gostaria de ser chamado?"
            />
          </div>
        </div>

        <div className="space-y-2 group">
          <label className="text-sm font-semibold text-gray-700 group-focus-within:text-[#0055B8] transition-colors">
            WhatsApp
          </label>
          <div className="flex gap-3">
            <div className="w-24 relative">
              <span className="absolute left-3 top-3.5 text-gray-400 text-sm font-medium">+</span>
              <input
                type="text"
                value={data.ddi || '55'}
                onChange={(e) => updateData('ddi', e.target.value)}
                className="w-full pl-6 pr-2 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-center focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all font-medium text-gray-900"
              />
            </div>
            <div className="flex-1 relative">
              <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-[#0055B8] transition-colors" />
              <input
                type="tel"
                value={data.whatsapp || ''}
                onChange={(e) => updateData('whatsapp', e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all text-gray-900 placeholder-gray-400 font-medium"
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2 group">
          <label className="text-sm font-semibold text-gray-700 group-focus-within:text-[#0055B8] transition-colors">
            E-mail Profissional
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-[#0055B8] transition-colors" />
            <input
              type="email"
              value={data.email || ''}
              onChange={(e) => updateData('email', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all text-gray-900 placeholder-gray-400 font-medium"
              placeholder="seu.melhor@email.com"
            />
          </div>
        </div>

        <div
          className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer hover:bg-blue-50/50 hover:border-blue-200 transition-all group"
          onClick={() => updateData('marketingConsent', !data.marketingConsent)}
        >
          <div className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
            data.marketingConsent
              ? 'bg-[#0055B8] border-[#0055B8]'
              : 'border-gray-300 bg-white group-hover:border-blue-300'
          }`}>
            {data.marketingConsent && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
          </div>
          <p className="text-sm text-gray-600 leading-relaxed select-none">
            Aceito receber comunicações de marketing, ofertas, eventos da <span className="font-semibold text-[#0055B8]">EUA Na Prática</span> e promoções por e-mail e WhatsApp.
          </p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="pt-4">
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 85, 184, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          disabled={!isValid}
          className={`w-full sm:w-auto px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-white font-semibold tracking-wide transition-all ${
            isValid
              ? 'bg-[#0055B8] shadow-lg shadow-blue-900/20'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continuar
          <ArrowRight className="h-5 w-5" />
        </motion.button>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-2 pt-4 border-t border-gray-100 max-w-lg">
        <p className="text-xs text-gray-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Ambiente seguro. Seus dados estão protegidos.
        </p>
      </motion.div>
    </motion.div>
  );
};
