import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface RadioOptionProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export const RadioOption: React.FC<RadioOptionProps> = ({ label, selected, onClick }) => (
  <motion.div
    onClick={onClick}
    whileHover={{ scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-4 group ${
      selected
        ? 'border-[#0055B8] bg-blue-50/50 shadow-sm'
        : 'border-gray-100 bg-white hover:border-blue-200 hover:bg-gray-50 hover:shadow-sm'
    }`}
  >
    <div
      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-200 ${
        selected ? 'border-[#0055B8] bg-[#0055B8]' : 'border-gray-300 group-hover:border-blue-300'
      }`}
    >
      {selected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
    </div>
    <span className={`text-sm font-medium transition-colors duration-200 ${selected ? 'text-[#0055B8]' : 'text-gray-700'}`}>
      {label}
    </span>
  </motion.div>
);
