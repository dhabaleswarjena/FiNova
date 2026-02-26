import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Bot, User, Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const quickQuestions = [
  "What is a P/E ratio?",
  "How does diversification reduce risk?",
  "Explain candlestick patterns",
  "What are ETFs?",
  "How does inflation affect stocks?",
  "What is dollar-cost averaging?",
];

const knowledgeBase: Record<string, string> = {
  "p/e ratio": "The **Price-to-Earnings (P/E) ratio** measures a company's current share price relative to its earnings per share (EPS). A high P/E suggests investors expect higher growth, while a low P/E may indicate the stock is undervalued.\n\n**Formula:** P/E = Share Price ÷ EPS\n\nFor example, if a stock trades at ₹500 with EPS of ₹25, the P/E is 20x. This means investors pay ₹20 for every ₹1 of earnings.",
  "diversification": "**Diversification** is the strategy of spreading investments across different assets to reduce risk.\n\n🔑 **Key Principles:**\n- Don't put all eggs in one basket\n- Mix asset classes (stocks, bonds, gold)\n- Diversify across sectors and geographies\n- Reduces unsystematic risk\n\nA well-diversified portfolio might include 60% equities, 25% bonds, 10% gold, and 5% cash.",
  "candlestick": "**Candlestick patterns** are visual representations of price movement:\n\n🟢 **Bullish Patterns:**\n- Hammer: Reversal signal at bottom\n- Morning Star: Three-candle reversal\n- Engulfing: Strong buying pressure\n\n🔴 **Bearish Patterns:**\n- Shooting Star: Reversal at top\n- Evening Star: Three-candle reversal\n- Dark Cloud Cover: Selling pressure\n\nEach candle shows Open, High, Low, Close (OHLC) data.",
  "etf": "**Exchange-Traded Funds (ETFs)** are investment funds that trade on stock exchanges, just like individual stocks.\n\n✅ **Advantages:**\n- Instant diversification\n- Lower expense ratios than mutual funds\n- Real-time trading\n- Tax efficient\n\n📊 Popular ETFs track indices like NIFTY 50, S&P 500, or specific sectors like technology or healthcare.",
  "inflation": "**Inflation's impact on stocks:**\n\n📈 **Moderate inflation (2-4%):** Generally positive for stocks as companies can raise prices.\n\n📉 **High inflation (>6%):** Negative — central banks raise rates, increasing borrowing costs and reducing valuations.\n\n🛡️ **Inflation hedges:**\n- Real estate stocks (REITs)\n- Commodities (Gold, Silver)\n- Companies with pricing power\n- Treasury Inflation-Protected Securities (TIPS)",
  "dollar-cost averaging": "**Dollar-Cost Averaging (DCA)** is investing a fixed amount at regular intervals regardless of market conditions.\n\n💡 **How it works:**\n- Invest ₹5,000 monthly in a stock/ETF\n- Buy more shares when prices are low\n- Buy fewer shares when prices are high\n- Average cost reduces over time\n\n✅ Removes emotion from investing\n✅ No need to time the market\n✅ Great for beginners",
  default: "Great question! Based on FiNova's learning modules:\n\n📚 **Key Investment Concepts:**\n1. Always do fundamental analysis before investing\n2. Diversify across asset classes\n3. Manage risk with stop-losses\n4. Stay updated with market news\n5. Think long-term, not short-term\n\nWould you like me to explain any specific concept in detail?",
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(knowledgeBase)) {
    if (key !== "default" && lower.includes(key)) return value;
  }
  if (lower.includes("stock") && lower.includes("market")) {
    return "The **stock market** is a marketplace where buyers and sellers trade shares of publicly listed companies.\n\n🏛️ **Key Exchanges:**\n- NSE (National Stock Exchange)\n- BSE (Bombay Stock Exchange)\n- NYSE, NASDAQ (US)\n\nPrices are determined by supply and demand. When more people want to buy, prices go up. When more want to sell, prices go down.";
  }
  if (lower.includes("risk")) {
    return "**Risk Management** is crucial in investing:\n\n⚠️ **Types of Risk:**\n- Market Risk: Overall market decline\n- Credit Risk: Company defaults\n- Liquidity Risk: Can't sell quickly\n- Currency Risk: Exchange rate changes\n\n🛡️ **Mitigation:**\n- Position sizing (never invest >5% in one stock)\n- Stop-loss orders\n- Diversification\n- Regular portfolio review";
  }
  return knowledgeBase.default;
};

const AIChatbot = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your **FiNova AI Assistant** 🤖\n\nI can help you with:\n- Stock market concepts\n- Investment strategies\n- Financial analysis techniques\n- Portfolio management tips\n\nWhat would you like to learn about?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { role: "user", content: msg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(msg);
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  return (
    <div className="min-h-screen gradient-bg-animated flex flex-col">
      <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30 shrink-0">
        <button onClick={() => navigate("/landing")} className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold neon-text">AI Financial Advisor</h1>
        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
      </nav>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 max-w-3xl mx-auto w-full">
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "glass-card border border-border/50 text-foreground rounded-bl-sm"
              }`}>
                {msg.content.split("\n").map((line, li) => (
                  <p key={li} className={li > 0 ? "mt-1" : ""}>
                    {line.split(/(\*\*.*?\*\*)/).map((part, pi) =>
                      part.startsWith("**") && part.endsWith("**")
                        ? <strong key={pi} className="font-semibold">{part.slice(2, -2)}</strong>
                        : part
                    )}
                  </p>
                ))}
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="glass-card border border-border/50 rounded-xl px-4 py-3 rounded-bl-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={chatEnd} />
        </div>

        {/* Quick Questions */}
        {messages.length <= 2 && (
          <div className="mt-6">
            <p className="text-xs text-muted-foreground mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map(q => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs px-3 py-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:border-primary hover:text-primary transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border/30 px-4 md:px-8 py-4 shrink-0">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about stocks, investing, finance..."
            className="flex-1 bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => sendMessage()}
            disabled={!input.trim() || isTyping}
            className="bg-primary text-primary-foreground px-4 py-3 rounded-xl hover:shadow-[0_0_20px_hsl(142_72%_48%/0.4)] transition-all disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AIChatbot;
