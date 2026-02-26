import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Wallet, TrendingUp, TrendingDown, Coins, Award, ShoppingCart, DollarSign } from "lucide-react";

type Asset = {
  id: string;
  name: string;
  symbol: string;
  emoji: string;
  price: number;
  change24h: number;
  color: string;
};

type Holding = {
  asset: string;
  quantity: number;
  buyPrice: number;
};

const initialAssets: Asset[] = [
  { id: "gold", name: "Gold", symbol: "XAU", emoji: "🟡", price: 2340, change24h: 1.2, color: "text-yellow-400" },
  { id: "silver", name: "Silver", symbol: "XAG", emoji: "⚪", price: 29.5, change24h: -0.8, color: "text-gray-300" },
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC", emoji: "🟠", price: 67500, change24h: 3.5, color: "text-orange-400" },
];

const achievements = [
  { id: "first_trade", name: "First Trade", icon: "🏅", condition: (trades: number) => trades >= 1 },
  { id: "smart_trader", name: "Smart Trader", icon: "🧠", condition: (_: number, profit: number) => profit > 500 },
  { id: "gold_investor", name: "Gold Investor", icon: "👑", condition: (_: number, __: number, goldTrades: number) => goldTrades >= 3 },
  { id: "crypto_master", name: "Crypto Master", icon: "₿", condition: (_: number, __: number, ___: number, btcTrades: number) => btcTrades >= 3 },
];

