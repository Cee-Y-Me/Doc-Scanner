import type { Step, SolverResult } from "../types"

// Solve arithmetic sequence
export const solveArithmeticSequence = (
  terms: number[],
  lastTerm: number | null,
  detailedMode: boolean,
): SolverResult => {
  const a = terms[0]
  const d = terms[1] - terms[0]
  const steps: Step[] = []

  steps.push({
    parts: terms.map((t, i) => ({
      text: i === 0 ? `${t}` : `, ${t}`,
      type: "constant",
    })),
    explanation: "Given sequence",
    whyExplanation: "This is an arithmetic sequence where each term differs by a constant amount.",
    animationType: "fadeIn",
  })

  steps.push({
    parts: [
      { text: "d = ", type: "variable" },
      { text: `${terms[1]} - ${terms[0]}`, type: "formula" },
      { text: " = ", type: "equals" },
      { text: `${d}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Find common difference (d)",
    whyExplanation: `The common difference is found by subtracting consecutive terms: ${terms[1]} - ${terms[0]} = ${d}`,
    animationType: "calculate",
  })

  steps.push({
    parts: [{ text: "Tₙ = a + (n-1)d", type: "formula", moveFrom: "down" }],
    explanation: "General term formula",
    whyExplanation: "For arithmetic sequences, the nth term is: first term + (n-1) × common difference",
    animationType: "formula",
  })

  steps.push({
    parts: [
      { text: `Tₙ = ${a} + (n-1)(${d})`, type: "formula" },
      { text: " = ", type: "equals" },
      { text: `${a} + ${d}n - ${d}`, type: "result" },
      { text: " = ", type: "equals" },
      { text: `${d}n + ${a - d}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Simplified general term",
    whyExplanation: `Substituting a = ${a} and d = ${d}, we get Tₙ = ${d}n + ${a - d}`,
    animationType: "simplify",
  })

  // If last term given, find n
  if (lastTerm !== null) {
    const n = (lastTerm - a) / d + 1

    steps.push({
      parts: [{ text: `${lastTerm} = ${a} + (n-1)(${d})`, type: "formula" }],
      explanation: `Find n when Tₙ = ${lastTerm}`,
      whyExplanation: `We substitute the last term ${lastTerm} into the formula to find which term number it is.`,
      animationType: "substitute",
    })

    steps.push({
      parts: [
        { text: "n = ", type: "variable" },
        { text: `${n}`, type: "solution", moveFrom: "right" },
      ],
      explanation: `There are ${n} terms`,
      whyExplanation: `Solving: (${lastTerm} - ${a}) ÷ ${d} + 1 = ${n}`,
      animationType: "solution",
    })

    // Sum formula
    const sum = (n / 2) * (a + lastTerm)
    steps.push({
      parts: [{ text: "Sₙ = n/2 × (a + l)", type: "formula", moveFrom: "down" }],
      explanation: "Sum formula for arithmetic series",
      whyExplanation: "The sum equals: (number of terms / 2) × (first term + last term)",
      animationType: "formula",
    })

    steps.push({
      parts: [
        { text: `S₍${n}₎ = ${n}/2 × (${a} + ${lastTerm})`, type: "formula" },
        { text: " = ", type: "equals" },
        { text: `${sum}`, type: "solution", moveFrom: "right" },
      ],
      explanation: `Sum of ${n} terms = ${sum}`,
      whyExplanation: `Calculating: ${n}/2 × ${a + lastTerm} = ${n / 2} × ${a + lastTerm} = ${sum}`,
      animationType: "solution",
    })

    return { steps, solution: `n = ${n}, Sum = ${sum}` }
  }

  return { steps, solution: `Tₙ = ${d}n + ${a - d}` }
}

// Solve geometric sequence
export const solveGeometricSequence = (
  terms: number[],
  lastTerm: number | null,
  detailedMode: boolean,
): SolverResult => {
  const a = terms[0]
  const r = terms[1] / terms[0]
  const steps: Step[] = []

  steps.push({
    parts: terms.map((t, i) => ({
      text: i === 0 ? `${t}` : `, ${t}`,
      type: "constant",
    })),
    explanation: "Given sequence",
    whyExplanation: "This is a geometric sequence where each term is multiplied by a constant ratio.",
    animationType: "fadeIn",
  })

  steps.push({
    parts: [
      { text: "r = ", type: "variable" },
      { text: `${terms[1]} ÷ ${terms[0]}`, type: "formula" },
      { text: " = ", type: "equals" },
      { text: `${r}`, type: "solution", moveFrom: "right" },
    ],
    explanation: "Find common ratio (r)",
    whyExplanation: `The common ratio is found by dividing consecutive terms: ${terms[1]} ÷ ${terms[0]} = ${r}`,
    animationType: "calculate",
  })

  steps.push({
    parts: [{ text: "Tₙ = a × r^(n-1)", type: "formula", moveFrom: "down" }],
    explanation: "General term formula",
    whyExplanation: "For geometric sequences, the nth term is: first term × ratio^(n-1)",
    animationType: "formula",
  })

  steps.push({
    parts: [{ text: `Tₙ = ${a} × ${r}^(n-1)`, type: "solution", moveFrom: "right" }],
    explanation: "Substituted formula",
    whyExplanation: `With a = ${a} and r = ${r}, the general term is ${a} × ${r}^(n-1)`,
    animationType: "simplify",
  })

  // If last term given, find n
  if (lastTerm !== null) {
    const n = Math.round(Math.log(lastTerm / a) / Math.log(r) + 1)

    steps.push({
      parts: [{ text: `${lastTerm} = ${a} × ${r}^(n-1)`, type: "formula" }],
      explanation: `Find n when Tₙ = ${lastTerm}`,
      whyExplanation: "We use logarithms to solve for n in the exponential equation.",
      animationType: "substitute",
    })

    steps.push({
      parts: [
        { text: "n = ", type: "variable" },
        { text: `${n}`, type: "solution", moveFrom: "right" },
      ],
      explanation: `There are ${n} terms`,
      whyExplanation: `Using logarithms: n = log(${lastTerm}/${a}) / log(${r}) + 1 = ${n}`,
      animationType: "solution",
    })

    // Sum formula
    if (r !== 1) {
      const sum = (a * (Math.pow(r, n) - 1)) / (r - 1)
      steps.push({
        parts: [{ text: "Sₙ = a(rⁿ - 1)/(r - 1)", type: "formula", moveFrom: "down" }],
        explanation: "Sum formula for geometric series (r ≠ 1)",
        whyExplanation: "This formula calculates the sum of a finite geometric series.",
        animationType: "formula",
      })

      steps.push({
        parts: [
          { text: `S₍${n}₎ = ${a}(${r}^${n} - 1)/(${r} - 1)`, type: "formula" },
          { text: " = ", type: "equals" },
          { text: `${sum.toFixed(2)}`, type: "solution", moveFrom: "right" },
        ],
        explanation: `Sum of ${n} terms`,
        animationType: "solution",
      })

      // Sum to infinity if |r| < 1
      if (Math.abs(r) < 1) {
        const sumInfinity = a / (1 - r)
        steps.push({
          parts: [
            { text: "S∞ = a/(1 - r)", type: "formula", moveFrom: "down" },
            { text: " = ", type: "equals" },
            { text: `${sumInfinity.toFixed(4)}`, type: "solution", moveFrom: "right" },
          ],
          explanation: "Sum to infinity (since |r| < 1)",
          whyExplanation: `When |r| < 1, the series converges. S∞ = ${a}/(1 - ${r}) = ${sumInfinity.toFixed(4)}`,
          animationType: "solution",
        })

        return { steps, solution: `n = ${n}, Sₙ = ${sum.toFixed(2)}, S∞ = ${sumInfinity.toFixed(4)}` }
      }

      return { steps, solution: `n = ${n}, Sum = ${sum.toFixed(2)}` }
    }
  }

  // Sum to infinity if |r| < 1
  if (Math.abs(r) < 1) {
    const sumInfinity = a / (1 - r)
    steps.push({
      parts: [
        { text: "S∞ = a/(1 - r)", type: "formula", moveFrom: "down" },
        { text: " = ", type: "equals" },
        { text: `${sumInfinity.toFixed(4)}`, type: "solution", moveFrom: "right" },
      ],
      explanation: "Sum to infinity (since |r| < 1)",
      whyExplanation: `When |r| < 1, the infinite series converges to ${a}/(1 - ${r}) = ${sumInfinity.toFixed(4)}`,
      animationType: "solution",
    })

    return { steps, solution: `Tₙ = ${a} × ${r}^(n-1), S∞ = ${sumInfinity.toFixed(4)}` }
  }

  return { steps, solution: `Tₙ = ${a} × ${r}^(n-1)` }
}

// Main sequence solver
export const solveSequence = (input: string, detailedMode: boolean): SolverResult => {
  // Parse input like "5, 7, 9, ..., 93" or "2, 6, 18, ..."
  const parts = input.split(",").map((s) => s.trim())
  const terms: number[] = []
  let lastTerm: number | null = null

  for (const part of parts) {
    if (part === "...") continue
    const num = Number.parseFloat(part)
    if (!isNaN(num)) {
      if (parts.indexOf(part) === parts.length - 1 && parts.includes("...")) {
        lastTerm = num
      } else {
        terms.push(num)
      }
    }
  }

  if (terms.length < 2) {
    throw new Error("Need at least 2 terms")
  }

  // Determine if arithmetic or geometric
  const diff1 = terms[1] - terms[0]
  const ratio1 = terms[1] / terms[0]

  let isArithmetic = true
  let isGeometric = terms[0] !== 0

  for (let i = 2; i < terms.length; i++) {
    if (terms[i] - terms[i - 1] !== diff1) isArithmetic = false
    if (terms[0] !== 0 && terms[i] / terms[i - 1] !== ratio1) isGeometric = false
  }

  if (isArithmetic) {
    return solveArithmeticSequence(terms, lastTerm, detailedMode)
  } else if (isGeometric) {
    return solveGeometricSequence(terms, lastTerm, detailedMode)
  }

  throw new Error("Could not identify sequence type")
}
