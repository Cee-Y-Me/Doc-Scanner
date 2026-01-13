import type { Step, SolverResult } from "../types"

// Solve linear equation: ax + b = c
export const solveLinear = (equation: string, detailedMode: boolean): SolverResult => {
  const sides = equation.split("=").map((s) => s.trim())
  if (sides.length !== 2) throw new Error("Invalid equation")

  const left = sides[0]
  const right = Number.parseFloat(sides[1])

  const match = left.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/)
  if (!match) throw new Error("Invalid format")

  const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
  const b = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0

  const steps: Step[] = [
    {
      parts: [
        { text: a === 1 ? "" : a === -1 ? "-" : `${a}`, type: "coefficient" },
        { text: "x", type: "variable" },
        { text: b >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(b)}`, type: "constant" },
        { text: " = ", type: "equals" },
        { text: `${right}`, type: "result" },
      ],
      explanation: "Original equation",
      whyExplanation: "This is our starting point. We need to isolate x on one side.",
      animationType: "fadeIn",
    },
  ]

  if (b !== 0) {
    if (detailedMode) {
      steps.push({
        parts: [
          { text: a === 1 ? "" : a === -1 ? "-" : `${a}`, type: "coefficient" },
          { text: "x", type: "variable" },
          { text: b >= 0 ? " + " : " - ", type: "operator" },
          { text: `${Math.abs(b)}`, type: "constant" },
          { text: b >= 0 ? " - " : " + ", type: "operator-new", moveFrom: "down" },
          { text: `${Math.abs(b)}`, type: "moving", moveFrom: "down" },
          { text: " = ", type: "equals" },
          { text: `${right}`, type: "result" },
          { text: b >= 0 ? " - " : " + ", type: "operator-new", moveFrom: "down" },
          { text: `${Math.abs(b)}`, type: "moving", moveFrom: "down" },
        ],
        explanation: `Subtract ${Math.abs(b)} from both sides`,
        whyExplanation: `We subtract ${Math.abs(b)} to eliminate the constant term. What we do to one side, we must do to the other.`,
        animationType: "subtract",
      })
    }

    steps.push({
      parts: [
        { text: a === 1 ? "" : a === -1 ? "-" : `${a}`, type: "coefficient" },
        { text: "x", type: "variable" },
        { text: " = ", type: "equals" },
        { text: `${right - b}`, type: "result", moveFrom: "right" },
      ],
      explanation: detailedMode ? "Simplify" : `Subtract ${Math.abs(b)} from both sides`,
      whyExplanation: `The constants cancel on the left, leaving us with ${a === 1 ? "" : a}x.`,
      animationType: "simplify",
    })
  }

  const x = (right - b) / a

  if (a !== 1) {
    if (detailedMode) {
      steps.push({
        parts: [
          { text: a === -1 ? "-" : `${a}`, type: "coefficient" },
          { text: "x", type: "variable" },
          { text: " ÷ ", type: "operator-new", moveFrom: "down" },
          { text: `${a}`, type: "divisor", moveFrom: "down" },
          { text: " = ", type: "equals" },
          { text: `${right - b}`, type: "result" },
          { text: " ÷ ", type: "operator-new", moveFrom: "down" },
          { text: `${a}`, type: "divisor", moveFrom: "down" },
        ],
        explanation: `Divide both sides by ${a}`,
        whyExplanation: `To isolate x, we divide by its coefficient. Division undoes multiplication.`,
        animationType: "divide",
      })
    }
  }

  steps.push({
    parts: [
      { text: "x", type: "variable" },
      { text: " = ", type: "equals" },
      { text: `${x}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Solution!",
    whyExplanation: `We've isolated x. The answer is ${x}. Verify by substituting back into the original equation.`,
    animationType: "solution",
  })

  return { steps, solution: x }
}

