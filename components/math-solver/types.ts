// Types for the Math Solver

export interface EquationPart {
  text: string
  type: string
  moveFrom?: "left" | "right" | "down" | null
}

export interface Step {
  parts: EquationPart[]
  explanation: string
  whyExplanation?: string
  animationType?: string
}

export interface FunctionData {
  xMin?: number
  xMax?: number
  yMin?: number
  yMax?: number
  verticalAsymptote?: number
  horizontalAsymptote?: number
  plotFunction?: (x: number) => number
  functions?: Array<{
    plotFunction: (x: number) => number
    color: string
    name: string
    label?: string
  }>
  keyPoints?: Array<{
    x: number
    y: number
    label: string
    color?: string
  }>
  vertex?: {
    x: number
    y: number
  }
  label?: string
}

export interface SolverResult {
  steps: Step[]
  solution: number | string | null
  graphData?: FunctionData
}

export type MathMode = "equation" | "sequence" | "function" | "graph" | "calculus"
export type CalculusOperation = "derivative" | "integral"

export interface ExtractedMathContent {
  type: MathMode
  expression: string
  additionalInfo?: string
  diagramDescription?: string
  questionNumber?: string // e.g., "4.1", "6.2"
  context?: string // The main question context/setup
  operation?: CalculusOperation
}

export interface ImageExtractionResult {
  success: boolean
  questions?: ExtractedMathContent[] // Array of all questions found
  rawText?: string
  error?: string
}
