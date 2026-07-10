import { useState, useEffect } from "react";
import { ViewMode, ProjectSchema } from "./types";
import LandingPage from "./components/LandingPage";
import CinematicLoader from "./components/CinematicLoader";
import Workspace from "./components/Workspace";
import Dashboard from "./components/Dashboard";
import { RefreshCw, XCircle } from "lucide-react";

export default function App() {
  const [view, setView] = useState<ViewMode>("landing");
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [currentProject, setCurrentProject] = useState<ProjectSchema | null>(null);
  const [history, setHistory] = useState<ProjectSchema[]>([]);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load project history on startup from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("schemagen_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load history from localStorage:", err);
    }
  }, []);

  // Save history helper
  const saveHistory = (updatedHistory: ProjectSchema[]) => {
    setHistory(updatedHistory);
    try {
      localStorage.setItem("schemagen_history", JSON.stringify(updatedHistory));
    } catch (err) {
      console.error("Failed to save history to localStorage:", err);
    }
  };

  // Generate Database Schema
  const handleGenerate = async (prompt: string) => {
    setCurrentPrompt(prompt);
    setView("loading");
    setError(null);

    // Track minimum cinematic loader run-time for a rich user experience
    const startTime = Date.now();

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate database schema.");
      }

      const schemaData = await response.json();

      // Synthesize clean structure
      const newProject: ProjectSchema = {
        ...schemaData,
        id: Math.random().toString(36).substring(2, 11),
        prompt,
        createdAt: new Date().toISOString(),
      };

      // Guarantee minimum 4 seconds cinematic visualization
      const elapsedTime = Date.now() - startTime;
      const delayNeeded = Math.max(0, 4200 - elapsedTime);

      setTimeout(() => {
        const updatedHistory = [newProject, ...history];
        saveHistory(updatedHistory);
        setCurrentProject(newProject);
        setView("workspace");
      }, delayNeeded);

    } catch (err: any) {
      console.error("Generation Error:", err);
      setError(err.message || "An unexpected error occurred during design compilation.");
      setView("landing");
    }
  };

  // Refine Database Schema (AI Copilot in Workspace)
  const handleRefine = async (instruction: string) => {
    if (!currentProject) return;
    setIsRefining(true);
    setError(null);

    try {
      const response = await fetch("/api/refine", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentSchema: currentProject,
          instruction,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to refine database schema.");
      }

      const refinedSchema = await response.json();

      // Merge identifiers
      const updatedProject: ProjectSchema = {
        ...refinedSchema,
        id: currentProject.id,
        prompt: `${currentProject.prompt} | REFINED: ${instruction}`,
        createdAt: currentProject.createdAt, // Retain original creation time
      };

      // Update in history lists
      const updatedHistory = history.map((proj) =>
        proj.id === currentProject.id ? updatedProject : proj
      );

      saveHistory(updatedHistory);
      setCurrentProject(updatedProject);
    } catch (err: any) {
      console.error("Refinement Error:", err);
      setError(err.message || "Refinement refactoring failed. Please try a different instruction.");
    } finally {
      setIsRefining(false);
    }
  };

  // Discard/Delete design
  const handleDeleteProject = (id: string) => {
    const updatedHistory = history.filter((p) => p.id !== id);
    saveHistory(updatedHistory);

    if (currentProject && currentProject.id === id) {
      setCurrentProject(null);
      setView("landing");
    }
  };

  // Open existing project
  const handleSelectHistoryProject = (project: ProjectSchema) => {
    setCurrentProject(project);
    setView("workspace");
  };

  return (
    <div id="app-root-wrapper" className="min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30 selection:text-white font-sans">
      
      {/* Top Level Toast Notification Banner */}
      {error && (
        <div id="error-toast" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 backdrop-blur-lg p-4 flex items-start gap-3 shadow-2xl">
            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-grow">
              <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">System Exception</h3>
              <p className="text-xs text-rose-300/90 mt-1 leading-relaxed">{error}</p>
            </div>
            <button 
              onClick={() => setError(null)} 
              className="p-1 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold">✕</span>
            </button>
          </div>
        </div>
      )}

      {/* Screen Router */}
      {view === "landing" && (
        <LandingPage
          onGenerate={handleGenerate}
          onNavigateToDashboard={() => setView("dashboard")}
          hasProjects={history.length > 0}
        />
      )}

      {view === "loading" && <CinematicLoader prompt={currentPrompt} />}

      {view === "workspace" && currentProject && (
        <Workspace
          project={currentProject}
          history={history}
          onRefine={handleRefine}
          onBackToLanding={() => setView("landing")}
          onSelectHistoryProject={handleSelectHistoryProject}
          onDeleteProject={handleDeleteProject}
          isRefining={isRefining}
        />
      )}

      {view === "dashboard" && (
        <Dashboard
          history={history}
          onSelectProject={handleSelectHistoryProject}
          onDeleteProject={handleDeleteProject}
          onNavigateToNewProject={() => setView("landing")}
        />
      )}
    </div>
  );
}
