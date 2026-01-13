import type { Step, SolverResult, FunctionData } from "../types"

// Parse a polynomial function and return coefficients
const parsePolynomial = (expr: string): Map<number, number> => {
  const coeffs = new Map<number, number>()
  expr = expr.replace(/\s/g, "").replace(/-/g, "+-")

  const terms = expr.split("+").filter((t) => t)

  for (const term of terms) {
    if (term.includes("x^")) {
      const match = term.match(/(-?\d*\.?\d*)x\^(\d+)/)
      if (match) {
        const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
        const power = Number.parseInt(match[2])
        coeffs.set(power, (coeffs.get(power) || 0) + coef)
      }
    } else if (term.includes("x²")) {
      const match = term.match(/(-?\d*\.?\d*)x²/)
      if (match) {
        const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
        coeffs.set(2, (coeffs.get(2) || 0) + coef)
      }
    } else if (term.includes("x")) {
      const match = term.match(/(-?\d*\.?\d*)x/)
      if (match) {
        const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
        coeffs.set(1, (coeffs.get(1) || 0) + coef)
      }
    } else {
      const num = Number.parseFloat(term)
      if (!isNaN(num)) {
        coeffs.set(0, (coeffs.get(0) || 0) + num)
      }
    }
  }

  return coeffs
}

// Format polynomial from coefficients
const formatPolynomial = (coeffs: Map<number, number>): string => {
  const terms: string[] = []
  const powers = Array.from(coeffs.keys()).sort((a, b) => b - a)

  for (const power of powers) {
    const coef = coeffs.get(power)!
    if (coef === 0) continue

    let term = ""
    if (power === 0) {
      term = `${coef}`
    } else if (power === 1) {
      term = coef === 1 ? "x" : coef === -1 ? "-x" : `${coef}x`
    } else {
      term = coef === 1 ? `x^${power}` : coef === -1 ? `-x^${power}` : `${coef}x^${power}`
    }

    if (terms.length > 0 && coef > 0) {
      term = "+" + term
    }
    terms.push(term)
  }

  return terms.join(" ") || "0"
}

// Solve derivative
export const solveDerivative = (expr: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []
  const coeffs = parsePolynomial(expr)

  steps.push({
    parts: [
      { text: "f(x) = ", type: "variable" },
      { text: expr, type: "formula" },
    ],
    explanation: "Original function",
    whyExplanation: "We'll find the derivative using the power rule: d/dx(xⁿ) = nxⁿ⁻¹",
    animationType: "fadeIn",
  })

  steps.push({
    parts: [
      { text: "Power Rule: ", type: "operator" },
      { text: "d/dx(xⁿ) = nxⁿ⁻¹", type: "formula", moveFrom: "down" },
    ],
    explanation: "The power rule for differentiation",
    whyExplanation: "To differentiate xⁿ, multiply by the power and reduce the power by 1.",
    animationType: "formula",
  })

  // Calculate derivative
  const derivCoeffs = new Map<number, number>()

  for (const [power, coef] of coeffs) {
    if (power === 0) continue // Constant term becomes 0
    derivCoeffs.set(power - 1, coef * power)
  }

  if (detailedMode) {
    const powers = Array.from(coeffs.keys()).sort((a, b) => b - a)
    for (const power of powers) {
      const coef = coeffs.get(power)!
      if (coef === 0) continue

      if (power === 0) {
        steps.push({
          parts: [
            { text: `d/dx(${coef})`, type: "formula" },
            { text: " = ", type: "equals" },
            { text: "0", type: "result", moveFrom: "right" },
          ],
          explanation: "Derivative of constant is 0",
          whyExplanation: "Constants don't change, so their rate of change is zero.",
          animationType: "calculate",
        })
      } else {
        const newCoef = coef * power
        const newPower = power - 1
        steps.push({
          parts: [
            { text: `d/dx(${coef === 1 ? "" : coef}x${power > 1 ? `^${power}` : ""})`, type: "formula" },
            { text: " = ", type: "equals" },
            { text: `${power} × ${coef}x^${newPower}`, type: "result" },
            { text: " = ", type: "equals" },
            {
              text: newPower === 0 ? `${newCoef}` : newPower === 1 ? `${newCoef}x` : `${newCoef}x^${newPower}`,
              type: "solution",
              moveFrom: "right",
            },
          ],
          explanation: `Apply power rule to ${coef}x^${power}`,
          whyExplanation: `${power} × ${coef} = ${newCoef}, and the power decreases from ${power} to ${newPower}`,
          animationType: "calculate",
        })
      }
    }
  }

  const derivative = formatPolynomial(derivCoeffs)

  steps.push({
    parts: [
      { text: "f'(x) = ", type: "variable" },
      { text: derivative, type: "solution", moveFrom: "right" },
    ],
    explanation: "Derivative!",
    whyExplanation: `The derivative represents the rate of change of f(x). f'(x) = ${derivative}`,
    animationType: "solution",
  })

  // Create graph data
  const graphData: FunctionData = {
    xMin: -5,
    xMax: 5,
    yMin: -10,
    yMax: 10,
    functions: [
      {
        plotFunction: (x: number) => {
          let y = 0
          for (const [power, coef] of coeffs) {
            y += coef * Math.pow(x, power)
          }
          return y
        },
        color: "#3b82f6",
        name: "f",
        label: "f(x)",
      },
      {
        plotFunction: (x: number) => {
          let y = 0
          for (const [power, coef] of derivCoeffs) {
            y += coef * Math.pow(x, power)
          }
          return y
        },
        color: "#10b981",
        name: "f'",
        label: "f'(x)",
      },
    ],
  }

  return { steps, solution: `f'(x) = ${derivative}`, graphData }
}

