import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, CheckCircle2, BookOpen, ClipboardCheck, Trophy } from "lucide-react";

// Course data for 30 days
const courseData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  title: [
    "Stock Market Basics", "Understanding Exchanges", "Types of Securities", "Reading Stock Quotes",
    "Market Orders vs Limit Orders", "Bull & Bear Markets", "Introduction to Indices", "Market Capitalization",
    "Fundamental Analysis Intro", "Income Statements", "Balance Sheets", "Cash Flow Analysis",
    "Valuation Ratios (P/E, P/B)", "Dividend Investing", "Technical Analysis Basics", "Candlestick Patterns",
    "Support & Resistance", "Moving Averages", "Volume Analysis", "Risk Management",
    "Portfolio Diversification", "Asset Allocation", "ETFs & Mutual Funds", "Options Basics",
    "Futures & Derivatives", "AI in Finance", "Sentiment Analysis", "Algorithmic Trading Intro",
    "Behavioral Finance", "Building Your Strategy"
  ][i],
}));

const quizQuestions: Record<number, { q: string; options: string[]; answer: number }[]> = {};
courseData.forEach((_, i) => {
  quizQuestions[i + 1] = [
    { q: `What is the key concept of Day ${i + 1}?`, options: ["Option A", "Option B", "Option C", "Option D"], answer: 0 },
    { q: `Which statement is true about ${courseData[i].title}?`, options: ["True A", "True B", "True C", "True D"], answer: 1 },
    { q: `Apply your knowledge of ${courseData[i].title}:`, options: ["Apply A", "Apply B", "Apply C", "Apply D"], answer: 2 },
    { q: `Advanced question on ${courseData[i].title}:`, options: ["Adv A", "Adv B", "Adv C", "Adv D"], answer: 0 },
    { q: `Scenario-based question for Day ${i + 1}:`, options: ["Scenario A", "Scenario B", "Scenario C", "Scenario D"], answer: 1 },
  ];
});

