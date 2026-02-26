import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bell, TrendingUp, TrendingDown, AlertTriangle, Globe, Flag, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type NewsItem = {
  id: number;
  headline: string;
  source: string;
  date: string;
  region: "national" | "international";
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
  explanation: string;
  country: string;
  flag: string;
};

const newsData: NewsItem[] = [
  { id: 1, headline: "RBI Keeps Repo Rate Unchanged at 6.5%, Markets Rally", source: "Economic Times", date: "2026-02-26", region: "national", sentiment: "positive", confidence: 91, explanation: "Stable rates encourage borrowing and investment, boosting equity markets.", country: "India", flag: "🇮🇳" },
  { id: 2, headline: "SENSEX Hits All-Time High Crossing 82,000 Mark", source: "Mint", date: "2026-02-26", region: "national", sentiment: "positive", confidence: 94, explanation: "Strong institutional buying and positive earnings season drive index higher.", country: "India", flag: "🇮🇳" },
  { id: 3, headline: "IT Sector Faces Headwinds Amid Global Slowdown", source: "Business Standard", date: "2026-02-25", region: "national", sentiment: "negative", confidence: 78, explanation: "Reduced tech spending globally impacts Indian IT companies' revenue outlook.", country: "India", flag: "🇮🇳" },
  { id: 4, headline: "US Federal Reserve Signals Potential Rate Cut in Q2", source: "Reuters", date: "2026-02-26", region: "international", sentiment: "positive", confidence: 87, explanation: "Lower interest rates encourage borrowing and investment, boosting stock prices.", country: "USA", flag: "🇺🇸" },
  { id: 5, headline: "Bitcoin Surges Past $70,000 on ETF Inflows", source: "Bloomberg", date: "2026-02-26", region: "international", sentiment: "positive", confidence: 89, explanation: "Institutional adoption through ETFs drives cryptocurrency valuations higher.", country: "Global", flag: "🌍" },
  { id: 6, headline: "European Markets Drop on Geopolitical Tensions", source: "Financial Times", date: "2026-02-25", region: "international", sentiment: "negative", confidence: 82, explanation: "Geopolitical uncertainty leads to risk-off sentiment across European exchanges.", country: "Europe", flag: "🇪🇺" },
  { id: 7, headline: "Oil Prices Stabilize After OPEC+ Production Agreement", source: "CNBC", date: "2026-02-26", region: "international", sentiment: "neutral", confidence: 74, explanation: "Production agreement maintains market equilibrium without major price shifts.", country: "Global", flag: "🌍" },
  { id: 8, headline: "India's GDP Growth Projected at 7.2% for FY2026", source: "LiveMint", date: "2026-02-25", region: "national", sentiment: "positive", confidence: 90, explanation: "Strong GDP growth projection boosts investor confidence in Indian equities.", country: "India", flag: "🇮🇳" },
];

const marketIndices = [
  { name: "NIFTY 50", value: "22,847", change: "+1.2%", up: true },
  { name: "SENSEX", value: "82,134", change: "+0.9%", up: true },
  { name: "DOW JONES", value: "39,872", change: "-0.3%", up: false },
  { name: "NASDAQ", value: "16,543", change: "+0.7%", up: true },
  { name: "BTC/USD", value: "70,250", change: "+3.2%", up: true },
];

