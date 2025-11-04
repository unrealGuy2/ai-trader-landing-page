import { Twitter, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6">
          {/* Social Proof Text */}
          <p className="text-slate-400">
            Building this in public. Follow the journey on{" "}
            <a 
              href="#" 
              className="text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
            >
              Twitter
            </a>
            {" "}and{" "}
            <a 
              href="#" 
              className="text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
            >
              GitHub
            </a>
            .
          </p>

          {/* Social Icons */}
          <div className="flex justify-center gap-4">
            <a 
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-slate-800">
            <p className="text-slate-500 text-sm">
              © 2025 AI Trading Bot. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
