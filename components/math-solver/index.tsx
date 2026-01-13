"use client"

import { useState, useEffect } from "react"
import type { MathMode, Step, FunctionData, CalculusOperation } from "./types"
import { ModeTabs } from "./mode-tabs"
import { InputPanel } from "./input-panels"
import { StepDisplay } from "./step-display"
import { AnimatedGraph } from "./animation-components"
import { solveEquation } from "./solvers/equation-solver"
import { solveSequence } from "./solvers/sequence-solver"
import { analyzeFunction } from "./solvers/function-analyzer"
import { solveCalculus } from "./solvers/calculus-solver"
import { analyzeGraph } from "./solvers/graph-analyzer"
import { CheckCircle } from "lucide-react"

export default function MathSolver() {
  // Mode state
  const [mode, setMode] = useState<MathMode>("equation")

  // Input states
  const [equationInput, setEquationInput] = useState("2x + 5 = 13")
  const [sequenceInput, setSequenceInput] = useState("5, 7, 9, ..., 93")
  const [functionInput, setFunctionInput] = useState("x² - 4x + 3")
  const [calculusInput, setCalculusInput] = useState("3x^2 + 2x - 5")
  const [calculusOperation, setCalculusOperation] = useState<CalculusOperation>("derivative")
  const [graphInput, setGraphInput] = useState("f(x) = 2x + 1; g(x) = x² - 3")

  // Solution states
  const [steps, setSteps] = useState<Step[]>([])
  const [currentStep, setCurrentStep] = useState(-1)
  const [isAnimating, setIsAnimating] = useState(false)
  const [solution, setSolution] = useState<string | number | null>(null)
  const [graphData, setGraphData] = useState<FunctionData | null>(null)

  // UI states
  const [detailedMode, setDetailedMode] = useState(false)
  const [showTypewriter, setShowTypewriter] = useState(false)
  const [expandedExplanation, setExpandedExplanation] = useState<number | null>(null)

  // Animation effect
  useEffect(() => {
    if (isAnimating && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
        setShowTypewriter(true)
      }, 1500)
      return () => clearTimeout(timer)
    } else if (currentStep >= steps.length - 1) {
      setIsAnimating(false)
    }
  }, [isAnimating, currentStep, steps.length])

  const handleSolve = () => {
    try {
      let result

      switch (mode) {
        case "equation":
          result = solveEquation(equationInput, detailedMode)
          break
        case "sequence":
          result = solveSequence(sequenceInput, detailedMode)
          break
        case "function":
          result = analyzeFunction(functionInput, detailedMode)
          break
        case "calculus":
          result = solveCalculus(calculusInput, calculusOperation, detailedMode)
          break
        case "graph":
          result = analyzeGraph(graphInput, detailedMode)
          break
        default:
          throw new Error("Unknown mode")
      }

      setSteps(result.steps)
      setSolution(result.solution)
      setGraphData(result.graphData || null)
      setCurrentStep(0)
      setIsAnimating(true)
      setShowTypewriter(true)
      setExpandedExplanation(null)
    } catch (error) {
      alert(`Could not solve. Please check the format. Error: ${error}`)
    }
  }

  const handleReset = () => {
    setSteps([])
    setCurrentStep(-1)
    setIsAnimating(false)
    setSolution(null)
    setGraphData(null)
    setShowTypewriter(false)
    setExpandedExplanation(null)
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Math Problem Solver</h1>
          <p className="text-muted-foreground">Step-by-step solutions with animated explanations</p>
        </div>

        {/* Mode Tabs */}
        <ModeTabs currentMode={mode} setMode={setMode} />

        {/* Input Panel - Added setMode prop for image extraction */}
        <InputPanel
          mode={mode}
          setMode={setMode}
          equationInput={equationInput}
          setEquationInput={setEquationInput}
          sequenceInput={sequenceInput}
          setSequenceInput={setSequenceInput}
          functionInput={functionInput}
          setFunctionInput={setFunctionInput}
          calculusInput={calculusInput}
          setCalculusInput={setCalculusInput}
          calculusOperation={calculusOperation}
          setCalculusOperation={setCalculusOperation}
          graphInput={graphInput}
          setGraphInput={setGraphInput}
          detailedMode={detailedMode}
          setDetailedMode={setDetailedMode}
          isAnimating={isAnimating}
          onSolve={handleSolve}
          onReset={handleReset}
        />

        {/* Steps Display */}
        {steps.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
              Solution Steps
              {!isAnimating && currentStep === steps.length - 1 && <CheckCircle className="w-5 h-5 text-green-500" />}
            </h2>

            <StepDisplay
              steps={steps}
              currentStep={currentStep}
              showTypewriter={showTypewriter}
              expandedExplanation={expandedExplanation}
              setExpandedExplanation={setExpandedExplanation}
            />
          </div>
        )}

        {/* Graph Display */}
        {graphData && !isAnimating && currentStep === steps.length - 1 && (
          <AnimatedGraph functionData={graphData} animate={true} />
        )}

        {/* Final Solution */}
        {solution !== null && !isAnimating && currentStep === steps.length - 1 && (
          <div className="p-6 bg-green-50 dark:bg-green-950/30 border-2 border-green-200 dark:border-green-800 rounded-xl text-center">
            <div className="text-sm text-green-600 dark:text-green-400 font-medium mb-1">Final Answer</div>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">{solution}</div>
          </div>
        )}
      </div>
    </div>
  )
}
