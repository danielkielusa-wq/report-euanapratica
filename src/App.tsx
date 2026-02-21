import { useState } from 'react';
import { Step1Personal } from './components/Step1Personal';
import { Step2Professional } from './components/Step2Professional';
import { Step3Objectives } from './components/Step3Objectives';
import { Step4Financial } from './components/Step4Financial';
import { Step5Closing } from './components/Step5Closing';
import { Step6Confirmation } from './components/Step6Confirmation';
import { ProgressBar } from './components/ProgressBar';
import { motion, AnimatePresence } from 'motion/react';

const WEBHOOK_URL = 'https://n8n.sapunplugged.com/webhook/lead_form2';

export default function App() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    name: '',
    countryCode: 'BR',
    ddi: '55',
    whatsapp: '',
    email: '',
    marketingConsent: false,
    // Step 2
    area: '',
    role: '',
    internationalWork: '',
    experience: '',
    englishLevel: '',
    // Step 3
    goal: '',
    visaStatus: '',
    timeline: '',
    // Step 4
    income: '',
    investment: '',
    // Step 5
    obstacle: '',
    concern: '',
  });

  const updateData = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 6));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const submitToWebhook = async () => {
    setIsSubmitting(true);
    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          whatsapp: `+${formData.ddi}${formData.whatsapp.replace(/\D/g, '')}`,
          source: 'report.euanapratica.com',
          submittedAt: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error('Webhook submission error:', error);
    } finally {
      setIsSubmitting(false);
      nextStep();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1Personal data={formData} updateData={updateData} onNext={nextStep} />;
      case 2:
        return <Step2Professional data={formData} updateData={updateData} onNext={nextStep} onBack={prevStep} />;
      case 3:
        return <Step3Objectives data={formData} updateData={updateData} onNext={nextStep} onBack={prevStep} />;
      case 4:
        return <Step4Financial data={formData} updateData={updateData} onNext={nextStep} onBack={prevStep} />;
      case 5:
        return <Step5Closing data={formData} updateData={updateData} onSubmit={submitToWebhook} onBack={prevStep} isSubmitting={isSubmitting} />;
      case 6:
        return <Step6Confirmation />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center font-sans">
      <div className="w-full max-w-2xl mx-auto px-4 py-6 sm:py-10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 bg-gradient-to-br from-[#0055B8] to-[#00337A] rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
              <div className="w-3.5 h-3.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
            </div>
            <div className="text-left">
              <span className="text-base font-bold text-gray-900 tracking-tight block leading-none">Global</span>
              <span className="text-[10px] font-light tracking-[0.2em] uppercase text-gray-500">Career</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={step} />

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-gray-400 font-medium tracking-wider">
          &copy; 2025 EUA NA PRATICA. TODOS OS DIREITOS RESERVADOS.
        </div>
      </div>
    </div>
  );
}
