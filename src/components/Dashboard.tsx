import React from "react";
import { motion } from "motion/react";
import { 
  ProjectSchema 
} from "../types";
import { 
  Database, Sparkles, Plus, Trash2, ArrowRight, Layers, FileCode,
  ShieldCheck, TrendingUp, History, ExternalLink 
} from "lucide-react";

interface DashboardProps {
  history: ProjectSchema[];
  onSelectProject: (project: ProjectSchema) => void;
  onDeleteProject: (id: string) => void;
  onNavigateToNewProject: () => void;
}

export default function Dashboard({
  history,
  onSelectProject,
  onDeleteProject,
  onNavigateToNewProject
}: DashboardProps) {
  
  // Calculate total statistics across generated schemas
  const totalProjects = history.length;
  const totalTables = history.reduce((acc, curr) => acc + (curr.tables?.length || 0), 0);
  const totalSqlLines = history.reduce((acc, curr) => acc + (curr.sqlScript?.split("\n").length || 0), 0);
  const totalRelationships = history.reduce((acc, curr) => acc + (curr.relationships?.length || 0), 0);
  const totalInsights = history.reduce((acc, curr) => acc + (curr.insights?.length || 0), 0);

  return (
    <div id="dashboard-container" className="relative min-h-screen bg-[#020617] text-slate-200 bg-carbon-fibre overflow-y-auto px-6 py-10 flex flex-col justify-between font-sans">
      
      {/* Absolute elegant blue/indigo radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(30,58,138,0.35)_0%,_rgba(2,6,23,1)_70%)] pointer-events-none z-0"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-20"></div>

      {/* Container wrapper */}
      <div className="w-full max-w-6xl mx-auto space-y-10 flex-grow relative z-10">
        
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-xs text-indigo-400 font-mono tracking-wide mb-3">
              <History className="w-3.5 h-3.5 animate-pulse-subtle" />
              Developer Administration Panel
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">
              Studio Management Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Analyze, review, and manage your AI-designed database architectures.
            </p>
          </div>

          <button
            id="dash-new-project-btn"
            onClick={onNavigateToNewProject}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            New Database
          </button>
        </div>

        {/* STATS GLASS CARDS GRID */}
        <div id="dashboard-stats" className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Architectures Designed", value: totalProjects, icon: Database, color: "from-cyan-500/10 to-cyan-500/5", border: "border-cyan-500/20", text: "text-cyan-400" },
            { label: "Database Entities", value: totalTables, icon: Layers, color: "from-indigo-500/10 to-indigo-500/5", border: "border-indigo-500/20", text: "text-indigo-400" },
            { label: "Active Codebases (SQL)", value: `${totalSqlLines} lines`, icon: FileCode, color: "from-emerald-500/10 to-emerald-500/5", border: "border-emerald-500/20", text: "text-emerald-400" },
            { label: "Entity Relationships", value: totalRelationships, icon: ArrowRight, color: "from-amber-500/10 to-amber-500/5", border: "border-amber-500/20", text: "text-amber-400" },
            { label: "AI Suggestions", value: totalInsights, icon: Sparkles, color: "from-rose-500/10 to-rose-500/5", border: "border-rose-500/20", text: "text-rose-400" }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                id={`stat-card-${i}`}
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`p-5 rounded-xl border bg-slate-950/40 backdrop-blur-md flex flex-col justify-between h-32 ${stat.border}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-medium text-slate-400 tracking-wide uppercase max-w-[100px] leading-tight">
                    {stat.label}
                  </span>
                  <div className={`p-1.5 rounded bg-gradient-to-br ${stat.color} ${stat.text}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white mt-4">
                  {stat.value}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MAIN BODY: History timelines */}
        <div id="dashboard-recent-activity" className="grid grid-cols-1 gap-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <History className="w-5 h-5 text-cyan-400" />
                Laboratory Activity Ledger
              </h2>
              <span className="font-mono text-[10px] text-slate-500">
                LATEST SYSTEM ENTRIES
              </span>
            </div>

            <div className="space-y-4">
              {history.map((project, idx) => (
                <motion.div
                  id={`dashboard-project-row-${project.id}`}
                  key={project.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="p-4 rounded-xl border border-white/10 bg-slate-900/20 hover:bg-slate-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group transition-all"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-white font-display group-hover:text-cyan-400 transition-colors duration-200">
                        {project.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[8px] font-mono font-bold text-cyan-400">
                        {project.tables?.length || 0} Tables
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 truncate max-w-lg">
                      {project.prompt}
                    </p>
                    <div className="flex items-center gap-4 text-[9px] text-slate-500 font-mono mt-2">
                      <span>CREATED: {new Date(project.createdAt).toLocaleString()}</span>
                      <span>•</span>
                      <span>CARDINALITY: {project.relationships?.length || 0} Links</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      id={`dash-open-btn-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      Studio
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    
                    <button
                      id={`dash-delete-btn-${project.id}`}
                      onClick={() => onDeleteProject(project.id)}
                      className="p-2 rounded-lg border border-white/5 hover:border-red-500/30 text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                      title="Discard Design"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}

              {history.length === 0 && (
                <div className="text-center py-16 space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-white/5 text-slate-400">
                    <Database className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white font-display">No Architectures Generated Yet</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 leading-relaxed">
                      Transform your first product concept into a robust relational database schema with SchemaGen AI.
                    </p>
                  </div>
                  <button
                    id="dash-create-first-btn"
                    onClick={onNavigateToNewProject}
                    className="mt-4 px-4 py-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer glow-cyan"
                  >
                    Create Your First Database
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer id="dashboard-footer" className="w-full max-w-6xl mx-auto border-t border-white/10 pt-6 mt-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <div className="font-mono text-[10px] text-slate-500">
          © 2026 SchemaGen AI Laboratory.
        </div>
        <div className="font-mono text-[10px] text-slate-500">
          SECURE STORAGE ENGINE (LOCAL ONLY)
        </div>
      </footer>
    </div>
  );
}