const StockPlayground = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(10000);
  const [displayBalance, setDisplayBalance] = useState(10000);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [quantity, setQuantity] = useState("");
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");
  const [bonusPopup, setBonusPopup] = useState<{ amount: number; visible: boolean }>({ amount: 0, visible: false });
  const [totalTrades, setTotalTrades] = useState(0);
  const [goldTrades, setGoldTrades] = useState(0);
  const [btcTrades, setBtcTrades] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);
  const [earnedAchievements, setEarnedAchievements] = useState<Set<string>>(new Set());
  const [aiTip, setAiTip] = useState("");

  // Animate balance counter
  useEffect(() => {
    const diff = balance - displayBalance;
    if (Math.abs(diff) < 1) { setDisplayBalance(balance); return; }
    const timer = setTimeout(() => setDisplayBalance(prev => prev + diff * 0.15), 30);
    return () => clearTimeout(timer);
  }, [balance, displayBalance]);

  // Simulate price changes
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(a => {
        const change = (Math.random() - 0.48) * a.price * 0.005;
        const newPrice = Math.max(a.price * 0.9, a.price + change);
        return { ...a, price: parseFloat(newPrice.toFixed(2)), change24h: parseFloat(((change / a.price) * 100 + a.change24h * 0.99).toFixed(2)) };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Check achievements
  useEffect(() => {
    achievements.forEach(a => {
      if (!earnedAchievements.has(a.id) && a.condition(totalTrades, totalProfit, goldTrades, btcTrades)) {
        setEarnedAchievements(prev => new Set(prev).add(a.id));
      }
    });
  }, [totalTrades, totalProfit, goldTrades, btcTrades, earnedAchievements]);

  const getAiTip = (asset: Asset) => {
    const tips = [
      `${asset.name} is ${asset.change24h > 0 ? "trending up" : "showing a dip"}. Based on your learning, ${asset.change24h > 0 ? "consider taking profits" : "this could be a buying opportunity"}.`,
      `${asset.name}'s volatility suggests moderate position sizing. Remember Day 20: Risk Management.`,
      `Current ${asset.name} momentum aligns with Day 18's Moving Averages lesson. Watch the trend.`,
    ];
    setAiTip(tips[Math.floor(Math.random() * tips.length)]);
  };

  const selectAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setQuantity("");
    setTradeMode("buy");
    getAiTip(asset);
  };

  const totalCost = selectedAsset ? parseFloat(quantity || "0") * selectedAsset.price : 0;

  const getHolding = (assetId: string) => holdings.find(h => h.asset === assetId);

  const portfolioValue = holdings.reduce((sum, h) => {
    const asset = assets.find(a => a.id === h.asset);
    return sum + (asset ? asset.price * h.quantity : 0);
  }, 0);

  const totalPL = portfolioValue + balance - 10000;

  const executeTrade = () => {
    if (!selectedAsset || !quantity || parseFloat(quantity) <= 0) return;
    const qty = parseFloat(quantity);

    if (tradeMode === "buy") {
      if (totalCost > balance) return;
      setBalance(prev => prev - totalCost);
      setHoldings(prev => {
        const existing = prev.find(h => h.asset === selectedAsset.id);
        if (existing) {
          const totalQty = existing.quantity + qty;
          const avgPrice = (existing.buyPrice * existing.quantity + selectedAsset.price * qty) / totalQty;
          return prev.map(h => h.asset === selectedAsset.id ? { ...h, quantity: totalQty, buyPrice: avgPrice } : h);
        }
        return [...prev, { asset: selectedAsset.id, quantity: qty, buyPrice: selectedAsset.price }];
      });
      setTotalTrades(p => p + 1);
      if (selectedAsset.id === "gold") setGoldTrades(p => p + 1);
      if (selectedAsset.id === "bitcoin") setBtcTrades(p => p + 1);
    } else {
      const holding = getHolding(selectedAsset.id);
      if (!holding || holding.quantity < qty) return;
      const saleValue = qty * selectedAsset.price;
      const costBasis = qty * holding.buyPrice;
      const profit = saleValue - costBasis;
      const profitPct = (profit / costBasis) * 100;

      let bonus = 0;
      if (profitPct > 10) bonus = profit * 0.05;
      else if (profitPct > 5) bonus = profit * 0.02;

      setBalance(prev => prev + saleValue + bonus);
      setTotalProfit(p => p + profit);

      if (bonus > 0) {
        setBonusPopup({ amount: parseFloat(bonus.toFixed(0)), visible: true });
        setTimeout(() => setBonusPopup(p => ({ ...p, visible: false })), 2500);
      }

      setHoldings(prev => {
        const newQty = holding.quantity - qty;
        if (newQty <= 0) return prev.filter(h => h.asset !== selectedAsset.id);
        return prev.map(h => h.asset === selectedAsset.id ? { ...h, quantity: newQty } : h);
      });
      setTotalTrades(p => p + 1);
    }
    setQuantity("");
  };

  return (
    <div className="min-h-screen gradient-bg-animated">
      <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30">
        <button onClick={() => navigate("/landing")} className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold neon-text">Stock Prediction Playground</h1>
      </nav>

      {/* Disclaimer */}
      <div className="text-center py-2 bg-primary/5 border-b border-border/20">
        <p className="text-xs text-muted-foreground">⚠️ This is a simulated environment. No real money is involved.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 neon-glow-box">
            <div className="flex items-center gap-3 mb-2">
              <Wallet className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Wallet Balance</span>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              <Coins className="w-5 h-5 inline text-primary mr-1" />
              {Math.round(displayBalance).toLocaleString()} <span className="text-sm text-muted-foreground">FinCoins</span>
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Portfolio Value</span>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">{portfolioValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              {totalPL >= 0 ? <TrendingUp className="w-5 h-5 text-primary" /> : <TrendingDown className="w-5 h-5 text-destructive" />}
              <span className="text-sm text-muted-foreground">Total P/L</span>
            </div>
            <p className={`font-display text-2xl font-bold ${totalPL >= 0 ? "text-primary" : "text-destructive"}`}>
              {totalPL >= 0 ? "+" : ""}{totalPL.toFixed(0)}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Asset Cards */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">Markets</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {assets.map((asset, i) => {
                const holding = getHolding(asset.id);
                return (
                  <motion.div
                    key={asset.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.03, boxShadow: "0 0 30px hsl(142 72% 48% / 0.2)" }}
                    onClick={() => selectAsset(asset)}
                    className={`glass-card rounded-xl p-5 cursor-pointer border transition-all ${
                      selectedAsset?.id === asset.id ? "border-primary neon-glow-box" : "border-border/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl">{asset.emoji}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        asset.change24h >= 0 ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                      }`}>
                        {asset.change24h >= 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-semibold text-foreground">{asset.name}</h3>
                    <p className="text-xs text-muted-foreground">{asset.symbol}</p>
                    <p className="font-display text-xl font-bold text-foreground mt-2">
                      {asset.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                    {holding && (
                      <p className="text-xs text-primary mt-2">Holding: {holding.quantity} units</p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Achievements */}
            <div className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Achievements
              </h2>
              <div className="flex gap-3 flex-wrap">
                {achievements.map(a => (
                  <div key={a.id} className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                    earnedAchievements.has(a.id)
                      ? "border-primary bg-primary/10 text-primary neon-glow-box"
                      : "border-border/30 bg-secondary/20 text-muted-foreground opacity-50"
                  }`}>
                    {a.icon} {a.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedAsset ? (
                <motion.div key={selectedAsset.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="glass-card rounded-xl p-6 border border-border/50 sticky top-8">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">{selectedAsset.emoji} {selectedAsset.name}</h3>
                  <p className="font-display text-2xl font-bold text-foreground mb-4">
                    {selectedAsset.price.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-sm text-muted-foreground">FinCoins</span>
                  </p>

                  {/* AI Tip */}
                  {aiTip && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-4 text-xs text-muted-foreground">
                      <span className="text-primary font-semibold">🤖 AI Tip:</span> {aiTip}
                    </div>
                  )}

                  {/* Buy/Sell Toggle */}
                  <div className="flex rounded-lg overflow-hidden border border-border mb-4">
                    <button onClick={() => setTradeMode("buy")} className={`flex-1 py-2 text-sm font-semibold transition-all ${
                      tradeMode === "buy" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    }`}>Buy</button>
                    <button onClick={() => setTradeMode("sell")} className={`flex-1 py-2 text-sm font-semibold transition-all ${
                      tradeMode === "sell" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-muted-foreground"
                    }`}>Sell</button>
                  </div>

                  <label className="text-xs text-muted-foreground mb-1 block">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    placeholder="0"
                    min="0"
                    step="0.01"
                    className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground font-semibold mb-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />

                  <div className="flex justify-between text-sm text-muted-foreground mb-4">
                    <span>Total Cost</span>
                    <span className="text-foreground font-semibold">{totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} FC</span>
                  </div>

                  {tradeMode === "sell" && (() => {
                    const h = getHolding(selectedAsset.id);
                    if (!h) return <p className="text-xs text-destructive mb-3">No holdings to sell.</p>;
                    return <p className="text-xs text-muted-foreground mb-3">Available: {h.quantity} units (avg buy: {h.buyPrice.toFixed(2)})</p>;
                  })()}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={executeTrade}
                    disabled={!quantity || parseFloat(quantity) <= 0 || (tradeMode === "buy" && totalCost > balance)}
                    className={`w-full font-semibold py-3 rounded-lg transition-all disabled:opacity-40 ${
                      tradeMode === "buy"
                        ? "bg-primary text-primary-foreground hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)]"
                        : "bg-destructive text-destructive-foreground hover:shadow-[0_0_25px_hsl(0_72%_51%/0.5)]"
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 inline mr-2" />
                    {tradeMode === "buy" ? "Buy" : "Sell"} {selectedAsset.name}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-xl p-8 text-center border border-border/30">
                  <ShoppingCart className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">Select an asset to start trading</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bonus Popup */}
      <AnimatePresence>
        {bonusPopup.visible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed bottom-10 right-10 bg-primary text-primary-foreground px-6 py-4 rounded-xl font-display font-bold text-lg shadow-2xl neon-glow-strong z-50"
          >
            🎉 +{bonusPopup.amount} Bonus FinCoins!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StockPlayground;
