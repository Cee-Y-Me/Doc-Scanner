"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import type { FunctionData } from "./types"

// Typewriter effect component
export const Typewriter = ({
  text,
  speed = 50,
  className = "",
}: {
  text: string
  speed?: number
  className?: string
}) => {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setDisplayText("")
    setCurrentIndex(0)
  }, [text])

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex])
        setCurrentIndex(currentIndex + 1)
      }, speed)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, text, speed])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Animated equation part component
export const AnimatedEquationPart = ({
  children,
  delay = 0,
  animate = true,
  moveFrom = null,
}: {
  children: React.ReactNode
  delay?: number
  animate?: boolean
  moveFrom?: "left" | "right" | "down" | null
}) => {
  const [isVisible, setIsVisible] = useState(!animate)

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setIsVisible(true), delay)
      return () => clearTimeout(timer)
    }
  }, [animate, delay])

  let animationClass = ""
  if (moveFrom === "left") {
    animationClass = isVisible ? "translate-x-0 opacity-100" : "-translate-x-32 opacity-0"
  } else if (moveFrom === "right") {
    animationClass = isVisible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0"
  } else if (moveFrom === "down") {
    animationClass = isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
  } else {
    animationClass = isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
  }

  return <span className={`inline-block transition-all duration-700 ease-out ${animationClass}`}>{children}</span>
}