// Solve integral
export const solveIntegral = (expr: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []
  const coeffs = parsePolynomial(expr)

  steps.push({
    parts: [
      { text: "∫ ", type: "operator" },
      { text: expr, type: "formula" },
      { text: " dx", type: "operator" },
    ],
    explanation: "Integral to solve",
    whyExplanation: "We'll find the antiderivative using the power rule for integration.",
    animationType: "fadeIn",
  })

  steps.push({
    parts: [
      { text: "Power Rule: ", type: "operator" },
      { text: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C", type: "formula", moveFrom: "down" },
    ],
    explanation: "The power rule for integration",
    whyExplanation: "To integrate xⁿ, increase the power by 1 and divide by the new power.",
    animationType: "formula",
  })

  // Calculate integral
  const integralCoeffs = new Map<number, number>()

  for (const [power, coef] of coeffs) {
    const newPower = power + 1
    integralCoeffs.set(newPower, coef / newPower)
  }

  if (detailedMode) {
    const powers = Array.from(coeffs.keys()).sort((a, b) => b - a)
    for (const power of powers) {
      const coef = coeffs.get(power)!
      if (coef === 0) continue

      const newPower = power + 1
      const newCoef = coef / newPower

      steps.push({
        parts: [
          {
            text: `∫${coef === 1 ? "" : coef}x${power > 0 ? (power === 1 ? "" : `^${power}`) : "^0"} dx`,
            type: "formula",
          },
          { text: " = ", type: "equals" },
          { text: `${coef}x^${newPower}/${newPower}`, type: "result" },
          { text: " = ", type: "equals" },
          { text: `${newCoef === 1 ? "" : newCoef.toFixed(2)}x^${newPower}`, type: "solution", moveFrom: "right" },
        ],
        explanation: `Integrate ${coef}x^${power}`,
        whyExplanation: `Power increases from ${power} to ${newPower}, coefficient becomes ${coef}/${newPower} = ${newCoef.toFixed(2)}`,
        animationType: "calculate",
      })
    }
  }

  const integral = formatPolynomial(integralCoeffs) + " + C"

  steps.push({
    parts: [
      { text: "∫f(x)dx = ", type: "variable" },
      { text: integral, type: "solution", moveFrom: "right" },
    ],
    explanation: "Integral!",
    whyExplanation: `The indefinite integral includes the constant of integration C, since any constant differentiates to 0.`,
    animationType: "solution",
  })

  // Create graph data
  const graphData: FunctionData = {
    xMin: -5,
    xMax: 5,
    yMin: -10,
    yMax: 10,
    functions: [
      {
        plotFunction: (x: number) => {
          let y = 0
          for (const [power, coef] of coeffs) {
            y += coef * Math.pow(x, power)
          }
          return y
        },
        color: "#3b82f6",
        name: "f",
        label: "f(x)",
      },
      {
        plotFunction: (x: number) => {
          let y = 0
          for (const [power, coef] of integralCoeffs) {
            y += coef * Math.pow(x, power)
          }
          return y
        },
        color: "#8b5cf6",
        name: "F",
        label: "F(x) = ∫f(x)dx",
      },
    ],
  }

  return { steps, solution: integral, graphData }
}

// Main calculus solver
export const solveCalculus = (
  expr: string,
  operation: "derivative" | "integral",
  detailedMode: boolean,
): SolverResult => {
  if (operation === "derivative") {
    return solveDerivative(expr, detailedMode)
  } else {
    return solveIntegral(expr, detailedMode)
  }
}
