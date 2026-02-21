import { useState, useRef, useEffect } from 'react';
import { ArrowRight, User, Phone, Mail, Check, ChevronDown, Search } from 'lucide-react';
import { motion } from 'motion/react';

interface StepProps {
  data: any;
  updateData: (key: string, value: any) => void;
  onNext: () => void;
}

const countries = [
  { code: 'BR', name: 'Brasil', ddi: '55', flag: '🇧🇷', format: '(00) 00000-0000' },
  { code: 'US', name: 'Estados Unidos', ddi: '1', flag: '🇺🇸', format: '(000) 000-0000' },
  { code: 'PT', name: 'Portugal', ddi: '351', flag: '🇵🇹', format: '000 000 000' },
  { code: 'GB', name: 'Reino Unido', ddi: '44', flag: '🇬🇧', format: '0000 000 000' },
  { code: 'CA', name: 'Canadá', ddi: '1', flag: '🇨🇦', format: '(000) 000-0000' },
  { code: 'DE', name: 'Alemanha', ddi: '49', flag: '🇩🇪', format: '000 00000000' },
  { code: 'FR', name: 'França', ddi: '33', flag: '🇫🇷', format: '0 00 00 00 00' },
  { code: 'ES', name: 'Espanha', ddi: '34', flag: '🇪🇸', format: '000 000 000' },
  { code: 'IT', name: 'Itália', ddi: '39', flag: '🇮🇹', format: '000 000 0000' },
  { code: 'AR', name: 'Argentina', ddi: '54', flag: '🇦🇷', format: '00 0000-0000' },
  { code: 'MX', name: 'México', ddi: '52', flag: '🇲🇽', format: '00 0000 0000' },
  { code: 'CL', name: 'Chile', ddi: '56', flag: '🇨🇱', format: '0 0000 0000' },
  { code: 'CO', name: 'Colômbia', ddi: '57', flag: '🇨🇴', format: '000 000 0000' },
  { code: 'PE', name: 'Peru', ddi: '51', flag: '🇵🇪', format: '000 000 000' },
  { code: 'JP', name: 'Japão', ddi: '81', flag: '🇯🇵', format: '00-0000-0000' },
  { code: 'AU', name: 'Austrália', ddi: '61', flag: '🇦🇺', format: '0000 000 000' },
  { code: 'IE', name: 'Irlanda', ddi: '353', flag: '🇮🇪', format: '00 000 0000' },
  { code: 'NL', name: 'Países Baixos', ddi: '31', flag: '🇳🇱', format: '0 00000000' },
  { code: 'CH', name: 'Suíça', ddi: '41', flag: '🇨🇭', format: '00 000 00 00' },
  { code: 'AE', name: 'Emirados Árabes', ddi: '971', flag: '🇦🇪', format: '00 000 0000' },
];

function formatPhone(value: string, countryCode: string): string {
  const digits = value.replace(/\D/g, '');
  if (countryCode === 'BR') {
    if (digits.length <= 2) return digits.length > 0 ? `(${digits}` : '';
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  }
  if (countryCode === 'US' || countryCode === 'CA') {
    if (digits.length <= 3) return digits.length > 0 ? `(${digits}` : '';
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }
  if (countryCode === 'PT') {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)}`;
  }
  // Generic: group in 3-4 digit blocks
  const parts = [];
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  return parts.join(' ');
}

function maxPhoneDigits(countryCode: string): number {
  if (countryCode === 'BR') return 11;
  if (countryCode === 'US' || countryCode === 'CA') return 10;
  if (countryCode === 'PT' || countryCode === 'ES') return 9;
  return 12;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Step1Personal = ({ data, updateData, onNext }: StepProps) => {
  const isValid = data.name && data.whatsapp && data.email && data.marketingConsent;
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCountry = countries.find((c) => c.code === data.countryCode) || countries[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filteredCountries = search
    ? countries.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.ddi.includes(search) ||
          c.code.toLowerCase().includes(search.toLowerCase())
      )
    : countries;

  const handleCountrySelect = (country: typeof countries[0]) => {
    updateData('countryCode', country.code);
    updateData('ddi', country.ddi);
    updateData('whatsapp', '');
    setDropdownOpen(false);
    setSearch('');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    const max = maxPhoneDigits(data.countryCode);
    const trimmed = raw.slice(0, max);
    updateData('whatsapp', formatPhone(trimmed, data.countryCode));
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants} className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Vamos começar sua jornada
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Conta pra gente quem é você. Esses dados são essenciais para personalizarmos sua análise.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-5">
        {/* Name */}
        <div className="space-y-1.5 group">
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

        {/* WhatsApp with Country Selector */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">WhatsApp</label>
          <div className="flex gap-2">
            {/* Country Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-3.5 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-all min-w-[120px] text-left"
              >
                <span className="text-lg leading-none">{selectedCountry.flag}</span>
                <span className="text-sm font-semibold text-gray-900">+{selectedCountry.ddi}</span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ml-auto ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="p-2 border-b border-gray-100">
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar país..."
                        className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#0055B8] focus:ring-1 focus:ring-[#0055B8]/20"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="max-h-52 overflow-y-auto">
                    {filteredCountries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => handleCountrySelect(country)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-blue-50 transition-colors ${
                          data.countryCode === country.code ? 'bg-blue-50' : ''
                        }`}
                      >
                        <span className="text-lg leading-none">{country.flag}</span>
                        <span className="text-sm font-medium text-gray-900 flex-1">{country.name}</span>
                        <span className="text-sm text-gray-500 font-mono">+{country.ddi}</span>
                      </button>
                    ))}
                    {filteredCountries.length === 0 && (
                      <div className="px-3 py-4 text-sm text-gray-400 text-center">Nenhum país encontrado</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Phone Input */}
            <div className="flex-1 relative group">
              <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-[#0055B8] transition-colors" />
              <input
                type="tel"
                value={data.whatsapp || ''}
                onChange={handlePhoneChange}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0055B8]/20 focus:border-[#0055B8] outline-none transition-all text-gray-900 placeholder-gray-400 font-medium"
                placeholder={selectedCountry.format}
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5 group">
          <label className="text-sm font-semibold text-gray-700 group-focus-within:text-[#0055B8] transition-colors">
            Email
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

        {/* Marketing Consent */}
        <div
          className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer hover:bg-blue-50/50 hover:border-blue-200 transition-all group"
          onClick={() => updateData('marketingConsent', !data.marketingConsent)}
        >
          <div
            className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
              data.marketingConsent
                ? 'bg-[#0055B8] border-[#0055B8]'
                : 'border-gray-300 bg-white group-hover:border-blue-300'
            }`}
          >
            {data.marketingConsent && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
          </div>
          <p className="text-sm text-gray-600 leading-relaxed select-none">
            Aceito receber comunicações de marketing, ofertas, eventos da{' '}
            <span className="font-semibold text-[#0055B8]">EUA Na Prática</span> e promoções por e-mail e WhatsApp.
          </p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="pt-2">
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: '0 10px 25px -5px rgba(0, 85, 184, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          disabled={!isValid}
          className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 text-white font-semibold tracking-wide transition-all ${
            isValid ? 'bg-[#0055B8] shadow-lg shadow-blue-900/20' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continuar
          <ArrowRight className="h-5 w-5" />
        </motion.button>
      </motion.div>

      <motion.div variants={itemVariants} className="pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Ambiente seguro. Seus dados estão protegidos.
        </p>
      </motion.div>
    </motion.div>
  );
};
