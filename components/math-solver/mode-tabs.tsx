"use client"

import type React from "react"
import type { MathMode } from "./types"
import { Calculator, BarChart3, LineChart, GitBranch, Sigma } from "lucide-react"

interface ModeTabsProps {
  currentMode: MathMode
  setMode: (mode: MathMode) => void
}

const modes: { id: MathMode; label: string; icon: React.ReactNode }[] = [
  { id: "equation", label: "Equations", icon: <Calculator className="w-4 h-4" /> },
  { id: "sequence", label: "Sequences", icon: <BarChart3 className="w-4 h-4" /> },
  { id: "function", label: "Functions", icon: <LineChart className="w-4 h-4" /> },
  { id: "graph", label: "Graph Analysis", icon: <GitBranch className="w-4 h-4" /> },
  { id: "calculus", label: "Calculus", icon: <Sigma className="w-4 h-4" /> },
]

export const ModeTabs = ({ currentMode, setMode }: ModeTabsProps) => {
  return (
    <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-xl">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setMode(mode.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            currentMode === mode.id
              ? "bg-primary text-primary-foreground shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-background"
          }`}
        >
          {mode.icon}
          {mode.label}
        </button>
      ))}
    </div>
  )
}
