import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const SuccessScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/landing");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="text-center space-y-6 py-4">
      {/* Animated Checkmark */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mx-auto w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center neon-glow-box"
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path
            d="M10 20L17 27L30 13"
            stroke="hsl(142, 72%, 48%)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="checkmark-animate"
          />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="font-display text-xl font-bold text-foreground mb-2">
          Account Created Successfully!
        </h2>
        <p className="text-muted-foreground text-sm">
          Welcome to <span className="neon-text font-semibold">FiNova Intelligence</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex items-center justify-center gap-2 text-muted-foreground text-xs"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full"
        />
        Redirecting to Dashboard...
      </motion.div>
    </div>
  );
};

export default SuccessScreen;