const Learning = () => {
  const navigate = useNavigate();
  const [completedDays, setCompletedDays] = useState<Set<number>>(new Set());
  const [currentDay, setCurrentDay] = useState<number | null>(null);
  const [phase, setPhase] = useState<"learn" | "quiz" | "result">("learn");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [finalExam, setFinalExam] = useState(false);
  const [finalPassed, setFinalPassed] = useState(false);

  const nextUnlockedDay = completedDays.size + 1;

  const isDayUnlocked = (day: number) => day <= nextUnlockedDay;

  const startDay = (day: number) => {
    if (!isDayUnlocked(day)) return;
    setCurrentDay(day);
    setPhase("learn");
    setAnswers({});
    setScore(0);
  };

  const submitQuiz = () => {
    if (!currentDay) return;
    const questions = quizQuestions[currentDay];
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const pct = (correct / questions.length) * 100;
    setScore(pct);
    setPhase("result");

    if (pct >= 85) {
      setCompletedDays((prev) => new Set(prev).add(currentDay));
    }
  };

  const submitFinal = () => {
    // Simulate final exam
    const pct = 92; // For demo, always pass
    setScore(pct);
    setPhase("result");
    if (pct >= 90) setFinalPassed(true);
  };

  const progressPct = (completedDays.size / 30) * 100;

  // Main course view
  if (currentDay === null && !finalExam) {
    return (
      <div className="min-h-screen gradient-bg-animated">
        <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30">
          <button onClick={() => navigate("/landing")} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-lg font-bold neon-text">Learning & Assignment</h1>
        </nav>

        <div className="max-w-4xl mx-auto px-6 py-10">
          {/* Progress */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progress</span>
              <span className="text-primary font-semibold">{completedDays.size}/30 Days</span>
            </div>
            <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </motion.div>

          {/* Day Grid */}
          <div className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-3">
            {courseData.map((day) => {
              const completed = completedDays.has(day.day);
              const unlocked = isDayUnlocked(day.day);
              return (
                <motion.button
                  key={day.day}
                  onClick={() => startDay(day.day)}
                  disabled={!unlocked}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: day.day * 0.02 }}
                  whileHover={unlocked ? { scale: 1.1 } : {}}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-semibold transition-all border ${
                    completed
                      ? "bg-primary/20 border-primary text-primary neon-glow-box"
                      : unlocked
                      ? "bg-secondary border-border text-foreground hover:border-primary cursor-pointer"
                      : "bg-secondary/30 border-border/30 text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : !unlocked ? (
                    <Lock className="w-3 h-3" />
                  ) : null}
                  <span className="mt-1">D{day.day}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Final Exam Button */}
          {completedDays.size === 30 && !finalPassed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-center">
              <button
                onClick={() => { setFinalExam(true); setPhase("learn"); }}
                className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] transition-all flex items-center gap-2 mx-auto"
              >
                <Trophy className="w-5 h-5" /> Take Final Assessment
              </button>
            </motion.div>
          )}

          {finalPassed && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10 text-center glass-card rounded-xl p-8 neon-glow-box">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">Congratulations!</h3>
              <p className="text-muted-foreground mb-4">You have completed the Learning & Assignment Program.</p>
              <p className="neon-text font-semibold">🔓 Stock Prediction Playground Unlocked!</p>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  // Learning / Quiz / Result view
  const dayData = currentDay ? courseData[currentDay - 1] : null;

  return (
    <div className="min-h-screen gradient-bg-animated">
      <nav className="flex items-center gap-4 px-6 md:px-12 py-5 border-b border-border/30">
        <button
          onClick={() => { setCurrentDay(null); setFinalExam(false); }}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold neon-text">
          {finalExam ? "Final Assessment" : `Day ${currentDay}: ${dayData?.title}`}
        </h1>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          {phase === "learn" && (
            <motion.div key="learn" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-xl p-8 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {finalExam ? "Final Review" : dayData?.title}
                  </h2>
                </div>
                <div className="text-muted-foreground leading-relaxed space-y-4">
                  <p>
                    {finalExam
                      ? "This final assessment covers everything you've learned over the past 30 days. You need to score at least 90% to pass and unlock the Stock Prediction Playground."
                      : `Welcome to Day ${currentDay}! Today you'll learn about ${dayData?.title}. This session covers the key concepts, real-world applications, and practical insights you need to master this topic.`}
                  </p>
                  <p>
                    {finalExam
                      ? "Take your time and apply all the knowledge you've gained. Good luck!"
                      : "After completing this lesson, you'll take a short assessment. You need to score at least 85% to proceed to the next day."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPhase("quiz")}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] transition-all flex items-center justify-center gap-2"
              >
                <ClipboardCheck className="w-4 h-4" /> Start Assessment
              </button>
            </motion.div>
          )}

          {phase === "quiz" && (
            <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              {(currentDay ? quizQuestions[currentDay] : quizQuestions[1]).map((q, qi) => (
                <div key={qi} className="glass-card rounded-xl p-6">
                  <p className="text-foreground font-medium mb-4">{qi + 1}. {q.q}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => setAnswers({ ...answers, [qi]: oi })}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm ${
                          answers[qi] === oi
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-secondary/30 text-muted-foreground hover:border-primary/50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                onClick={finalExam ? submitFinal : submitQuiz}
                disabled={Object.keys(answers).length < 5}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] transition-all disabled:opacity-50"
              >
                Submit Assessment
              </button>
            </motion.div>
          )}

          {phase === "result" && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-xl p-8 text-center">
              <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center border-2 ${
                (finalExam ? score >= 90 : score >= 85) ? "border-primary bg-primary/10" : "border-destructive bg-destructive/10"
              }`}>
                <span className={`font-display text-2xl font-bold ${
                  (finalExam ? score >= 90 : score >= 85) ? "text-primary" : "text-destructive"
                }`}>
                  {score}%
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                {(finalExam ? score >= 90 : score >= 85) ? "Great Job! 🎉" : "Keep Trying! 💪"}
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {(finalExam ? score >= 90 : score >= 85)
                  ? finalExam
                    ? "You passed the final assessment!"
                    : "You've unlocked the next day's session."
                  : `You need at least ${finalExam ? "90" : "85"}% to proceed. Review the material and try again.`}
              </p>
              <button
                onClick={() => { setCurrentDay(null); setFinalExam(false); }}
                className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:shadow-[0_0_25px_hsl(142_72%_48%/0.5)] transition-all"
              >
                Back to Course
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Learning;
