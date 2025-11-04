import { AlertTriangle, TrendingDown, X } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="py-24 bg-slate-800/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-[auto_1fr] gap-8 items-start">
            {/* Icon/Visual */}
            <div className="flex justify-center md:justify-start">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center">
                  <AlertTriangle className="w-12 h-12 text-red-400" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
                  <X className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h3 className="text-white">
                The Problem: Why Most Bots Fail
              </h3>

              <p className="text-slate-300 text-lg leading-relaxed">
                Simple bots get you liquidated. They follow old-school indicators (like SMA or RSI) 
                straight into a market crash because they can't read the negative news story that just broke. 
                They're fast, but they're not smart.
              </p>

              {/* Additional visual element */}
              <div className="flex gap-4 pt-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <TrendingDown className="w-5 h-5 text-red-400" />
                  <span className="text-sm">Blind to market sentiment</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <TrendingDown className="w-5 h-5 text-red-400" />
                  <span className="text-sm">Misses breaking news</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
