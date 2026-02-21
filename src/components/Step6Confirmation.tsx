import { Mail, MessageCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Step6Confirmation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "circOut" }}
      className="space-y-8 max-w-2xl"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-green-600 mb-2">
          <CheckCircle className="w-8 h-8" strokeWidth={2.5} />
          <span className="font-bold text-lg uppercase tracking-wide">Sucesso</span>
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
          Aplicação recebida!
        </h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          Nossa inteligência já está cruzando seus dados. Enquanto isso, assista a este vídeo importante do nosso fundador.
        </p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative w-full aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-gray-50"
      >
        <iframe
          className="absolute inset-0 w-full h-full"
          src="https://www.youtube.com/embed/hsX8gWHrLRE?autoplay=0"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-blue-50/80 border border-blue-100 rounded-2xl p-8 backdrop-blur-sm"
      >
        <p className="text-[#0055B8] font-bold text-lg mb-6">
          Fique atento aos seus canais de comunicação:
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-blue-100 shadow-sm flex-1">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#0055B8]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider">Resultado via</span>
              <span className="font-semibold text-gray-900">E-mail</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-green-100 shadow-sm flex-1">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider">Contato via</span>
              <span className="font-semibold text-gray-900">WhatsApp</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
