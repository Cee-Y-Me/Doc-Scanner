import type { Step, SolverResult, FunctionData } from "../types"

// Analyze linear function: mx + c
export const analyzeLinear = (expr: string, detailedMode: boolean): SolverResult => {
  const match = expr.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/)
  if (!match) throw new Error("Invalid linear function")

  const m = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
  const c = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0

  const steps: Step[] = [
    {
      parts: [
        { text: "f(x) = ", type: "variable" },
        { text: `${m === 1 ? "" : m === -1 ? "-" : m}x`, type: "coefficient" },
        { text: c >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(c)}`, type: "constant" },
      ],
      explanation: "Linear function in slope-intercept form",
      whyExplanation: "f(x) = mx + c where m is the slope and c is the y-intercept.",
      animationType: "fadeIn",
    },
    {
      parts: [
        { text: "Slope (m) = ", type: "variable" },
        { text: `${m}`, type: "solution", moveFrom: "right" },
      ],
      explanation:
        m > 0
          ? "Positive slope: line rises from left to right"
          : m < 0
            ? "Negative slope: line falls from left to right"
            : "Zero slope: horizontal line",
      animationType: "calculate",
    },
    {
      parts: [
        { text: "Y-intercept = ", type: "variable" },
        { text: `(0, ${c})`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Where the line crosses the y-axis",
      animationType: "calculate",
    },
  ]

  // X-intercept
  if (m !== 0) {
    const xInt = -c / m
    steps.push({
      parts: [
        { text: "X-intercept = ", type: "variable" },
        { text: `(${xInt}, 0)`, type: "solution", moveFrom: "right" },
      ],
      explanation: `Set f(x) = 0: ${m}x + ${c} = 0, so x = ${xInt}`,
      animationType: "calculate",
    })
  }

  const graphData: FunctionData = {
    xMin: -10,
    xMax: 10,
    yMin: -10,
    yMax: 10,
    plotFunction: (x: number) => m * x + c,
    keyPoints: [
      { x: 0, y: c, label: `(0, ${c})`, color: "#10b981" },
      ...(m !== 0 ? [{ x: -c / m, y: 0, label: `(${(-c / m).toFixed(1)}, 0)`, color: "#f59e0b" }] : []),
    ],
    label: `f(x) = ${m}x + ${c}`,
  }

  return { steps, solution: `Slope: ${m}, Y-intercept: ${c}`, graphData }
}

// Analyze quadratic function: ax² + bx + c
export const analyzeQuadratic = (expr: string, detailedMode: boolean): SolverResult => {
  expr = expr.replace(/x²/g, "x^2")

  const x2Match = expr.match(/(-?\d*\.?\d*)x\^2/)
  const xMatch = expr.match(/([+-]\s*\d*\.?\d*)x(?!\^)/)
  const constMatch = expr.match(/([+-]\s*\d+\.?\d*)(?!x)(?!\^)/)

  const a = x2Match
    ? x2Match[1] === "" || x2Match[1] === "+"
      ? 1
      : x2Match[1] === "-"
        ? -1
        : Number.parseFloat(x2Match[1])
    : 1
  const b = xMatch ? Number.parseFloat(xMatch[1].replace(/\s/g, "")) || (xMatch[1].includes("-") ? -1 : 1) : 0
  const c = constMatch ? Number.parseFloat(constMatch[1].replace(/\s/g, "")) : 0

  const steps: Step[] = [
    {
      parts: [
        { text: "f(x) = ", type: "variable" },
        { text: `${a === 1 ? "" : a === -1 ? "-" : a}x²`, type: "coefficient" },
        { text: b >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(b)}x`, type: "term" },
        { text: c >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(c)}`, type: "constant" },
      ],
      explanation: "Quadratic function",
      whyExplanation: `This parabola opens ${a > 0 ? "upward" : "downward"} because a ${a > 0 ? "> 0" : "< 0"}.`,
      animationType: "fadeIn",
    },
  ]

  // Vertex
  const vertexX = -b / (2 * a)
  const vertexY = a * vertexX * vertexX + b * vertexX + c

  steps.push({
    parts: [
      { text: "Vertex x = -b/(2a) = ", type: "variable" },
      { text: `${vertexX.toFixed(2)}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "X-coordinate of vertex (axis of symmetry)",
    animationType: "calculate",
  })

  steps.push({
    parts: [
      { text: "Vertex = ", type: "variable" },
      { text: `(${vertexX.toFixed(2)}, ${vertexY.toFixed(2)})`, type: "solution", moveFrom: "right" },
    ],
    explanation: a > 0 ? "This is the minimum point" : "This is the maximum point",
    animationType: "calculate",
  })

  // Y-intercept
  steps.push({
    parts: [
      { text: "Y-intercept = ", type: "variable" },
      { text: `(0, ${c})`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Where the parabola crosses the y-axis",
    animationType: "calculate",
  })

  // X-intercepts (roots)
  const discriminant = b * b - 4 * a * c
  if (discriminant >= 0) {
    const x1 = (-b + Math.sqrt(discriminant)) / (2 * a)
    const x2 = (-b - Math.sqrt(discriminant)) / (2 * a)

    steps.push({
      parts: [
        { text: "X-intercepts: ", type: "variable" },
        {
          text: discriminant === 0 ? `(${x1.toFixed(2)}, 0)` : `(${x1.toFixed(2)}, 0) and (${x2.toFixed(2)}, 0)`,
          type: "solution",
          moveFrom: "right",
        },
      ],
      explanation: discriminant === 0 ? "One root (touches x-axis)" : "Two roots (crosses x-axis twice)",
      animationType: "calculate",
    })
  } else {
    steps.push({
      parts: [{ text: "No real x-intercepts", type: "solution" }],
      explanation: "Discriminant < 0: parabola doesn't cross x-axis",
      animationType: "calculate",
    })
  }

  const graphData: FunctionData = {
    xMin: vertexX - 5,
    xMax: vertexX + 5,
    yMin: Math.min(vertexY - 5, -2),
    yMax: Math.max(vertexY + 5, 2),
    plotFunction: (x: number) => a * x * x + b * x + c,
    vertex: { x: vertexX, y: vertexY },
    keyPoints: [{ x: 0, y: c, label: `(0, ${c})`, color: "#10b981" }],
    label: `f(x) = ${a}x² + ${b}x + ${c}`,
  }

  return { steps, solution: `Vertex: (${vertexX.toFixed(2)}, ${vertexY.toFixed(2)})`, graphData }
}

// Analyze rational function: a/(x-h) + k
export const analyzeRational = (expr: string, detailedMode: boolean): SolverResult => {
  // Match pattern like 4/(x-3) + 4 or 2/(x+1) - 3
  const match = expr.match(/(-?\d*\.?\d*)\/$$x\s*([+-]\s*\d+\.?\d*)$$\s*([+-]\s*\d+\.?\d*)?/)

  if (!match) throw new Error("Invalid rational function format")

  const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
  const hRaw = match[2].replace(/\s/g, "")
  const h = -Number.parseFloat(hRaw) // x - h means h is negative of what's written
  const k = match[3] ? Number.parseFloat(match[3].replace(/\s/g, "")) : 0

  const steps: Step[] = [
    {
      parts: [
        { text: "f(x) = ", type: "variable" },
        { text: `${a}/(x ${hRaw})`, type: "formula" },
        { text: k >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(k)}`, type: "constant" },
      ],
      explanation: "Rational function (hyperbola)",
      whyExplanation: "This is a transformed reciprocal function with asymptotes.",
      animationType: "fadeIn",
    },
    {
      parts: [
        { text: "Vertical Asymptote: ", type: "variable" },
        { text: `x = ${h}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Function undefined when denominator = 0",
      whyExplanation: `x ${hRaw} = 0, so x = ${h}. The function approaches ±∞ near this line.`,
      animationType: "calculate",
    },
    {
      parts: [
        { text: "Horizontal Asymptote: ", type: "variable" },
        { text: `y = ${k}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "As x → ±∞, f(x) → k",
      whyExplanation: `When x is very large, ${a}/(x${hRaw}) → 0, so f(x) → ${k}`,
      animationType: "calculate",
    },
  ]

  // Y-intercept (if h ≠ 0)
  if (h !== 0) {
    const yInt = a / -h + k
    steps.push({
      parts: [
        { text: "Y-intercept = ", type: "variable" },
        { text: `(0, ${yInt.toFixed(2)})`, type: "solution", moveFrom: "right" },
      ],
      explanation: `f(0) = ${a}/(0${hRaw}) + ${k} = ${yInt.toFixed(2)}`,
      animationType: "calculate",
    })
  }

  const graphData: FunctionData = {
    xMin: h - 8,
    xMax: h + 8,
    yMin: k - 8,
    yMax: k + 8,
    verticalAsymptote: h,
    horizontalAsymptote: k,
    plotFunction: (x: number) => {
      if (Math.abs(x - h) < 0.01) return Number.NaN
      return a / (x - h) + k
    },
    keyPoints: h !== 0 ? [{ x: 0, y: a / -h + k, label: `(0, ${(a / -h + k).toFixed(1)})`, color: "#10b981" }] : [],
    label: `f(x) = ${a}/(x-${h}) + ${k}`,
  }

  return { steps, solution: `VA: x = ${h}, HA: y = ${k}`, graphData }
}

// Main function analyzer
export const analyzeFunction = (expr: string, detailedMode: boolean): SolverResult => {
  // Detect function type
  const hasX2 = expr.includes("x²") || expr.includes("x^2")
  const hasDivision = expr.includes("/")

  if (hasDivision) {
    return analyzeRational(expr, detailedMode)
  } else if (hasX2) {
    return analyzeQuadratic(expr, detailedMode)
  } else {
    return analyzeLinear(expr, detailedMode)
  }
}
