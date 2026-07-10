import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Database, Sparkles, ArrowRight, ShieldCheck, 
  Layers, Code, TrendingUp, HelpCircle 
} from "lucide-react";

interface LandingPageProps {
  onGenerate: (prompt: string) => void;
  onNavigateToDashboard: () => void;
  hasProjects: boolean;
}

const SUGGESTIONS = [
  {
    title: "Hospital Management",
    desc: "Patients, doctors, electronic health records, prescriptions, and wards.",
    icon: ShieldCheck,
    prompt: "A secure Hospital Management System containing patient registrations, doctor assignments, electronic medical records (EMR), laboratory results, ward availability, billing information, and prescription tracking.",
    color: "from-emerald-500/10 to-teal-500/5",
    border: "hover:border-emerald-500/30"
  },
  {
    title: "Food Delivery Network",
    desc: "Restaurants, dynamic menus, customers, multi-step orders, and couriers.",
    icon: Sparkles,
    prompt: "An on-demand Food Delivery platform supporting restaurants with dynamic menus, customer accounts, delivery addresses, orders with payment status, real-time courier tracking, and customer reviews.",
    color: "from-amber-500/10 to-orange-500/5",
    border: "hover:border-amber-500/30"
  },
  {
    title: "E-Commerce System",
    desc: "Product inventory, customer profiles, shopping carts, orders, and logs.",
    icon: Layers,
    prompt: "A robust scalable E-Commerce Database schema representing product catalog with categories, user accounts, shopping carts, checkout orders, transaction logs, shipping details, and inventory management.",
    color: "from-blue-500/10 to-indigo-500/5",
    border: "hover:border-blue-500/30"
  },
  {
    title: "Banking & Transactions",
    desc: "Accounts, audit ledgers, secure transfers, and cards.",
    icon: TrendingUp,
    prompt: "A highly consistent Bank Transaction database mapping accounts (savings, checking), verified customers, money transfers, card details, branch records, and comprehensive immutable audit ledgers.",
    color: "from-cyan-500/10 to-blue-500/5",
    border: "hover:border-cyan-500/30"
  },
  {
    title: "SaaS CRM Platform",
    desc: "Leads, deals pipeline, customer companies, and task timelines.",
    icon: Code,
    prompt: "A flexible SaaS CRM backend tracking client accounts, user roles, leads pipeline with deal stages, company associations, task logs, call histories, and team assignments.",
    color: "from-purple-500/10 to-pink-500/5",
    border: "hover:border-purple-500/30"
  },
  {
    title: "Modern Library Hub",
    desc: "Book registry, member accounts, loan cycles, and waitlists.",
    icon: Database,
    prompt: "A Library Catalog and Borrowing System featuring books with authors and publishers, user registrations, borrowing transaction logs, fine payments, and book reservation waitlists.",
    color: "from-indigo-500/10 to-purple-500/5",
    border: "hover:border-indigo-500/30"
  },
];

