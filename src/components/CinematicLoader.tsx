import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Cpu, Check, Terminal as TerminalIcon } from "lucide-react";

interface CinematicLoaderProps {
  prompt: string;
}

const STEPS = [
  { id: 1, label: "Understanding Business Requirements", icon: "🧠" },
  { id: 2, label: "Identifying Business Entities & Attributes", icon: "⚡" },
  { id: 3, label: "Designing Database Tables & Types", icon: "🗄" },
  { id: 4, label: "Creating Relational Key Connections", icon: "🔗" },
  { id: 5, label: "Writing Fully-Indexed SQL Scripts", icon: "📄" },
  { id: 6, label: "Building Dynamic ER Diagram Layout", icon: "📊" },
  { id: 7, label: "Optimizing Database Performance & Constraints", icon: "✨" },
];

const LOGS = [
  "Initializing SchemaGen AI compiler node...",
  "Loading neural database designer model gemini-3.5-flash...",
  "Tokenizing business requirements and project constraints...",
  "Drafting conceptual schema and entity relationships...",
  "Mapping primary keys and cascading foreign relationships...",
  "Evaluating normalization level (1NF, 2NF, 3NF optimizations)...",
  "Designing indexes for query efficiency on foreign key tables...",
  "Writing execution-ready SQL queries and realistic seed tables...",
  "Constructing production REST API documentation schemas...",
  "Validating SQL syntax against PostgreSQL/MySQL specifications...",
  "Generating responsive ER diagram graph visualization models...",
  "Assembling final architectural design studio workspace...",
];

export default function CinematicLoader({ prompt }: CinematicLoaderProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Animate steps sequentially
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1800); // Sequence steps every 1.8 seconds

    return () => clearInterval(stepInterval);
  }, []);

  // Stream rolling logs at the bottom
  useEffect(() => {
    let logIdx = 0;
    const addLog = () => {
      if (logIdx < LOGS.length) {
        setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${LOGS[logIdx]}`]);
        logIdx++;
      }
    };

    addLog(); // First log immediately
    const logInterval = setInterval(addLog, 1100);

    return () => clearInterval(logInterval);
  }, []);

  // Scroll log container automatically
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div id="loader-container" className="relative min-h-screen bg-[#020617] text-slate-200 bg-carbon-fibre flex flex-col justify-center items-center p-6 select-none font-sans overflow-hidden">
      
      {/* Absolute elegant blue/indigo radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(30,58,138,0.45)_0%,_rgba(2,6,23,1)_70%)] pointer-events-none z-0"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-20"></div>

      <div className="w-full max-w-xl flex flex-col items-center relative z-10">
        
        {/* Glowing Brain / AI Core node */}
        <div className="relative mb-10">
          <div className="absolute -inset-4 rounded-full bg-cyan-400/20 blur-md animate-pulse"></div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-indigo-600 flex items-center justify-center relative shadow-[0_0_20px_rgba(34,211,238,0.4)]"
          >
            <Cpu className="w-7 h-7 text-white" />
          </motion.div>
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-cyan-400 border-2 border-slate-950 animate-ping"></div>
        </div>

        {/* Current task message */}
        <div className="text-center mb-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2 text-white">
            AI Architect is designing...
          </h2>
          <p className="font-mono text-xs text-slate-400 line-clamp-1 max-w-md mx-auto">
            "{prompt}"
          </p>
        </div>

        {/* Unified progress bar */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-8 border border-white/5 relative">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStepIndex + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600"
          ></motion.div>
        </div>

        {/* Cinematic Step Progress List */}
        <div id="loading-steps-list" className="w-full space-y-3.5 mb-8">
          {STEPS.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;
            const isPending = idx > currentStepIndex;

            return (
              <motion.div
                id={`loading-step-${step.id}`}
                key={step.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? "bg-white/[0.04] border-cyan-500/40 shadow-md shadow-cyan-500/5" 
                    : isCompleted
                    ? "bg-white/[0.01] border-white/5 opacity-70"
                    : "bg-transparent border-transparent opacity-30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base leading-none">{step.icon}</span>
                  <span className={`text-xs sm:text-sm font-medium tracking-wide ${isActive ? "text-cyan-400 font-semibold" : "text-slate-300"}`}>
                    {step.label}
                  </span>
                </div>

                <div className="flex items-center">
                  {isCompleted && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-emerald-400" />
                    </motion.div>
                  )}
                  {isActive && (
                    <div className="relative flex items-center justify-center w-5 h-5">
                      <div className="absolute inset-0 border-2 border-cyan-400/25 rounded-full"></div>
                      <div className="absolute inset-0 border-2 border-t-cyan-400 rounded-full animate-spin"></div>
                    </div>
                  )}
                  {isPending && (
                    <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Telemetry log shell / Console logs */}
        <div id="loading-terminal" className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-4 relative font-mono text-[10px] text-slate-400 select-text overflow-hidden shadow-2xl h-36 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[9px] text-cyan-400 tracking-wider font-semibold uppercase">Architect Console Logs</span>
            </div>
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500/40"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/40"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/40"></span>
            </div>
          </div>

          <div ref={logContainerRef} className="flex-grow overflow-y-auto space-y-1.5 pr-2 scrollbar-none">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="leading-relaxed"
                >
                  <span className="text-cyan-500">codegen@aistudio:~$</span> {log}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
