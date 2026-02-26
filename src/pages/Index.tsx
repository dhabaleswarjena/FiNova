import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SignUpForm from "@/components/SignUpForm";
import OTPVerification from "@/components/OTPVerification";
import SuccessScreen from "@/components/SuccessScreen";

const Index = () => {
  const [step, setStep] = useState<"signup" | "otp" | "success">("signup");
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen gradient-bg-animated flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.h1
        className="font-display text-3xl md:text-4xl font-bold neon-text pulse-glow mb-2 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        FiNova Intelligence
      </motion.h1>
      <motion.p
        className="text-muted-foreground text-sm mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        AI-Powered Finance Learning & Investment Intelligence
      </motion.p>

      {/* Card */}
      <AnimatePresence mode="wait">
        {step === "signup" && (
          <motion.div
            key="signup"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md glass-card rounded-xl p-8 neon-glow-box"
          >
            <SignUpForm
              onSubmit={(data) => {
                setEmail(data.email);
                setStep("otp");
              }}
            />
          </motion.div>
        )}

        {step === "otp" && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md glass-card rounded-xl p-8 neon-glow-box"
          >
            <OTPVerification email={email} onVerified={() => setStep("success")} />
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md glass-card rounded-xl p-8 neon-glow-box"
          >
            <SuccessScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.p
        className="text-muted-foreground text-xs mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        AI-Powered Finance Learning & Investment Intelligence Platform
      </motion.p>
    </div>
  );
};

export default Index;