export default function LandingPage({ onGenerate, onNavigateToDashboard, hasProjects }: LandingPageProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div id="landing-container" className="relative min-h-screen bg-[#020617] text-slate-200 bg-carbon-fibre overflow-hidden flex flex-col justify-between font-sans">
      
      {/* Absolute background effects matching Elegant Dark */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(30,58,138,0.45)_0%,_rgba(2,6,23,1)_70%)] pointer-events-none z-0"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-20"></div>

      {/* Background Floating Nodes Connection Canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="line-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="line-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Animated Connecting Wires */}
          <motion.path
            d="M 150,200 L 400,150 L 300,450 L 150,200"
            fill="none"
            stroke="url(#line-grad-1)"
            strokeWidth="1.5"
            strokeDasharray="8 4"
            animate={{ strokeDashoffset: [0, -30] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          />
          <motion.path
            d="M 1100,150 L 950,400 L 1200,500 L 1100,150"
            fill="none"
            stroke="url(#line-grad-2)"
            strokeWidth="1.5"
            strokeDasharray="6 3"
            animate={{ strokeDashoffset: [0, 24] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          />
          <motion.path
            d="M 400,150 L 950,400"
            fill="none"
            stroke="rgba(0, 240, 255, 0.15)"
            strokeWidth="1"
          />
          <motion.path
            d="M 300,450 L 800,600"
            fill="none"
            stroke="rgba(124, 58, 237, 0.15)"
            strokeWidth="1"
          />
        </svg>

        {/* Floating Table 1 */}
        <div className="absolute top-[120px] left-[10%] p-3 rounded-lg border border-white/5 bg-glass-dark/40 backdrop-blur-md animate-float-slow" style={{ animationDelay: "0s" }}>
          <div className="flex items-center gap-2 border-b border-white/10 pb-1 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span className="font-mono text-[10px] text-cyan-400 font-semibold tracking-wider">users</span>
          </div>
          <div className="font-mono text-[9px] text-white/50 space-y-1">
            <div>🔑 id : UUID</div>
            <div>◆ email : VARCHAR</div>
            <div>◆ pass : VARCHAR</div>
          </div>
        </div>

        {/* Floating Table 2 */}
        <div className="absolute top-[350px] left-[20%] p-3 rounded-lg border border-white/5 bg-glass-dark/40 backdrop-blur-md animate-float-slow" style={{ animationDelay: "2s" }}>
          <div className="flex items-center gap-2 border-b border-white/10 pb-1 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            <span className="font-mono text-[10px] text-purple-400 font-semibold tracking-wider">orders</span>
          </div>
          <div className="font-mono text-[9px] text-white/50 space-y-1">
            <div>🔑 id : SERIAL</div>
            <div>🔗 user_id : UUID</div>
            <div>◆ total : NUMERIC</div>
          </div>
        </div>

        {/* Floating Table 3 */}
        <div className="absolute top-[100px] right-[15%] p-3 rounded-lg border border-white/5 bg-glass-dark/40 backdrop-blur-md animate-float-slow" style={{ animationDelay: "1s" }}>
          <div className="flex items-center gap-2 border-b border-white/10 pb-1 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
            <span className="font-mono text-[10px] text-teal-400 font-semibold tracking-wider">payments</span>
          </div>
          <div className="font-mono text-[9px] text-white/50 space-y-1">
            <div>🔑 id : SERIAL</div>
            <div>🔗 order_id : INTEGER</div>
            <div>◆ status : VARCHAR</div>
          </div>
        </div>
      </div>

      {/* Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDuration: "3s" }}></div>
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping" style={{ animationDuration: "5s" }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-emerald-400 rounded-full animate-ping" style={{ animationDuration: "4s" }}></div>
      </div>

      {/* Navigation Header */}
      <header id="landing-header" className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative p-2 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            <Database className="w-6 h-6 text-white" />
            <div className="absolute -inset-0.5 rounded-lg bg-cyan-400 opacity-25 blur-sm"></div>
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              SchemaGen <span className="text-cyan-400">AI</span>
            </span>
            <div className="font-mono text-[9px] text-cyan-400/80 font-medium tracking-widest uppercase">Intelligent Architect</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {hasProjects && (
            <button 
              id="dashboard-btn"
              onClick={onNavigateToDashboard}
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              Dashboard
            </button>
          )}
          <div className="font-mono text-[10px] text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            System Ready
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main id="hero-main" className="relative z-10 w-full max-w-4xl mx-auto px-6 py-8 flex-grow flex flex-col justify-center items-center text-center">
        
        {/* Sparkle badge */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-xs text-cyan-400 font-mono tracking-wide mb-6 glow-cyan"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Futuristic AI Database Laboratory
        </motion.div>

        {/* Big Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Design Your Database <br />
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600 bg-clip-text text-transparent">
            with Next-Gen AI
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-400 text-sm sm:text-lg max-w-2xl mb-10 leading-relaxed font-sans"
        >
          Transform a simple project idea into a production-ready database architecture in seconds. 
          Generates visual ER diagrams, fully-indexed SQL, and mock REST API specs automatically.
        </motion.p>

        {/* Glassmorphism search / AI Prompt box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl p-1.5 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl relative mb-12 glow-purple"
        >
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 opacity-20 blur-lg pointer-events-none"></div>
          
          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <div className="pl-4 text-white/40">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            
            <input
              id="prompt-input"
              type="text"
              placeholder="Describe your software project (e.g., 'A ride sharing platform for pets with ratings')..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-transparent py-4 px-2 outline-none text-white text-sm placeholder-slate-500 font-sans"
            />
            
            <button
              id="submit-prompt-btn"
              type="submit"
              disabled={!prompt.trim()}
              className={`px-6 py-3.5 rounded-xl text-xs font-bold tracking-wider flex items-center gap-2 transition-all duration-200 cursor-pointer shrink-0 ${
                prompt.trim()
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20"
                  : "bg-white/5 text-slate-500 cursor-not-allowed"
              }`}
            >
              Generate
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>

        {/* Suggestion Cards Header */}
        <div className="w-full flex items-center justify-between mb-6">
          <div className="h-px bg-white/10 flex-grow"></div>
          <span className="px-4 font-mono text-[10px] text-white/40 uppercase tracking-widest shrink-0">Explore Laboratory Presets</span>
          <div className="h-px bg-white/10 flex-grow"></div>
        </div>

        {/* Suggestions Grid */}
        <div id="presets-grid" className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full text-left">
          {SUGGESTIONS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                id={`preset-card-${idx}`}
                key={s.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.05 }}
                onClick={() => setPrompt(s.prompt)}
                className={`p-4 rounded-xl border border-white/10 bg-slate-950/40 hover:bg-slate-900/60 cursor-pointer transition-all duration-300 group flex flex-col justify-between hover:border-cyan-500/50`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${s.color} border border-white/10 text-cyan-400 group-hover:text-white transition-colors duration-300`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-white/0 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight text-white mb-1.5 font-display group-hover:text-cyan-400 transition-colors duration-200">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer id="landing-footer" className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-[10px] text-neutral-500">
          © 2026 SchemaGen AI. Built for highly demanding software developers.
        </div>
        <div className="flex gap-6">
          <a href="#" className="font-mono text-[10px] text-neutral-500 hover:text-cyan-400 transition-colors flex items-center gap-1">
            <HelpCircle className="w-3 h-3" /> Help Center
          </a>
          <a href="#" className="font-mono text-[10px] text-neutral-500 hover:text-purple-400 transition-colors">
            Terms of Use
          </a>
        </div>
      </footer>
    </div>
  );
}
