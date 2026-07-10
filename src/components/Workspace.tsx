import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import confetti from "canvas-confetti";
import { 
  ProjectSchema, ActiveTabType, Column, Table, Relationship, ApiEndpoint, DatabaseInsight 
} from "../types";
import { 
  Database, Sparkles, Code, Play, ArrowRight, Layers, FileCode,
  ShieldCheck, TrendingUp, Info, Copy, Check, Download, Maximize2,
  Minimize2, Trash2, Sliders, RefreshCw, ZoomIn, ZoomOut, Move,
  ChevronRight, ArrowLeftRight
} from "lucide-react";

interface WorkspaceProps {
  project: ProjectSchema;
  history: ProjectSchema[];
  onRefine: (instruction: string) => Promise<void>;
  onBackToLanding: () => void;
  onSelectHistoryProject: (project: ProjectSchema) => void;
  onDeleteProject: (id: string) => void;
  isRefining: boolean;
}

export default function Workspace({
  project,
  history,
  onRefine,
  onBackToLanding,
  onSelectHistoryProject,
  onDeleteProject,
  isRefining
}: WorkspaceProps) {
  const [activeTab, setActiveTab] = useState<ActiveTabType>("er");
  const [refineInput, setRefineInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [isFullscreenSql, setIsFullscreenSql] = useState(false);
  const [expandedTable, setExpandedTable] = useState<string | null>(null);
  const [expandedApi, setExpandedApi] = useState<string | null>(null);

  // ER Diagram Positions and Interaction States
  const [positions, setPositions] = useState<{ [key: string]: { x: number; y: number } }>({});
  const [draggingTable, setDraggingTable] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(0.85);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [isPanningCanvas, setIsPanningCanvas] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto-arrange tables on load or project change
  useEffect(() => {
    if (!project || !project.tables) return;
    
    const count = project.tables.length;
    const computedPositions: { [key: string]: { x: number; y: number } } = {};
    
    project.tables.forEach((table, idx) => {
      // Circle layout with dynamic radius depending on table count
      const angle = (idx / count) * 2 * Math.PI;
      const radius = Math.max(160, count * 35);
      computedPositions[table.name] = {
        x: 320 + Math.cos(angle) * radius,
        y: 220 + Math.sin(angle) * radius
      };
    });
    
    setPositions(computedPositions);
    
    // Throw confetti for a job well done!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#00f0ff", "#1d4ed8", "#7c3aed", "#10b981"]
    });
  }, [project.id]);

  // SQL syntax highlighting function
  const highlightSQL = (sql: string) => {
    if (!sql) return "";
    const keywords = /\b(CREATE TABLE|ALTER TABLE|PRIMARY KEY|FOREIGN KEY|REFERENCES|SERIAL|UUID|VARCHAR|INTEGER|NUMERIC|TIMESTAMP|DATE|BOOLEAN|NOT NULL|UNIQUE|DEFAULT|CHECK|SELECT|INSERT INTO|VALUES|ON DELETE CASCADE|ON UPDATE CASCADE|ADD CONSTRAINT|INDEX|ON|WITH TIME ZONE)\b/gi;
    const comments = /(\-\-.*)/g;
    const strings = /('(.*?)')/g;
    
    let html = sql
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
      
    html = html.replace(comments, '<span class="text-neutral-500 font-normal">$1</span>');
    html = html.replace(strings, '<span class="text-emerald-400">$1</span>');
    html = html.replace(keywords, '<span class="text-cyan-400 font-semibold">$1</span>');
    
    return <code className="font-mono text-xs text-white/90 leading-relaxed block" dangerouslySetInnerHTML={{ __html: html }} />;
  };

  // Drag and drop mechanics for tables inside ER Canvas
  const handleTableMouseDown = (tableName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDraggingTable(tableName);
    const pos = positions[tableName] || { x: 0, y: 0 };
    setDragStart({
      x: e.clientX - pos.x,
      y: e.clientY - pos.y
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (draggingTable) return;
    setIsPanningCanvas(true);
    setPanStart({
      x: e.clientX - pan.x,
      y: e.clientY - pan.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingTable) {
      setPositions((prev) => ({
        ...prev,
        [draggingTable]: {
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y
        }
      }));
    } else if (isPanningCanvas) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setDraggingTable(null);
    setIsPanningCanvas(false);
  };

  // Copy SQL script to clipboard
  const handleCopySql = () => {
    navigator.clipboard.writeText(project.sqlScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download SQL as file
  const handleDownloadSql = () => {
    const element = document.createElement("a");
    const file = new Blob([project.sqlScript], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${project.name.toLowerCase().replace(/\s+/g, "_")}_schema.sql`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refineInput.trim() && !isRefining) {
      onRefine(refineInput);
      setRefineInput("");
    }
  };

  const handleQuickAction = (action: string) => {
    if (!isRefining) {
      onRefine(action);
    }
  };

  return (
    <div id="workspace-container" className="relative min-h-screen bg-[#020617] text-slate-200 bg-carbon-fibre flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Absolute elegant blue/indigo radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(30,58,138,0.35)_0%,_rgba(2,6,23,1)_70%)] pointer-events-none z-0"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-20"></div>

      {/* Header Panel */}
      <header id="workspace-header" className="relative z-20 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            id="back-home-btn"
            onClick={onBackToLanding}
            className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Return to Laboratory Entry"
          >
            <ArrowLeftRight className="w-4 h-4 rotate-180" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="relative p-1.5 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <Database className="w-5 h-5 text-white" />
              <div className="absolute -inset-0.5 rounded-lg bg-cyan-400 opacity-20 blur-sm"></div>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                {project.name}
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-[9px] text-cyan-400 border border-cyan-500/25 font-mono">
                  Schema Active
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono font-medium tracking-wide truncate max-w-sm sm:max-w-md">
                PROMPT: {project.prompt}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            id="export-schema-btn"
            onClick={handleDownloadSql}
            className="px-4 py-2 rounded-full border border-cyan-500/25 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm glow-cyan"
          >
            <Download className="w-3.5 h-3.5" />
            Export Schema (.sql)
          </button>
        </div>
      </header>

      {/* Main Studio Body */}
      <div id="studio-body" className="flex-grow flex flex-col md:flex-row overflow-hidden relative">
        
        {/* LEFT PANEL: Schema Refinement and History */}
        <aside id="left-studio-panel" className="w-full md:w-80 border-r border-white/5 bg-slate-950/40 backdrop-blur-md flex flex-col justify-between shrink-0 overflow-y-auto relative z-10">
          
          {/* Section: Refinement Hub */}
          <div className="p-5 border-b border-white/5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI Design Partner
            </div>

            <form onSubmit={handleRefineSubmit} className="space-y-3">
              <div className="relative">
                <textarea
                  id="refinement-input"
                  rows={4}
                  placeholder="Tell the AI to refine or extend the schema, e.g., 'Add a table for notification logs' or 'Add dynamic roles hierarchy'..."
                  value={refineInput}
                  onChange={(e) => setRefineInput(e.target.value)}
                  disabled={isRefining}
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl p-3 text-xs text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all font-sans resize-none"
                />
                {isRefining && (
                  <div className="absolute inset-0 bg-slate-950/80 rounded-2xl flex items-center justify-center">
                    <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Refactoring schema...
                    </div>
                  </div>
                )}
              </div>

              <button
                id="refine-submit-btn"
                type="submit"
                disabled={!refineInput.trim() || isRefining}
                className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                  refineInput.trim() && !isRefining
                    ? "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-md shadow-cyan-500/10"
                    : "bg-white/5 text-slate-500 cursor-not-allowed"
                }`}
              >
                Refine Database
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick Actions Panel */}
            <div className="mt-5">
              <div className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mb-2.5">Quick Optimization Prompts</div>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  id="qa-audit-cols"
                  onClick={() => handleQuickAction("Add standard audit columns (created_at, updated_at, is_deleted) to all tables.")}
                  disabled={isRefining}
                  className="p-2.5 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-cyan-500/50 text-[10px] text-slate-200 font-medium transition-all text-left truncate cursor-pointer"
                >
                  ⚡ Audit Columns
                </button>
                <button 
                  id="qa-indexes"
                  onClick={() => handleQuickAction("Add foreign key indexes and unique composite constraints to optimize reading queries.")}
                  disabled={isRefining}
                  className="p-2.5 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-indigo-500/50 text-[10px] text-slate-200 font-medium transition-all text-left truncate cursor-pointer"
                >
                  ⚡ Composite Indexes
                </button>
                <button 
                  id="qa-normalize"
                  onClick={() => handleQuickAction("Examine tables and fully normalize potential duplicate strings to separate reference catalog/lookup tables.")}
                  disabled={isRefining}
                  className="p-2.5 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-emerald-500/50 text-[10px] text-slate-200 font-medium transition-all text-left truncate cursor-pointer"
                >
                  ⚡ Deep Normalize
                </button>
                <button 
                  id="qa-security"
                  onClick={() => handleQuickAction("Enhance tables structure with a strict audit logging table and soft deletes toggle status.")}
                  disabled={isRefining}
                  className="p-2.5 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-amber-500/50 text-[10px] text-slate-200 font-medium transition-all text-left truncate cursor-pointer"
                >
                  ⚡ Security Log Table
                </button>
              </div>
            </div>
          </div>

          {/* Section: History Sidebar */}
          <div className="p-5 flex-grow flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-400 uppercase tracking-widest mb-3.5">
                <Sliders className="w-4 h-4 text-neutral-400" />
                SaaS Project Lab ({history.length})
              </div>

              <div id="history-items-list" className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {history.map((hProject) => (
                  <div
                    id={`history-item-${hProject.id}`}
                    key={hProject.id}
                    className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 group transition-all cursor-pointer ${
                      hProject.id === project.id
                        ? "bg-cyan-500/5 border-cyan-500/30"
                        : "bg-transparent border-white/5 hover:bg-white/[0.02]"
                    }`}
                  >
                    <div 
                      onClick={() => onSelectHistoryProject(hProject)}
                      className="flex-grow min-w-0"
                    >
                      <h4 className={`text-xs font-semibold truncate ${hProject.id === project.id ? "text-cyan-400" : "text-white"}`}>
                        {hProject.name}
                      </h4>
                      <p className="text-[9px] text-neutral-500 font-mono mt-0.5">
                        {new Date(hProject.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      id={`delete-project-btn-${hProject.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteProject(hProject.id);
                      }}
                      className="p-1 rounded text-neutral-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      title="Discard Design"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                {history.length === 0 && (
                  <div className="text-center py-6 text-neutral-500 font-mono text-[10px]">
                    No saved projects in this session.
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-4 font-mono text-[9px] text-neutral-600 flex items-center justify-between">
              <span>SANDBOX HOST : LOCAL</span>
              <span>SECURE COMPLIANT</span>
            </div>
          </div>

        </aside>

        {/* RIGHT PANEL: Studio Views & Interactive Tabs */}
        <main id="right-studio-panel" className="flex-grow flex flex-col justify-between overflow-hidden relative bg-[#020617] z-10">
          
          {/* Glass Navigation Tabs Bar */}
          <div className="px-6 py-2 border-b border-white/5 bg-slate-950/40 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 relative z-20">
            <nav id="workspace-tabs-nav" className="flex gap-1.5 py-1">
              {[
                { id: "er", label: "Workspace Diagram", icon: ArrowLeftRight },
                { id: "tables", label: "Database Tables", icon: Layers },
                { id: "sql", label: "SQL Generator", icon: FileCode },
                { id: "api", label: "REST API Specs", icon: Code },
                { id: "insights", label: "Database Insights", icon: TrendingUp },
                { id: "docs", label: "Documentation", icon: ShieldCheck }
              ].map((t) => {
                const Icon = t.icon;
                const isSelected = activeTab === t.id;
                return (
                  <button
                    id={`tab-btn-${t.id}`}
                    key={t.id}
                    onClick={() => {
                      setActiveTab(t.id as ActiveTabType);
                      if (t.id !== "sql") setIsFullscreenSql(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-cyan-500/15 to-indigo-600/15 text-cyan-400 border border-cyan-500/25 shadow-sm glow-cyan"
                        : "text-slate-400 hover:text-white border border-transparent"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </nav>

            <div className="font-mono text-[10px] text-slate-500 flex items-center gap-1">
              <span className="text-cyan-400">⌘S</span> Auto-Saved
            </div>
          </div>

          {/* Active View Container */}
          <div className="flex-grow overflow-auto relative">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: INTERACTIVE ER DIAGRAM CANVAS */}
              {activeTab === "er" && (
                <motion.div
                  id="tab-view-er"
                  key="er"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 select-none overflow-hidden bg-[#020617] bg-carbon-fibre"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseDown={handleCanvasMouseDown}
                >
                  {/* Subtle inner radial gradient for ER canvas to make the center tables pop */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.06)_0%,_transparent_75%)] pointer-events-none z-0"></div>
                  {/* Canvas Grid Layout */}
                  <div 
                    className="absolute inset-0 bg-grid-laboratory"
                    style={{
                      transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                      transformOrigin: "0 0",
                      transition: draggingTable ? "none" : "transform 0.1s ease-out"
                    }}
                  >
                    {/* SVG Connector vector lines linking Primary & Foreign Keys */}
                    <svg className="absolute overflow-visible pointer-events-none" style={{ width: "2000px", height: "2000px" }}>
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="24" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#00f0ff" />
                        </marker>
                      </defs>

                      {project.relationships.map((rel, index) => {
                        const fromPos = positions[rel.fromTable];
                        const toPos = positions[rel.toTable];
                        
                        if (!fromPos || !toPos) return null;

                        // Center offsets of simulated 220px wide by 180px high table boxes
                        const fromX = fromPos.x + 110;
                        const fromY = fromPos.y + 70;
                        const toX = toPos.x + 110;
                        const toY = toPos.y + 70;

                        // Calculate Bezier curve midpoint offset for neat vector look
                        const midX = (fromX + toX) / 2;
                        const midY = (fromY + toY) / 2 - 20;

                        return (
                          <g key={index} className="group">
                            {/* Glowing Background Wire */}
                            <path
                              d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
                              fill="none"
                              stroke="rgba(0, 240, 255, 0.1)"
                              strokeWidth="4"
                              className="group-hover:stroke-cyan-500/20 transition-all duration-300"
                            />
                            {/* Glowing Foreground Wire */}
                            <motion.path
                              d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
                              fill="none"
                              stroke="#00f0ff"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                              markerEnd="url(#arrowhead)"
                              animate={{ strokeDashoffset: [0, -20] }}
                              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                            />

                            {/* Floating relationship text card on Hover */}
                            <foreignObject x={midX - 70} y={midY - 15} width="140" height="30" className="overflow-visible pointer-events-auto">
                              <div className="px-2 py-0.5 rounded-full bg-space-black/95 border border-cyan-500/20 shadow-lg text-[8px] font-mono font-medium text-cyan-400 text-center tracking-wide group-hover:border-cyan-400 truncate">
                                {rel.cardinality === "one-to-many" ? "1 ➔ N" : rel.cardinality === "many-to-many" ? "N ➔ M" : "1 ➔ 1"}
                              </div>
                            </foreignObject>
                          </g>
                        );
                      })}
                    </svg>

                    {/* Draggable Tables Nodes */}
                    {project.tables.map((table) => {
                      const pos = positions[table.name] || { x: 50, y: 50 };
                      return (
                        <div
                          id={`er-table-${table.name}`}
                          key={table.name}
                          style={{
                            left: `${pos.x}px`,
                            top: `${pos.y}px`,
                            position: "absolute",
                            width: "220px"
                          }}
                          className={`rounded-xl border bg-slate-900 shadow-2xl transition-all duration-300 select-none ring-1 ring-white/5 ${
                            draggingTable === table.name
                              ? "border-cyan-500 ring-1 ring-cyan-500/50 shadow-cyan-500/20 z-50 scale-[1.02]"
                              : "border-white/10 hover:border-cyan-500/50 hover:shadow-cyan-500/10 z-20"
                          }`}
                        >
                          {/* Table Header / Handle */}
                          <div
                            onMouseDown={(e) => handleTableMouseDown(table.name, e)}
                            className="px-4 py-2.5 rounded-t-xl bg-slate-950/60 border-b border-white/5 flex items-center justify-between cursor-grab active:cursor-grabbing"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                              <span className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-wider truncate">Table: {table.name}</span>
                            </div>
                            <Move className="w-3 h-3 text-slate-500" />
                          </div>

                          {/* Table Column attributes */}
                          <div className="p-3.5 space-y-2">
                            {table.columns.map((col) => (
                              <div id={`er-col-${table.name}-${col.name}`} key={col.name} className="flex items-center justify-between text-[10px] font-mono leading-none">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {col.isPrimaryKey ? (
                                    <span className="text-[9px] text-amber-400 font-bold tracking-tighter shrink-0" title="Primary Key">PK</span>
                                  ) : col.isForeignKey ? (
                                    <span className="text-[9px] text-cyan-400 font-bold tracking-tighter shrink-0" title="Foreign Key">FK</span>
                                  ) : (
                                    <span className="w-1 h-1 rounded-full bg-neutral-600 shrink-0"></span>
                                  )}
                                  <span className={`truncate ${col.isPrimaryKey ? "text-amber-300 font-semibold" : col.isForeignKey ? "text-cyan-300" : "text-neutral-300"}`}>
                                    {col.name}
                                  </span>
                                </div>
                                <span className="text-[9px] text-neutral-500 uppercase font-medium ml-2 shrink-0">{col.type.split("(")[0]}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Canvas HUD Controls overlay */}
                  <div className="absolute bottom-6 right-6 p-2 rounded-xl border border-white/10 bg-slate-950/80 backdrop-blur-md flex items-center gap-2 relative z-20">
                    <button onClick={() => setScale(s => Math.min(2.0, s + 0.1))} className="p-2 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer" title="Zoom In"><ZoomIn className="w-4 h-4" /></button>
                    <button onClick={() => setScale(s => Math.max(0.4, s - 0.1))} className="p-2 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer" title="Zoom Out"><ZoomOut className="w-4 h-4" /></button>
                    <button onClick={() => { setScale(0.85); setPan({ x: 50, y: 50 }); }} className="p-2 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer text-xs font-mono font-medium" title="Recenter View">Reset</button>
                    <div className="h-4 w-px bg-white/10 mx-1"></div>
                    <div className="text-[9px] text-slate-400 font-mono pr-2 flex items-center gap-1.5">
                      <Move className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      Drag nodes to rearrange
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: TRADITIONAL SCHEMA TABLES LIST */}
              {activeTab === "tables" && (
                <motion.div
                  id="tab-view-tables"
                  key="tables"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 space-y-6 max-w-5xl mx-auto"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.tables.map((table) => (
                      <div
                        id={`tables-card-${table.name}`}
                        key={table.name}
                        className={`rounded-xl border bg-slate-950/40 overflow-hidden transition-all duration-300 ${
                          expandedTable === table.name ? "border-cyan-500/40 ring-1 ring-cyan-500/10" : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div 
                          onClick={() => setExpandedTable(expandedTable === table.name ? null : table.name)}
                          className="px-5 py-4 bg-slate-900/10 border-b border-white/5 flex items-center justify-between cursor-pointer hover:bg-slate-900/30 transition-all"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-white font-display flex items-center gap-2">
                              <Database className="w-4 h-4 text-cyan-400" />
                              {table.name}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1 truncate max-w-sm">{table.description}</p>
                          </div>
                          <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedTable === table.name ? "rotate-90 text-cyan-400" : ""}`} />
                        </div>

                        {expandedTable === table.name && (
                          <div className="p-5 space-y-4">
                            <div className="font-mono text-[9px] text-slate-500 uppercase tracking-wider border-b border-white/5 pb-2">Entity Structure Specs</div>
                            <div className="space-y-3">
                              {table.columns.map((col) => (
                                <div id={`tables-col-${table.name}-${col.name}`} key={col.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 p-2.5 rounded-lg border border-white/10 bg-slate-900/30 hover:bg-slate-900/60">
                                  <div className="flex items-center gap-2">
                                    {col.isPrimaryKey ? (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 text-[8px] font-bold border border-amber-400/20">PK</span>
                                    ) : col.isForeignKey ? (
                                      <span className="px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-400 text-[8px] font-bold border border-cyan-400/20">FK</span>
                                    ) : null}
                                    <span className="text-xs font-mono font-medium text-white">{col.name}</span>
                                    <span className="text-[10px] font-mono text-neutral-400">({col.type})</span>
                                  </div>

                                  <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-sans">
                                    {col.constraints.length > 0 && (
                                      <span className="text-[9px] font-mono text-neutral-500 bg-white/5 px-1 rounded">
                                        {col.constraints.join(", ")}
                                      </span>
                                    )}
                                    {col.description && <span className="text-neutral-500 italic max-w-xs truncate">{col.description}</span>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: SQL CODE VIEWER */}
              {activeTab === "sql" && (
                <motion.div
                  id="tab-view-sql"
                  key="sql"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`p-6 ${isFullscreenSql ? "fixed inset-0 z-50 bg-space-black flex flex-col justify-between" : "max-w-4xl mx-auto space-y-4"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-widest">Syntax SQL Script Generator</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id="sql-copy-btn"
                        onClick={handleCopySql}
                        className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-xs font-medium tracking-wide flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <button
                        id="sql-download-btn"
                        onClick={handleDownloadSql}
                        className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-xs font-medium tracking-wide flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                      <button
                        id="sql-fullscreen-btn"
                        onClick={() => setIsFullscreenSql(!isFullscreenSql)}
                        className="p-1.5 rounded border border-white/5 bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer transition-all"
                      >
                        {isFullscreenSql ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className={`rounded-xl border border-white/10 bg-slate-950/80 p-5 overflow-auto relative ${isFullscreenSql ? "flex-grow" : "h-[450px]"}`}>
                    <pre className="outline-none whitespace-pre select-text">
                      {highlightSQL(project.sqlScript)}
                    </pre>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: MOCK REST API GENERATOR */}
              {activeTab === "api" && (
                <motion.div
                  id="tab-view-api"
                  key="api"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 space-y-6 max-w-4xl mx-auto"
                >
                  <div className="space-y-4">
                    {project.apiEndpoints.map((api, index) => {
                      const isExpanded = expandedApi === `${api.method}-${api.path}`;
                      const methodColors = {
                        GET: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                        POST: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
                        PUT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                        DELETE: "bg-rose-500/10 text-rose-400 border-rose-500/20"
                      };

                      return (
                        <div
                          id={`api-endpoint-${index}`}
                          key={index}
                          className={`rounded-xl border bg-glass-dark/40 overflow-hidden transition-all duration-300 ${
                            isExpanded ? "border-cyan-500/30 ring-1 ring-cyan-500/5" : "border-white/5 hover:border-white/10"
                          }`}
                        >
                          {/* Endpoint Summary Header */}
                          <div
                            onClick={() => setExpandedApi(isExpanded ? null : `${api.method}-${api.path}`)}
                            className="px-5 py-4 flex items-center justify-between cursor-pointer"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <span className={`px-2 py-1 rounded text-[10px] font-bold border font-mono tracking-wider ${methodColors[api.method]}`}>
                                {api.method}
                              </span>
                              <span className="font-mono text-xs sm:text-sm text-neutral-200 truncate">{api.path}</span>
                              <span className="text-xs text-neutral-500 hidden sm:inline truncate max-w-sm">{api.description}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${isExpanded ? "rotate-90 text-cyan-400" : ""}`} />
                          </div>

                          {/* Expanded request and response JSON examples */}
                          {isExpanded && (
                            <div className="px-5 pb-5 border-t border-white/5 pt-4 space-y-4">
                              <p className="text-xs text-neutral-400 sm:hidden">{api.description}</p>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {api.requestBody && api.requestBody.trim() !== "" && (
                                  <div>
                                    <div className="font-mono text-[9px] text-slate-500 uppercase mb-2">Request JSON Payload</div>
                                    <pre className="p-3.5 rounded-lg border border-white/10 bg-slate-950 font-mono text-[10px] text-cyan-300 overflow-auto max-h-56 select-text">
                                      {api.requestBody}
                                    </pre>
                                  </div>
                                )}
                                
                                <div className={api.requestBody && api.requestBody.trim() !== "" ? "" : "md:col-span-2"}>
                                  <div className="font-mono text-[9px] text-slate-500 uppercase mb-2">Success Response (200 OK)</div>
                                  <pre className="p-3.5 rounded-lg border border-white/10 bg-slate-950 font-mono text-[10px] text-emerald-400 overflow-auto max-h-56 select-text">
                                    {api.responseBody}
                                  </pre>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 5: OPTIMIZATION INSIGHTS */}
              {activeTab === "insights" && (
                <motion.div
                  id="tab-view-insights"
                  key="insights"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 space-y-6 max-w-4xl mx-auto"
                >
                  <div className="grid grid-cols-1 gap-4">
                    {project.insights.map((insight, idx) => {
                      const impactStyles = {
                        High: "border-rose-500/20 bg-rose-500/5 text-rose-400",
                        Medium: "border-amber-500/20 bg-amber-500/5 text-amber-400",
                        Low: "border-cyan-500/20 bg-cyan-500/5 text-cyan-400"
                      };

                      return (
                        <div
                          id={`insight-card-${idx}`}
                          key={idx}
                          className="p-5 rounded-xl border border-white/10 bg-slate-950/40 flex flex-col sm:flex-row items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-semibold uppercase tracking-wider ${impactStyles[insight.impact]}`}>
                                {insight.impact} IMPACT
                              </span>
                              <span className="font-mono text-[10px] text-slate-500 bg-white/5 px-2 py-0.5 rounded uppercase">
                                {insight.type}
                              </span>
                            </div>
                            <h3 className="text-sm font-semibold text-white font-display">{insight.title}</h3>
                            <p className="text-xs text-slate-400 leading-relaxed select-text">{insight.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 6: DOCUMENTATION */}
              {activeTab === "docs" && (
                <motion.div
                  id="tab-view-docs"
                  key="docs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 max-w-4xl mx-auto"
                >
                  <div className="rounded-xl border border-white/10 bg-slate-950/40 p-6 sm:p-8 select-text">
                    <div className="prose prose-invert prose-xs max-w-none text-slate-300 leading-relaxed font-sans prose-headings:font-display prose-headings:text-white prose-a:text-cyan-400 prose-code:text-cyan-300 prose-code:bg-white/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-slate-950 prose-pre:border prose-pre:border-white/10">
                      <ReactMarkdown>{project.documentation}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>

      </div>
    </div>
  );
}
