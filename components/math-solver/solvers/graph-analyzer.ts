import type { Step, SolverResult, FunctionData } from "../types"

// Analyze two functions and find intersection points
export const analyzeGraphIntersection = (input: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []

  // Parse input like "f(x) = 2x + 1; g(x) = x² - 3" or "y = 2x + 1, y = x² - 3"
  const parts = input.split(/[;,]/).map((s) => s.trim())

  if (parts.length < 2) {
    throw new Error("Please enter two functions separated by ; or ,")
  }

  // Extract function expressions
  const f1Match = parts[0].match(/[=:]\s*(.+)$/)
  const f2Match = parts[1].match(/[=:]\s*(.+)$/)

  const f1Expr = f1Match ? f1Match[1].trim() : parts[0]
  const f2Expr = f2Match ? f2Match[1].trim() : parts[1]

  steps.push({
    parts: [
      { text: "f(x) = ", type: "variable" },
      { text: f1Expr, type: "formula" },
    ],
    explanation: "First function",
    whyExplanation: "We'll graph this function and find where it intersects with the second.",
    animationType: "fadeIn",
  })

  steps.push({
    parts: [
      { text: "g(x) = ", type: "variable" },
      { text: f2Expr, type: "formula" },
    ],
    explanation: "Second function",
    animationType: "fadeIn",
  })

  // Create evaluation functions
  const evalF1 = createEvaluator(f1Expr)
  const evalF2 = createEvaluator(f2Expr)

  // Find intersection points numerically
  const intersections: { x: number; y: number }[] = []

  for (let x = -10; x <= 10; x += 0.01) {
    const y1 = evalF1(x)
    const y2 = evalF2(x)
    const y1Next = evalF1(x + 0.01)
    const y2Next = evalF2(x + 0.01)

    // Check for sign change in difference
    const diff = y1 - y2
    const diffNext = y1Next - y2Next

    if (!isNaN(diff) && !isNaN(diffNext) && diff * diffNext < 0) {
      // Refine with bisection
      let lo = x
      let hi = x + 0.01
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2
        const diffMid = evalF1(mid) - evalF2(mid)
        if (diff * diffMid < 0) {
          hi = mid
        } else {
          lo = mid
        }
      }
      const xInt = (lo + hi) / 2
      const yInt = evalF1(xInt)

      // Avoid duplicates
      const isDuplicate = intersections.some((p) => Math.abs(p.x - xInt) < 0.1)
      if (!isDuplicate && !isNaN(yInt)) {
        intersections.push({ x: xInt, y: yInt })
      }
    }
  }

  steps.push({
    parts: [{ text: "Setting f(x) = g(x) to find intersections", type: "formula", moveFrom: "down" }],
    explanation: "Find where the two functions meet",
    whyExplanation: "Intersection points are where both functions have the same value for the same x.",
    animationType: "formula",
  })

  if (intersections.length === 0) {
    steps.push({
      parts: [{ text: "No intersection points found in [-10, 10]", type: "solution" }],
      explanation: "The functions don't intersect in this range",
      animationType: "solution",
    })
  } else {
    for (let i = 0; i < intersections.length; i++) {
      const p = intersections[i]
      steps.push({
        parts: [
          { text: `Point ${i + 1}: `, type: "variable" },
          { text: `(${p.x.toFixed(3)}, ${p.y.toFixed(3)})`, type: "solution", moveFrom: "right" },
        ],
        explanation: `Intersection point ${i + 1}`,
        whyExplanation: `At x = ${p.x.toFixed(3)}, both f(x) and g(x) equal ${p.y.toFixed(3)}`,
        animationType: "solution",
      })
    }
  }

  const graphData: FunctionData = {
    xMin: -10,
    xMax: 10,
    yMin: -10,
    yMax: 10,
    functions: [
      { plotFunction: evalF1, color: "#3b82f6", name: "f", label: `f(x) = ${f1Expr}` },
      { plotFunction: evalF2, color: "#10b981", name: "g", label: `g(x) = ${f2Expr}` },
    ],
    keyPoints: intersections.map((p, i) => ({
      x: p.x,
      y: p.y,
      label: `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`,
      color: "#f59e0b",
    })),
  }

  const solutionStr =
    intersections.length === 0
      ? "No intersections"
      : intersections.map((p) => `(${p.x.toFixed(3)}, ${p.y.toFixed(3)})`).join(", ")

  return { steps, solution: solutionStr, graphData }
}

// Helper to create an evaluator function from an expression
function createEvaluator(expr: string): (x: number) => number {
  // Normalize the expression
  const normalized = expr
    .replace(/x²/g, "x^2")
    .replace(/\^/g, "**")
    .replace(/(\d)x/g, "$1*x")
    .replace(/x(\d)/g, "x*$1")
    .replace(/\)x/g, ")*x")
    .replace(/x\(/g, "x*(")

  return (x: number) => {
    try {
      // Safe evaluation using Function constructor
      const fn = new Function("x", `return ${normalized}`)
      return fn(x)
    } catch {
      return Number.NaN
    }
  }
}

// Main graph analyzer
export const analyzeGraph = (input: string, detailedMode: boolean): SolverResult => {
  return analyzeGraphIntersection(input, detailedMode)
}
