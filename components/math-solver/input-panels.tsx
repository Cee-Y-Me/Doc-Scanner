"use client"
import type { MathMode, CalculusOperation, ExtractedMathContent } from "./types"
import { Button } from "@/components/ui/button"
import { Play, RotateCcw, BookOpen } from "lucide-react"
import { ImageUpload } from "./image-upload"

interface InputPanelProps {
  mode: MathMode
  // Equation mode
  equationInput?: string
  setEquationInput?: (v: string) => void
  // Sequence mode
  sequenceInput?: string
  setSequenceInput?: (v: string) => void
  // Function mode
  functionInput?: string
  setFunctionInput?: (v: string) => void
  // Calculus mode
  calculusInput?: string
  setCalculusInput?: (v: string) => void
  calculusOperation?: CalculusOperation
  setCalculusOperation?: (v: CalculusOperation) => void
  graphInput?: string
  setGraphInput?: (v: string) => void
  // Common
  detailedMode: boolean
  setDetailedMode: (v: boolean) => void
  isAnimating: boolean
  onSolve: () => void
  onReset: () => void
  setMode: (mode: MathMode) => void
}

export const InputPanel = ({
  mode,
  equationInput,
  setEquationInput,
  sequenceInput,
  setSequenceInput,
  functionInput,
  setFunctionInput,
  calculusInput,
  setCalculusInput,
  calculusOperation,
  setCalculusOperation,
  graphInput,
  setGraphInput,
  detailedMode,
  setDetailedMode,
  isAnimating,
  onSolve,
  onReset,
  setMode,
}: InputPanelProps) => {
  const getPlaceholder = () => {
    switch (mode) {
      case "equation":
        return "e.g., 2x + 5 = 13, x² - 4x + 3 = 0, |2x - 3| = 5"
      case "sequence":
        return "e.g., 5, 7, 9, ..., 93 or 2, 6, 18, ..."
      case "function":
        return "e.g., 2x + 3, x² - 4x + 1, 4/(x-2) + 3"
      case "calculus":
        return "e.g., 3x^2 + 2x - 5"
      case "graph":
        return "e.g., f(x) = 2x + 1; g(x) = x² - 3"
      default:
        return ""
    }
  }

  const getExamples = () => {
    switch (mode) {
      case "equation":
        return ["2x + 5 = 13", "x² - 4x + 3 = 0", "2^(x+1) = 16", "|3x - 6| = 9", "log₂(x) = 4"]
      case "sequence":
        return ["5, 7, 9, ..., 93", "2, 6, 18, ...", "3, 6, 12, 24, ..."]
      case "function":
        return ["2x + 3", "x² - 4x + 1", "4/(x-2) + 3"]
      case "calculus":
        return ["3x^2 + 2x - 5", "x^3 - 2x^2 + x", "5x^4 - 3x + 1"]
      case "graph":
        return ["f(x) = 2x + 1; g(x) = x² - 3", "y = x; y = 4 - x²", "f(x) = x²; g(x) = 2x"]
      default:
        return []
    }
  }

  const getValue = () => {
    switch (mode) {
      case "equation":
        return equationInput
      case "sequence":
        return sequenceInput
      case "function":
        return functionInput
      case "calculus":
        return calculusInput
      case "graph":
        return graphInput
      default:
        return ""
    }
  }

  const setValue = (v: string) => {
    switch (mode) {
      case "equation":
        setEquationInput?.(v)
        break
      case "sequence":
        setSequenceInput?.(v)
        break
      case "function":
        setFunctionInput?.(v)
        break
      case "calculus":
        setCalculusInput?.(v)
        break
      case "graph":
        setGraphInput?.(v)
        break
    }
  }

  const getLabel = () => {
    switch (mode) {
      case "equation":
        return "Enter Equation"
      case "sequence":
        return "Enter Sequence"
      case "function":
        return "Enter Function"
      case "calculus":
        return "Enter Function"
      case "graph":
        return "Enter Two Functions"
      default:
        return "Enter Expression"
    }
  }

  const handleExtracted = (content: ExtractedMathContent) => {
    setValue(content.expression)
  }

  return (
    <div className="space-y-4 p-6 bg-card rounded-xl border border-border shadow-sm">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-foreground">{getLabel()}</label>
        <ImageUpload onExtracted={handleExtracted} setMode={setMode} setCalculusOperation={setCalculusOperation} />
      </div>

      {/* Input field */}
      <div>
        <input
          type="text"
          value={getValue()}
          onChange={(e) => setValue(e.target.value)}
          placeholder={getPlaceholder()}
          className="w-full px-4 py-3 text-lg font-mono bg-background border-2 border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
        />
      </div>

      {/* Calculus operation toggle */}
      {mode === "calculus" && calculusOperation && setCalculusOperation && (
        <div className="flex gap-2">
          <button
            onClick={() => setCalculusOperation("derivative")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              calculusOperation === "derivative"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Derivative (f&apos;)
          </button>
          <button
            onClick={() => setCalculusOperation("integral")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              calculusOperation === "integral"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Integral (∫)
          </button>
        </div>
      )}

      {/* Examples */}
      <div>
        <span className="text-xs text-muted-foreground">Examples: </span>
        <div className="flex flex-wrap gap-2 mt-1">
          {getExamples().map((ex, i) => (
            <button
              key={i}
              onClick={() => setValue(ex)}
              className="px-2 py-1 text-xs bg-muted hover:bg-muted/80 rounded text-muted-foreground hover:text-foreground transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={onSolve} disabled={isAnimating} className="flex items-center gap-2">
          <Play className="w-4 h-4" />
          Solve
        </Button>

        <Button onClick={onReset} variant="outline" className="flex items-center gap-2 bg-transparent">
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>

        <button
          onClick={() => setDetailedMode(!detailedMode)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
            detailedMode
              ? "bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          {detailedMode ? "Detailed Mode ON" : "Detailed Mode"}
        </button>
      </div>
    </div>
  )
}
