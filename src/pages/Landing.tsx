import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { BookOpen, TrendingUp, Newspaper, PieChart, Bot, ArrowRight } from "lucide-react";
import stock3d from "@/assets/stock-3d.png";

const features = [
  {
    icon: BookOpen,
    title: "Learning & Assignment",
    desc: "Learn stock market fundamentals and apply knowledge through assignments and quizzes.",
    path: "/learning",
  },
  {
    icon: TrendingUp,
    title: "Stock Prediction",
    desc: "Practice stock predictions in a risk-free AI-powered simulation environment.",
    path: "/playground",
  },
  {
    icon: Newspaper,
    title: "News Intelligence",
    desc: "Analyze financial news using AI-driven sentiment analysis and market impact insights.",
    path: "/news",
  },
  {
    icon: PieChart,
    title: "Portfolio Analyzer",
    desc: "Track investments, analyze performance, and understand risk exposure with visual analytics.",
    path: "/portfolio",
  },
  {
    icon: Bot,
    title: "AI Chatbot",
    desc: "Get personalized AI-driven financial guidance and strategy recommendations.",
    path: "/chatbot",
  },
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg-animated">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-border/30">
        <h1 className="font-display text-lg font-bold neon-text pulse-glow">FiNova Intelligence</h1>
        <button
          onClick={() => navigate("/")}
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Sign Out
        </button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-16 gap-12">
        <motion.div
          className="flex-1 max-w-xl"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
            FiNova <br />
            <span className="neon-text">Intelligence</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            An AI-powered platform for finance learning, stock prediction, and intelligent investment decisions.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/learning")}
            className="mt-8 bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg flex items-center gap-2 hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] transition-all"
          >
            Start Learning <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        <motion.div
          className="flex-1 max-w-2xl"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img
            src={stock3d}
            alt="3D Stock Market Visualization"
            className="w-full rounded-xl neon-glow-box"
          />
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 lg:px-20 py-16">
        <motion.h3
          className="font-display text-2xl font-bold text-foreground text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Platform <span className="neon-text">Features</span>
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px hsl(142 72% 48% / 0.2)" }}
              onClick={() => navigate(f.path)}
              className="glass-card rounded-xl p-6 border border-border/50 cursor-pointer transition-all group relative"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:neon-glow-box transition-all">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-display text-base font-semibold text-foreground mb-2">{f.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-border/30 text-muted-foreground text-xs">
        AI-Powered Finance Learning & Investment Intelligence Platform
      </footer>
    </div>
  );
};

export default Landing;
