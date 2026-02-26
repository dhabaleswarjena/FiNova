import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, PieChart, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";

const holdings = [
  { name: "Gold", symbol: "XAU", allocation: 35, value: 3500, change: 5.2, color: "bg-yellow-400" },
  { name: "Silver", symbol: "XAG", allocation: 15, value: 1500, change: -1.8, color: "bg-gray-300" },
  { name: "Bitcoin", symbol: "BTC", allocation: 30, value: 3000, change: 8.4, color: "bg-orange-400" },
  { name: "Cash", symbol: "FC", allocation: 20, value: 2000, change: 0, color: "bg-primary" },
];

const PortfolioAnalyzer = () => {
  const navigate = useNavigate();
  const totalValue = holdings.reduce((s, h) => s + h.value, 0);
  const totalChange = holdings.reduce((s, h) => s + (h.value * h.change / 100), 0);

  return (
    <div className="min-h-screen gradient-bg-animated">
      <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30">
        <button onClick={() => navigate("/landing")} className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold neon-text">Portfolio Analyzer</h1>
      </nav>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 neon-glow-box">
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Total Value</span>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">{totalValue.toLocaleString()} FC</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              {totalChange >= 0 ? <TrendingUp className="w-5 h-5 text-primary" /> : <TrendingDown className="w-5 h-5 text-destructive" />}
              <span className="text-sm text-muted-foreground">Total P/L</span>
            </div>
            <p className={`font-display text-2xl font-bold ${totalChange >= 0 ? "text-primary" : "text-destructive"}`}>
              {totalChange >= 0 ? "+" : ""}{totalChange.toFixed(0)} FC
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Risk Level</span>
            </div>
            <p className="font-display text-2xl font-bold text-yellow-400">Moderate</p>
          </motion.div>
        </div>

        {/* Allocation Bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-xl p-6 mb-8">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">Asset Allocation</h2>
          <div className="w-full h-6 rounded-full overflow-hidden flex">
            {holdings.map(h => (
              <motion.div
                key={h.symbol}
                initial={{ width: 0 }}
                animate={{ width: `${h.allocation}%` }}
                transition={{ duration: 0.8 }}
                className={`${h.color} h-full`}
                title={`${h.name}: ${h.allocation}%`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-3">
            {holdings.map(h => (
              <div key={h.symbol} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className={`w-3 h-3 rounded-full ${h.color}`} />
                {h.name} ({h.allocation}%)
              </div>
            ))}
          </div>
        </motion.div>

        {/* Holdings */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-foreground">Holdings</h2>
          {holdings.map((h, i) => (
            <motion.div
              key={h.symbol}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ boxShadow: "0 0 20px hsl(142 72% 48% / 0.1)" }}
              className="glass-card rounded-xl p-4 border border-border/50 flex items-center justify-between"
            >
              <div>
                <h3 className="text-foreground font-semibold text-sm">{h.name} <span className="text-muted-foreground">({h.symbol})</span></h3>
                <p className="text-xs text-muted-foreground">{h.allocation}% allocation</p>
              </div>
              <div className="text-right">
                <p className="text-foreground font-semibold">{h.value.toLocaleString()} FC</p>
                <p className={`text-xs font-medium ${h.change >= 0 ? "text-primary" : "text-destructive"}`}>
                  {h.change >= 0 ? "+" : ""}{h.change}%
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioAnalyzer;
