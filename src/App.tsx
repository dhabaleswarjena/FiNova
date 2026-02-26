import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Landing from "./pages/Landing";
import Learning from "./pages/Learning";
import StockPlayground from "./pages/StockPlayground";
import NewsIntelligence from "./pages/NewsIntelligence";
import PortfolioAnalyzer from "./pages/PortfolioAnalyzer";
import AIChatbot from "./pages/AIChatbot";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/playground" element={<StockPlayground />} />
          <Route path="/news" element={<NewsIntelligence />} />
          <Route path="/portfolio" element={<PortfolioAnalyzer />} />
          <Route path="/chatbot" element={<AIChatbot />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