// Animated Function Graph Component
export const AnimatedGraph = ({
  functionData,
  animate = true,
}: {
  functionData: FunctionData | null
  animate?: boolean
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!animate) {
      setProgress(1)
      return
    }

    let startTime: number | null = null
    const duration = 3000

    const animateProgress = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const newProgress = Math.min(elapsed / duration, 1)

      setProgress(newProgress)

      if (newProgress < 1) {
        requestAnimationFrame(animateProgress)
      }
    }

    requestAnimationFrame(animateProgress)
  }, [animate])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !functionData) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.fillStyle = "#f8fafc"
    ctx.fillRect(0, 0, width, height)

    // Setup coordinate system
    const xMin = functionData.xMin || -10
    const xMax = functionData.xMax || 10
    const yMin = functionData.yMin || -10
    const yMax = functionData.yMax || 10

    const xScale = width / (xMax - xMin)
    const yScale = height / (yMax - yMin)

    const toCanvasX = (x: number) => (x - xMin) * xScale
    const toCanvasY = (y: number) => height - (y - yMin) * yScale

    // Draw grid
    ctx.strokeStyle = "#e2e8f0"
    ctx.lineWidth = 0.5
    for (let x = Math.ceil(xMin); x <= xMax; x++) {
      if (x === 0) continue
      ctx.beginPath()
      ctx.moveTo(toCanvasX(x), 0)
      ctx.lineTo(toCanvasX(x), height)
      ctx.stroke()
    }
    for (let y = Math.ceil(yMin); y <= yMax; y++) {
      if (y === 0) continue
      ctx.beginPath()
      ctx.moveTo(0, toCanvasY(y))
      ctx.lineTo(width, toCanvasY(y))
      ctx.stroke()
    }

    // Draw axes
    ctx.strokeStyle = "#64748b"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(0, toCanvasY(0))
    ctx.lineTo(width, toCanvasY(0))
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(toCanvasX(0), 0)
    ctx.lineTo(toCanvasX(0), height)
    ctx.stroke()

    // Axis labels
    ctx.fillStyle = "#475569"
    ctx.font = "12px sans-serif"
    ctx.fillText("x", width - 20, toCanvasY(0) - 10)
    ctx.fillText("y", toCanvasX(0) + 10, 20)

    // Phase 1: Draw asymptotes (0-30%)
    if (
      progress > 0 &&
      (functionData.verticalAsymptote !== undefined || functionData.horizontalAsymptote !== undefined)
    ) {
      const asymptoteProgress = Math.min(progress / 0.3, 1)
      ctx.setLineDash([5, 5])
      ctx.strokeStyle = "#dc2626"
      ctx.lineWidth = 2

      if (functionData.verticalAsymptote !== undefined) {
        const vx = toCanvasX(functionData.verticalAsymptote)
        ctx.beginPath()
        ctx.moveTo(vx, height)
        ctx.lineTo(vx, height - height * asymptoteProgress)
        ctx.stroke()
        if (asymptoteProgress > 0.5) {
          ctx.fillStyle = "#dc2626"
          ctx.font = "bold 14px sans-serif"
          ctx.fillText(`x = ${functionData.verticalAsymptote}`, vx + 5, 20)
        }
      }

      if (functionData.horizontalAsymptote !== undefined) {
        const hy = toCanvasY(functionData.horizontalAsymptote)
        ctx.beginPath()
        ctx.moveTo(0, hy)
        ctx.lineTo(width * asymptoteProgress, hy)
        ctx.stroke()
        if (asymptoteProgress > 0.5) {
          ctx.fillStyle = "#dc2626"
          ctx.font = "bold 14px sans-serif"
          ctx.fillText(`y = ${functionData.horizontalAsymptote}`, 10, hy - 5)
        }
      }
      ctx.setLineDash([])
    }

    // Phase 2: Draw function curves (30-80%)
    if (progress > 0.3 && (functionData.plotFunction || functionData.functions)) {
      const curveProgress = Math.min((progress - 0.3) / 0.5, 1)
      const functionsToPlot = functionData.functions || [
        { plotFunction: functionData.plotFunction!, color: "#3b82f6", name: "f", label: functionData.label },
      ]

      functionsToPlot.forEach((func, funcIdx) => {
        const funcDelay = funcIdx * 0.3
        const funcProgress = Math.max(0, Math.min(1, (curveProgress - funcDelay) / 0.7))

        if (funcProgress > 0) {
          ctx.strokeStyle = func.color || "#3b82f6"
          ctx.lineWidth = 3
          ctx.beginPath()

          let started = false
          const steps = 500
          const drawUpTo = Math.floor(steps * funcProgress)

          for (let i = 0; i <= drawUpTo; i++) {
            const t = i / steps
            const x = xMin + t * (xMax - xMin)

            try {
              const y = func.plotFunction(x)
              if (functionData.verticalAsymptote && Math.abs(x - functionData.verticalAsymptote) < 0.1) {
                started = false
                continue
              }
              if (Math.abs(y) > 1000 || isNaN(y) || !isFinite(y)) {
                started = false
                continue
              }

              const canvasX = toCanvasX(x)
              const canvasY = toCanvasY(y)

              if (!started) {
                ctx.moveTo(canvasX, canvasY)
                started = true
              } else {
                ctx.lineTo(canvasX, canvasY)
              }
            } catch {
              started = false
            }
          }
          ctx.stroke()

          if (funcProgress > 0.5 && func.label) {
            ctx.fillStyle = func.color
            ctx.font = "bold 14px sans-serif"
            ctx.globalAlpha = funcProgress
            ctx.fillText(func.label, width - 150, funcIdx * 20 + 50)
            ctx.globalAlpha = 1
          }
        }
      })
    }

    // Phase 3: Draw key points (80-100%)
    if (progress > 0.8 && functionData.keyPoints) {
      const pointProgress = (progress - 0.8) / 0.2

      functionData.keyPoints.forEach((point, idx) => {
        const delay = idx * 0.2
        const pointAlpha = Math.max(0, Math.min(1, (pointProgress - delay) / 0.2))

        if (pointAlpha > 0) {
          const cx = toCanvasX(point.x)
          const cy = toCanvasY(point.y)

          ctx.fillStyle = point.color || "#10b981"
          ctx.globalAlpha = pointAlpha
          ctx.beginPath()
          ctx.arc(cx, cy, 6 * pointAlpha, 0, 2 * Math.PI)
          ctx.fill()
          ctx.globalAlpha = 1

          ctx.fillStyle = "#1f2937"
          ctx.font = "bold 12px sans-serif"
          ctx.globalAlpha = pointAlpha
          ctx.fillText(point.label, cx + 10, cy - 10)
          ctx.globalAlpha = 1
        }
      })
    }

    // Phase 4: Draw vertex
    if (progress > 0.8 && functionData.vertex) {
      const pointProgress = (progress - 0.8) / 0.2
      const cx = toCanvasX(functionData.vertex.x)
      const cy = toCanvasY(functionData.vertex.y)

      ctx.strokeStyle = "#8b5cf6"
      ctx.lineWidth = 3
      ctx.globalAlpha = pointProgress
      ctx.beginPath()
      ctx.arc(cx, cy, 10 * pointProgress, 0, 2 * Math.PI)
      ctx.stroke()

      ctx.fillStyle = "#8b5cf6"
      ctx.beginPath()
      ctx.arc(cx, cy, 5, 0, 2 * Math.PI)
      ctx.fill()

      ctx.fillStyle = "#6d28d9"
      ctx.font = "bold 14px sans-serif"
      ctx.fillText(
        `Vertex (${functionData.vertex.x.toFixed(1)}, ${functionData.vertex.y.toFixed(1)})`,
        cx + 15,
        cy - 15,
      )
      ctx.globalAlpha = 1
    }
  }, [progress, functionData])

  if (!functionData) return null

  return (
    <div className="my-6 p-4 bg-card rounded-xl border-2 border-primary/20 shadow-lg">
      <div className="text-center mb-2">
        <span className="text-lg font-bold text-primary">Animated Graph</span>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="w-full border-2 border-border rounded-lg shadow-inner bg-background"
      />
      {progress < 1 && (
        <div className="mt-2 text-center">
          <div className="text-sm font-semibold text-primary">
            {progress < 0.3
              ? "Drawing asymptotes..."
              : progress < 0.8
                ? "Plotting function curve..."
                : "Marking key points..."}
          </div>
          <div className="text-xs text-muted-foreground mt-1">{Math.round(progress * 100)}% complete</div>
        </div>
      )}
      {progress >= 1 && (
        <div className="mt-3 p-3 bg-muted/50 rounded-lg">
          <div className="text-xs font-semibold text-foreground mb-2">Legend:</div>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            {functionData.functions ? (
              functionData.functions.map((func, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <div className="w-3 h-0.5" style={{ backgroundColor: func.color }}></div>
                  <span>{func.label || func.name + "(x)"}</span>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-1">
                <div className="w-3 h-0.5 bg-blue-500"></div>
                <span>Function curve</span>
              </div>
            )}
            {functionData.verticalAsymptote !== undefined && (
              <div className="flex items-center gap-1">
                <div className="w-3 h-0.5 border-t-2 border-dashed border-red-600"></div>
                <span>Vertical Asymptote</span>
              </div>
            )}
            {functionData.horizontalAsymptote !== undefined && (
              <div className="flex items-center gap-1">
                <div className="w-3 h-0.5 border-t-2 border-dashed border-red-600"></div>
                <span>Horizontal Asymptote</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>Key Points</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