const StockPlayground = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"national" | "international">("national");
  const [expandedNews, setExpandedNews] = useState<number | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [showNotifBanner, setShowNotifBanner] = useState(false);

  const overallSentiment = (() => {
    const pos = newsData.filter(n => n.sentiment === "positive").length;
    const neg = newsData.filter(n => n.sentiment === "negative").length;
    if (pos > neg + 2) return "profit";
    if (neg > pos) return "loss";
    return "volatile";
  })();

  useEffect(() => {
    if (notificationsEnabled) {
      const timer = setTimeout(() => {
        setShowNotifBanner(true);
        setTimeout(() => setShowNotifBanner(false), 4000);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notificationsEnabled]);

  const enableNotifications = async () => {
    if ("Notification" in window) {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        setNotificationsEnabled(true);
        new Notification("FiNova Intelligence", { body: "Market alerts enabled! You'll receive notifications for major movements." });
      }
    }
    setNotificationsEnabled(true);
  };

  const filtered = newsData.filter(n => n.region === tab);

  const sentimentBadge = (s: string) => {
    if (s === "positive") return <Badge className="bg-primary/20 text-primary border-primary/30">🟢 Positive</Badge>;
    if (s === "negative") return <Badge className="bg-destructive/20 text-destructive border-destructive/30">🔴 Negative</Badge>;
    return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">🟡 Neutral</Badge>;
  };

  return (
    <div className="min-h-screen gradient-bg-animated">
      <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30">
        <button onClick={() => navigate("/landing")} className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold neon-text">News Intelligence Center</h1>
        <div className="ml-auto">
          <button
            onClick={enableNotifications}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
              notificationsEnabled ? "border-primary bg-primary/10 text-primary" : "border-border bg-secondary text-muted-foreground hover:border-primary"
            }`}
          >
            <Bell className="w-4 h-4" />
            {notificationsEnabled ? "Alerts On" : "Enable Alerts"}
          </button>
        </div>
      </nav>

      {/* Market Status */}
      <div className="border-b border-border/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center gap-6 overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            {overallSentiment === "profit" && <><TrendingUp className="w-5 h-5 text-primary animate-pulse" /><span className="text-primary font-semibold text-sm">Market: PROFIT</span></>}
            {overallSentiment === "loss" && <><TrendingDown className="w-5 h-5 text-destructive animate-pulse" /><span className="text-destructive font-semibold text-sm">Market: LOSS</span></>}
            {overallSentiment === "volatile" && <><AlertTriangle className="w-5 h-5 text-yellow-400 animate-pulse" /><span className="text-yellow-400 font-semibold text-sm">Market: VOLATILE</span></>}
          </div>
          <div className="h-4 w-px bg-border/50" />
          {marketIndices.map(idx => (
            <div key={idx.name} className="flex items-center gap-2 shrink-0 text-xs">
              <span className="text-muted-foreground">{idx.name}</span>
              <span className="text-foreground font-semibold">{idx.value}</span>
              <span className={idx.up ? "text-primary" : "text-destructive"}>{idx.change}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        <p className="text-muted-foreground text-sm mb-6">AI-powered analysis of national & global financial news.</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button onClick={() => setTab("national")} className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all border ${
            tab === "national" ? "border-primary bg-primary/10 text-primary neon-glow-box" : "border-border bg-secondary text-muted-foreground hover:border-primary/50"
          }`}>
            <Flag className="w-4 h-4" /> 🇮🇳 National
          </button>
          <button onClick={() => setTab("international")} className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all border ${
            tab === "international" ? "border-primary bg-primary/10 text-primary neon-glow-box" : "border-border bg-secondary text-muted-foreground hover:border-primary/50"
          }`}>
            <Globe className="w-4 h-4" /> 🌍 International
          </button>
        </div>

        {/* News Cards */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {filtered.map((news, i) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ boxShadow: "0 0 20px hsl(142 72% 48% / 0.1)" }}
                className="glass-card rounded-xl p-5 border border-border/50 cursor-pointer transition-all"
                onClick={() => setExpandedNews(expandedNews === news.id ? null : news.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-lg">{news.flag}</span>
                      {sentimentBadge(news.sentiment)}
                      <span className="text-xs text-muted-foreground">{news.source} · {news.date}</span>
                    </div>
                    <h3 className="text-foreground font-semibold text-sm md:text-base leading-snug">{news.headline}</h3>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedNews === news.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-border/30 bg-primary/5 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Bot className="w-4 h-4 text-primary" />
                          <span className="text-primary font-semibold text-xs">AI Analysis</span>
                          <span className="text-xs text-muted-foreground">Confidence: {news.confidence}%</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{news.explanation}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Notification banner */}
      <AnimatePresence>
        {showNotifBanner && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 glass-card rounded-xl p-4 border border-primary/30 neon-glow-box max-w-sm z-50"
          >
            <div className="flex items-center gap-2 mb-1">
              <Bell className="w-4 h-4 text-primary" />
              <span className="text-primary font-semibold text-sm">Market Alert</span>
            </div>
            <p className="text-muted-foreground text-xs">Bitcoin surged 3.2% in the last hour. Market showing bullish signals.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StockPlayground;
