import { TrendingUp, Newspaper, CheckCircle2 } from "lucide-react";

export function SolutionSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Section Title */}
          <div className="text-center">
            <h3 className="text-white mb-4">
              The Solution: A "Dual-Core" AI Trader
            </h3>
          </div>

          {/* Two Column Layout */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Column 1: Price AI */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 space-y-4 hover:border-cyan-500/50 transition-colors">
              <div className="w-16 h-16 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-cyan-400" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📈</span>
                  <h4 className="text-white">The Price AI (LSTM Network)</h4>
                </div>
                
                <p className="text-slate-300">
                  Analyzes complex price action and historical patterns to forecast 
                  the most likely price direction.
                </p>
              </div>

              <div className="pt-4 space-y-2">
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5" />
                  <span>Deep learning pattern recognition</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5" />
                  <span>Multi-timeframe analysis</span>
                </div>
              </div>
            </div>

            {/* Column 2: Sentiment AI */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 space-y-4 hover:border-emerald-500/50 transition-colors">
              <div className="w-16 h-16 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Newspaper className="w-8 h-8 text-emerald-400" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📰</span>
                  <h4 className="text-white">The Sentiment AI (FinBERT)</h4>
                </div>
                
                <p className="text-slate-300">
                  Reads millions of news headlines and social media posts{" "}
                  <span className="italic">in real-time</span> to understand market 
                  sentiment (Positive, Negative, or Neutral).
                </p>
              </div>

              <div className="pt-4 space-y-2">
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                  <span>Real-time news processing</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                  <span>Social media sentiment analysis</span>
                </div>
              </div>
            </div>
          </div>

          {/* Concluding Statement */}
          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-cyan-500 to-emerald-500 p-0.5 rounded-lg">
              <div className="bg-slate-900 px-8 py-4 rounded-lg">
                <p className="text-white text-xl">
                  Our bot only trades when <span className="text-cyan-400">both</span> AIs agree.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
