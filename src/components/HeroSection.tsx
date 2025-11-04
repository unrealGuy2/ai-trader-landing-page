import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Subtle tech pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148, 163, 184) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <h1 className="text-white">
              Stop Guessing. Start Trading with an AI that{" "}
              <span className="text-cyan-400">Reads the Market</span>{" "}
              <span className="text-white">*and*</span>{" "}
              <span className="text-emerald-400">the News</span>.
            </h1>
            
            <h2 className="text-slate-300">
              Most trading bots are blind. They only see price charts, completely missing{" "}
              <span className="italic">why</span> the market is moving. We're building one that reads both.
            </h2>

            <Button 
              onClick={onCTAClick}
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 group"
            >
              Join the Private Beta
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>

          {/* Right: Visual */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Chart visualization concept */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
                <div className="space-y-6">
                  {/* Traditional Bot */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-400">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-sm">Traditional Bot (Chart Only)</span>
                    </div>
                    <div className="h-32 relative">
                      <svg viewBox="0 0 300 100" className="w-full h-full">
                        <polyline
                          points="0,80 50,60 100,65 150,40 200,45 250,30 300,50"
                          fill="none"
                          stroke="rgb(239, 68, 68)"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Smart Bot */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-400">
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span className="text-sm">Our AI (Chart + News + Sentiment)</span>
                    </div>
                    <div className="h-32 relative">
                      <svg viewBox="0 0 300 100" className="w-full h-full">
                        <polyline
                          points="0,80 50,60 100,65 150,40 200,45 250,30 300,50"
                          fill="none"
                          stroke="rgb(16, 185, 129)"
                          strokeWidth="2"
                        />
                        {/* News indicators */}
                        <circle cx="100" cy="65" r="4" fill="rgb(96, 165, 250)" />
                        <circle cx="200" cy="45" r="4" fill="rgb(96, 165, 250)" />
                        <circle cx="250" cy="30" r="4" fill="rgb(96, 165, 250)" />
                      </svg>
                      {/* News icon indicators */}
                      <div className="absolute top-8 left-[33%] text-blue-400 text-xs">📰</div>
                      <div className="absolute top-4 left-[66%] text-blue-400 text-xs">📰</div>
                      <div className="absolute top-0 left-[83%] text-blue-400 text-xs">📰</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
