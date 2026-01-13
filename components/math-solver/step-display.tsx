"use client"
import type { Step } from "./types"
import { AnimatedEquationPart, Typewriter } from "./animation-components"
import { ChevronDown, ChevronUp, Lightbulb } from "lucide-react"

interface StepDisplayProps {
  steps: Step[]
  currentStep: number
  showTypewriter: boolean
  expandedExplanation: number | null
  setExpandedExplanation: (index: number | null) => void
}

export const StepDisplay = ({
  steps,
  currentStep,
  showTypewriter,
  expandedExplanation,
  setExpandedExplanation,
}: StepDisplayProps) => {
  const getPartColor = (type: string) => {
    switch (type) {
      case "coefficient":
        return "text-blue-600"
      case "variable":
        return "text-emerald-600"
      case "operator":
        return "text-amber-600"
      case "operator-new":
        return "text-purple-600 font-bold"
      case "constant":
        return "text-rose-600"
      case "equals":
        return "text-foreground"
      case "result":
        return "text-cyan-600"
      case "solution":
        return "text-primary font-bold text-2xl"
      case "moving":
        return "text-purple-600"
      case "divisor":
        return "text-orange-600"
      case "formula":
        return "text-indigo-600"
      case "term":
        return "text-teal-600"
      default:
        return "text-foreground"
    }
  }

  return (
    <div className="space-y-4">
      {steps.slice(0, currentStep + 1).map((step, index) => (
        <div
          key={index}
          className={`p-4 rounded-xl border-2 transition-all duration-500 ${
            index === currentStep ? "bg-primary/5 border-primary shadow-lg scale-[1.02]" : "bg-card border-border"
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                index === currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {index + 1}
            </div>

            <div className="flex-1">
              <div className="text-xl font-mono mb-2 flex flex-wrap items-center gap-1">
                {step.parts.map((part, partIndex) => (
                  <AnimatedEquationPart
                    key={partIndex}
                    delay={partIndex * 100}
                    animate={index === currentStep}
                    moveFrom={part.moveFrom}
                  >
                    <span className={getPartColor(part.type)}>{part.text}</span>
                  </AnimatedEquationPart>
                ))}
              </div>

              <div className="text-sm text-muted-foreground">
                {showTypewriter && index === currentStep ? (
                  <Typewriter text={step.explanation} speed={30} />
                ) : (
                  step.explanation
                )}
              </div>

              {step.whyExplanation && (
                <div className="mt-2">
                  <button
                    onClick={() => setExpandedExplanation(expandedExplanation === index ? null : index)}
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span>Why this step?</span>
                    {expandedExplanation === index ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {expandedExplanation === index && (
                    <div className="mt-2 p-3 bg-primary/5 rounded-lg border border-primary/20 text-sm text-foreground animate-in fade-in slide-in-from-top-2 duration-300">
                      {step.whyExplanation}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
