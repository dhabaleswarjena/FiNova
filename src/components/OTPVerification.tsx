import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface OTPVerificationProps {
  email: string;
  onVerified: () => void;
}

const OTPVerification = ({ email, onVerified }: OTPVerificationProps) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError("");
    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the complete code");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    onVerified();
  };

  return (
    <div className="text-center space-y-6">
      <h2 className="font-display text-xl font-semibold text-foreground">Verify Your Email</h2>
      <p className="text-muted-foreground text-sm">
        We sent a 6-digit code to <span className="text-primary">{email}</span>
      </p>

      <div className="flex justify-center gap-3">
        {otp.map((digit, i) => (
          <motion.input
            key={i}
            ref={(el) => { inputs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`w-12 h-14 text-center text-xl font-semibold bg-secondary/50 border rounded-lg text-foreground outline-none transition-all duration-300 focus:border-primary focus:shadow-[0_0_15px_hsl(142_72%_48%/0.3)] ${
              error ? "border-destructive" : "border-border"
            }`}
          />
        ))}
      </div>

      {error && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-xs">
          {error}
        </motion.p>
      )}

      <motion.button
        onClick={handleVerify}
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] disabled:opacity-70 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Verifying...
          </>
        ) : (
          "Verify Code"
        )}
      </motion.button>

      <p className="text-muted-foreground text-xs">
        Didn't receive the code?{" "}
        <button className="text-primary hover:underline">Resend</button>
      </p>
    </div>
  );
};

export default OTPVerification;