// Solve quadratic equation: ax² + bx + c = 0
export const solveQuadratic = (equation: string, detailedMode: boolean): SolverResult => {
  equation = equation.replace(/x²/g, "x^2")
  const sides = equation.split("=").map((s) => s.trim())
  const left = sides[0]
  const right = Number.parseFloat(sides[1]) || 0

  const x2Match = left.match(/(-?\d*\.?\d*)x\^2/)
  const xMatch = left.match(/([+-]\s*\d*\.?\d*)x(?!\^)/)
  const constMatch = left.match(/([+-]\s*\d+\.?\d*)(?!x)(?!\^)/)

  const a = x2Match
    ? x2Match[1] === "" || x2Match[1] === "+"
      ? 1
      : x2Match[1] === "-"
        ? -1
        : Number.parseFloat(x2Match[1])
    : 1
  const bCoef = xMatch ? Number.parseFloat(xMatch[1].replace(/\s/g, "")) || (xMatch[1].includes("-") ? -1 : 1) : 0
  const c = (constMatch ? Number.parseFloat(constMatch[1].replace(/\s/g, "")) : 0) - right

  const steps: Step[] = [
    {
      parts: [
        { text: `${a === 1 ? "" : a === -1 ? "-" : a}x²`, type: "coefficient" },
        { text: bCoef >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(bCoef)}x`, type: "term" },
        { text: c >= 0 ? " + " : " - ", type: "operator" },
        { text: `${Math.abs(c)}`, type: "constant" },
        { text: " = 0", type: "equals" },
      ],
      explanation: "Quadratic equation in standard form",
      whyExplanation: "A quadratic has an x² term. We'll use the quadratic formula to solve it.",
      animationType: "fadeIn",
    },
  ]

  if (detailedMode) {
    steps.push({
      parts: [
        { text: `a = ${a}`, type: "coefficient", moveFrom: "down" },
        { text: ", ", type: "equals" },
        { text: `b = ${bCoef}`, type: "coefficient", moveFrom: "down" },
        { text: ", ", type: "equals" },
        { text: `c = ${c}`, type: "coefficient", moveFrom: "down" },
      ],
      explanation: "Identify coefficients",
      whyExplanation: "We extract a, b, c for the quadratic formula.",
      animationType: "identify",
    })
  }

  steps.push({
    parts: [
      { text: "x = ", type: "variable" },
      { text: "(-b ± √(b² - 4ac)) / 2a", type: "formula", moveFrom: "down" },
    ],
    explanation: "Quadratic formula",
    whyExplanation: "This formula works for any quadratic. The ± gives us two solutions.",
    animationType: "formula",
  })

  const discriminant = bCoef * bCoef - 4 * a * c

  steps.push({
    parts: [
      { text: "Discriminant = b² - 4ac = ", type: "variable" },
      { text: `${discriminant}`, type: "result", moveFrom: "right" },
    ],
    explanation: `Calculate: (${bCoef})² - 4(${a})(${c})`,
    whyExplanation:
      discriminant > 0
        ? "Positive discriminant means two real solutions."
        : discriminant === 0
          ? "Zero discriminant means one repeated solution."
          : "Negative discriminant means no real solutions.",
    animationType: "calculate",
  })

  if (discriminant < 0) {
    steps.push({
      parts: [{ text: "No real solutions", type: "solution" }],
      explanation: "The discriminant is negative",
      whyExplanation: "We cannot take the square root of a negative number in real numbers.",
      animationType: "solution",
    })
    return { steps, solution: "No real solutions" }
  }

  const sqrtDisc = Math.sqrt(discriminant)
  const x1 = (-bCoef + sqrtDisc) / (2 * a)
  const x2 = (-bCoef - sqrtDisc) / (2 * a)

  if (discriminant === 0) {
    steps.push({
      parts: [
        { text: "x = ", type: "variable" },
        { text: `${x1}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "One solution (repeated root)",
      whyExplanation: `When discriminant is 0, both solutions are the same: x = ${x1}`,
      animationType: "solution",
    })
    return { steps, solution: x1 }
  }

  steps.push({
    parts: [
      { text: "√", type: "operator" },
      { text: `${discriminant}`, type: "result" },
      { text: " = ", type: "equals" },
      { text: `${sqrtDisc.toFixed(4)}`, type: "result", moveFrom: "right" },
    ],
    explanation: "Calculate the square root",
    animationType: "calculate",
  })

  steps.push({
    parts: [
      { text: "x₁ = ", type: "variable" },
      { text: `${x1.toFixed(4)}`, type: "solution", moveFrom: "right" },
      { text: "  ,  x₂ = ", type: "variable" },
      { text: `${x2.toFixed(4)}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Two solutions!",
    whyExplanation: `Using +√ gives x₁ = ${x1.toFixed(4)}, using -√ gives x₂ = ${x2.toFixed(4)}`,
    animationType: "solution",
  })

  return { steps, solution: `x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}` }
}

// Solve exponential equation: a^(bx+c) = d
export const solveExponential = (equation: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []

  // Pattern: base^(expression) = result or base^x = result
  const match = equation.match(/(\d+)\^[$$]?([^=$$]+)[)]?\s*=\s*(\d+)/)

  if (!match) {
    throw new Error("Invalid exponential format")
  }

  const base = Number.parseFloat(match[1])
  const exponent = match[2].trim()
  const result = Number.parseFloat(match[3])

  steps.push({
    parts: [
      { text: `${base}`, type: "coefficient" },
      { text: "^", type: "operator" },
      { text: `(${exponent})`, type: "variable" },
      { text: " = ", type: "equals" },
      { text: `${result}`, type: "result" },
    ],
    explanation: "Original exponential equation",
    whyExplanation: "We need to find the value in the exponent that makes this equation true.",
    animationType: "fadeIn",
  })

  // Use logarithms
  const logResult = Math.log(result) / Math.log(base)

  steps.push({
    parts: [
      { text: `log₍${base}₎`, type: "operator" },
      { text: `(${result})`, type: "result" },
      { text: " = ", type: "equals" },
      { text: `${exponent}`, type: "variable" },
    ],
    explanation: "Take logarithm of both sides",
    whyExplanation: `Taking log base ${base} "undoes" the exponentiation, isolating the exponent.`,
    animationType: "transform",
  })

  steps.push({
    parts: [
      { text: `${logResult.toFixed(4)}`, type: "result", moveFrom: "down" },
      { text: " = ", type: "equals" },
      { text: `${exponent}`, type: "variable" },
    ],
    explanation: `Calculate: log₍${base}₎(${result}) = ${logResult.toFixed(4)}`,
    whyExplanation: `This means ${base}^${logResult.toFixed(4)} = ${result}`,
    animationType: "calculate",
  })

  // Now solve for x if exponent contains x
  if (exponent.includes("x")) {
    const xMatch = exponent.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/)
    if (xMatch) {
      const coef = xMatch[1] === "" || xMatch[1] === "+" ? 1 : xMatch[1] === "-" ? -1 : Number.parseFloat(xMatch[1])
      const constant = xMatch[2] ? Number.parseFloat(xMatch[2].replace(/\s/g, "")) : 0
      const x = (logResult - constant) / coef

      steps.push({
        parts: [
          { text: "x", type: "variable" },
          { text: " = ", type: "equals" },
          { text: `${x.toFixed(4)}`, type: "solution", moveFrom: "right" },
        ],
        explanation: "Solution!",
        whyExplanation: `Solving ${exponent} = ${logResult.toFixed(4)} gives x = ${x.toFixed(4)}`,
        animationType: "solution",
      })

      return { steps, solution: x }
    }
  }

  return { steps, solution: logResult }
}

// Solve inequality: ax + b < c (or ≤, >, ≥)
export const solveInequality = (equation: string, detailedMode: boolean): SolverResult => {
  let operator = ""
  let parts: string[] = []

  if (equation.includes("≤")) {
    operator = "≤"
    parts = equation.split("≤")
  } else if (equation.includes("≥")) {
    operator = "≥"
    parts = equation.split("≥")
  } else if (equation.includes("<")) {
    operator = "<"
    parts = equation.split("<")
  } else if (equation.includes(">")) {
    operator = ">"
    parts = equation.split(">")
  }

  const left = parts[0].trim()
  const right = Number.parseFloat(parts[1].trim())

  const steps: Step[] = [
    {
      parts: [
        { text: left, type: "variable" },
        { text: ` ${operator} `, type: "operator" },
        { text: `${right}`, type: "result" },
      ],
      explanation: "Original inequality",
      whyExplanation:
        "We solve inequalities like equations, but watch out for sign flips when multiplying/dividing by negatives.",
      animationType: "fadeIn",
    },
  ]

  // Simple linear inequality: ax + b op c
  const match = left.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/)
  if (!match) throw new Error("Invalid format")

  const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1])
  const b = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0

  if (b !== 0) {
    steps.push({
      parts: [
        { text: `${a === 1 ? "" : a}x`, type: "variable" },
        { text: ` ${operator} `, type: "operator" },
        { text: `${right - b}`, type: "result", moveFrom: "right" },
      ],
      explanation: `Subtract ${Math.abs(b)} from both sides`,
      animationType: "simplify",
    })
  }

  let finalOperator = operator
  if (a < 0) {
    // Flip inequality when dividing by negative
    if (operator === "<") finalOperator = ">"
    else if (operator === ">") finalOperator = "<"
    else if (operator === "≤") finalOperator = "≥"
    else if (operator === "≥") finalOperator = "≤"

    steps.push({
      parts: [{ text: "Note: Dividing by negative flips the inequality!", type: "formula" }],
      explanation: "Important rule",
      whyExplanation: "When we multiply or divide by a negative number, the inequality direction reverses.",
      animationType: "warning",
    })
  }

  const solution = (right - b) / a

  steps.push({
    parts: [
      { text: "x", type: "variable" },
      { text: ` ${finalOperator} `, type: "operator" },
      { text: `${solution}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Solution!",
    whyExplanation: `All values of x ${finalOperator === "<" ? "less than" : finalOperator === ">" ? "greater than" : finalOperator === "≤" ? "less than or equal to" : "greater than or equal to"} ${solution} satisfy this inequality.`,
    animationType: "solution",
  })

  return { steps, solution: `x ${finalOperator} ${solution}` }
}

// Solve logarithmic equation: log_base(expression) = result
export const solveLogarithmic = (equation: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []

  // Match patterns like log₂(x) = 3, log(x) = 2, ln(x) = 5
  const logMatch = equation.match(/log[₍_]?(\d+)?[₎]?\s*$$([^)]+)$$\s*=\s*(-?\d+\.?\d*)/)
  const lnMatch = equation.match(/ln\s*$$([^)]+)$$\s*=\s*(-?\d+\.?\d*)/)

  if (lnMatch) {
    const expr = lnMatch[1].trim()
    const result = Number.parseFloat(lnMatch[2])

    steps.push({
      parts: [
        { text: "ln(", type: "operator" },
        { text: expr, type: "variable" },
        { text: ")", type: "operator" },
        { text: " = ", type: "equals" },
        { text: `${result}`, type: "result" },
      ],
      explanation: "Natural logarithm equation",
      whyExplanation: "ln is log base e (≈2.718). We'll convert to exponential form.",
      animationType: "fadeIn",
    })

    const value = Math.exp(result)

    steps.push({
      parts: [
        { text: expr, type: "variable" },
        { text: " = ", type: "equals" },
        { text: `e^${result}`, type: "formula", moveFrom: "down" },
        { text: " = ", type: "equals" },
        { text: `${value.toFixed(4)}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Convert to exponential form",
      whyExplanation: `If ln(x) = a, then x = e^a. So ${expr} = e^${result} ≈ ${value.toFixed(4)}`,
      animationType: "solution",
    })

    return { steps, solution: value }
  }

  if (logMatch) {
    const base = logMatch[1] ? Number.parseFloat(logMatch[1]) : 10
    const expr = logMatch[2].trim()
    const result = Number.parseFloat(logMatch[3])

    steps.push({
      parts: [
        { text: `log₍${base}₎(`, type: "operator" },
        { text: expr, type: "variable" },
        { text: ")", type: "operator" },
        { text: " = ", type: "equals" },
        { text: `${result}`, type: "result" },
      ],
      explanation: `Logarithm base ${base} equation`,
      whyExplanation: `log base ${base} asks "what power of ${base} gives us the argument?"`,
      animationType: "fadeIn",
    })

    const value = Math.pow(base, result)

    steps.push({
      parts: [
        { text: expr, type: "variable" },
        { text: " = ", type: "equals" },
        { text: `${base}^${result}`, type: "formula", moveFrom: "down" },
        { text: " = ", type: "equals" },
        { text: `${value}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Convert to exponential form",
      whyExplanation: `If log₍${base}₎(x) = ${result}, then x = ${base}^${result} = ${value}`,
      animationType: "solution",
    })

    return { steps, solution: value }
  }

  throw new Error("Invalid logarithmic format")
}

// Solve absolute value equation: |ax + b| = c
export const solveAbsoluteValue = (equation: string, detailedMode: boolean): SolverResult => {
  const steps: Step[] = []

  const match = equation.match(/\|([^|]+)\|\s*=\s*(-?\d+\.?\d*)/)
  if (!match) throw new Error("Invalid absolute value format")

  const inner = match[1].trim()
  const result = Number.parseFloat(match[2])

  steps.push({
    parts: [
      { text: "|", type: "operator" },
      { text: inner, type: "variable" },
      { text: "|", type: "operator" },
      { text: " = ", type: "equals" },
      { text: `${result}`, type: "result" },
    ],
    explanation: "Absolute value equation",
    whyExplanation: "Absolute value gives the distance from zero, always non-negative.",
    animationType: "fadeIn",
  })

  if (result < 0) {
    steps.push({
      parts: [{ text: "No solution", type: "solution" }],
      explanation: "Absolute value cannot equal a negative number",
      whyExplanation: "Since |x| ≥ 0 for all x, no solution exists when the result is negative.",
      animationType: "solution",
    })
    return { steps, solution: "No solution" }
  }

  steps.push({
    parts: [
      { text: "Case 1: ", type: "operator" },
      { text: inner, type: "variable" },
      { text: " = ", type: "equals" },
      { text: `${result}`, type: "result" },
    ],
    explanation: "Positive case",
    whyExplanation: `If the expression inside is positive, |x| = x, so ${inner} = ${result}`,
    animationType: "split",
  })

  steps.push({
    parts: [
      { text: "Case 2: ", type: "operator" },
      { text: inner, type: "variable" },
      { text: " = ", type: "equals" },
      { text: `${-result}`, type: "result" },
    ],
    explanation: "Negative case",
    whyExplanation: `If the expression inside is negative, |x| = -x, so ${inner} = ${-result}`,
    animationType: "split",
  })

  // Solve the linear equation inside
  const xMatch = inner.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/)
  if (xMatch) {
    const a = xMatch[1] === "" || xMatch[1] === "+" ? 1 : xMatch[1] === "-" ? -1 : Number.parseFloat(xMatch[1])
    const b = xMatch[2] ? Number.parseFloat(xMatch[2].replace(/\s/g, "")) : 0

    const x1 = (result - b) / a
    const x2 = (-result - b) / a

    steps.push({
      parts: [
        { text: "x₁ = ", type: "variable" },
        { text: `${x1}`, type: "solution", moveFrom: "right" },
        { text: "  ,  x₂ = ", type: "variable" },
        { text: `${x2}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Solutions!",
      whyExplanation: `Solving both cases: x = ${x1} or x = ${x2}`,
      animationType: "solution",
    })

    return { steps, solution: `x = ${x1} or x = ${x2}` }
  }

  return { steps, solution: `${inner} = ±${result}` }
}

// Main equation solver dispatcher
export const solveEquation = (equation: string, detailedMode: boolean): SolverResult => {
  // Detect equation type
  const isInequality =
    equation.includes("≤") || equation.includes("≥") || equation.includes("<") || equation.includes(">")
  const hasExponent = equation.includes("^") && !equation.includes("x^2") && !equation.includes("x²")
  const hasX2 = equation.includes("x²") || equation.includes("x^2")
  const hasLog = equation.includes("log") || equation.includes("ln")
  const hasAbsValue = equation.includes("|")

  if (hasAbsValue) {
    return solveAbsoluteValue(equation, detailedMode)
  } else if (hasLog) {
    return solveLogarithmic(equation, detailedMode)
  } else if (isInequality) {
    return solveInequality(equation, detailedMode)
  } else if (hasExponent) {
    return solveExponential(equation, detailedMode)
  } else if (hasX2) {
    return solveQuadratic(equation, detailedMode)
  } else {
    return solveLinear(equation, detailedMode)
  }
}
