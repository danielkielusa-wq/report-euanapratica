import { useState } from 'react';
import { Step1Personal } from './components/Step1Personal';
import { Step2Professional } from './components/Step2Professional';
import { Step3Objectives } from './components/Step3Objectives';
import { Step4Financial } from './components/Step4Financial';
import { Step5Closing } from './components/Step5Closing';
import { Step6Confirmation } from './components/Step6Confirmation';
import { Sidebar } from './components/Sidebar';
import { motion, AnimatePresence } from 'motion/react';

const WEBHOOK_URL = 'https://n8n.sapunplugged.com/webhook/lead_form';

export default function App() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    name: '',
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
          whatsapp: `+${formData.ddi}${formData.whatsapp}`,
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
        return (
          <Step2Professional
            data={formData}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <Step3Objectives
            data={formData}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <Step4Financial
            data={formData}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <Step5Closing
            data={formData}
            updateData={updateData}
            onSubmit={submitToWebhook}
            onBack={prevStep}
            isSubmitting={isSubmitting}
          />
        );
      case 6:
        return <Step6Confirmation />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row font-sans">
      <Sidebar currentStep={step} />

      <main className="flex-1 relative">
        {/* Decorative Circles Top Right */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-50 overflow-hidden w-full h-full lg:w-auto lg:h-auto z-0">
           <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full border border-gray-100"></div>
           <div className="absolute top-[50px] right-[-50px] w-[200px] h-[200px] rounded-full border border-gray-100"></div>
           <div className="absolute top-[200px] right-[-20px] w-[100px] h-[100px] rounded-full border border-gray-100"></div>
        </div>

        <div className="max-w-3xl mx-auto p-6 lg:p-16 pt-8 lg:pt-24 relative z-10">
          <div className="mb-8 lg:block hidden">
            <span className="text-gray-400 text-sm font-medium tracking-wide uppercase">Step {step}/6</span>
          </div>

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
      </main>
    </div>
  );
}
