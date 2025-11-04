import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail, Sparkles } from "lucide-react";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would connect to a backend
    console.log("Email submitted:", email);
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="cta-section" className="py-24 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Card Container */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl blur opacity-25"></div>
            
            {/* Main Card */}
            <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-12 space-y-8">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Title */}
              <div className="text-center space-y-4">
                <h3 className="text-white">
                  Get Early Access to the Private Beta
                </h3>
                
                <p className="text-slate-300 text-lg">
                  We're launching soon. We're giving the first 100 people on this list free, 
                  early access to help us test and shape the product.{" "}
                  <span className="text-emerald-400">No spam, ever.</span>{" "}
                  Just an invite when we go live.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="Enter your best email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-12 py-6 bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white py-6"
                  disabled={submitted}
                >
                  {submitted ? "✓ You're on the list!" : "Join the Private Beta"}
                </Button>
              </form>

              {/* Trust Indicator */}
              <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-slate-800"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 border-2 border-slate-800"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 border-2 border-slate-800"></div>
                </div>
                <span>Join 47 others on the waitlist</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
