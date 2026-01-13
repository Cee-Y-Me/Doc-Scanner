"use client"

import { Button } from "@/components/ui/button"
import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { Upload, Camera, X, Loader2, ImageIcon, Sparkles, ChevronRight } from "lucide-react"
import { extractMathFromImage } from "@/app/actions/extract-math-from-image"
import type { MathMode, CalculusOperation, ExtractedMathContent } from "./types"

interface ImageUploadProps {
  onExtracted: (content: ExtractedMathContent) => void
  setMode: (mode: MathMode) => void
  setCalculusOperation?: (op: CalculusOperation) => void
}

export function ImageUpload({ onExtracted, setMode, setCalculusOperation }: ImageUploadProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [extractedQuestions, setExtractedQuestions] = useState<ExtractedMathContent[]>([])
  const [showQuestionSelector, setShowQuestionSelector] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSelectQuestion = useCallback(
    (question: ExtractedMathContent) => {
      setMode(question.type)

      if (question.type === "calculus" && setCalculusOperation && question.operation) {
        setCalculusOperation(question.operation)
      }

      onExtracted(question)
      setIsOpen(false)
      setPreview(null)
      setExtractedQuestions([])
      setShowQuestionSelector(false)
    },
    [onExtracted, setMode, setCalculusOperation],
  )

  const processImage = useCallback(
    async (file: File) => {
      setError(null)
      setIsProcessing(true)
      setExtractedQuestions([])
      setShowQuestionSelector(false)

      try {
        const reader = new FileReader()
        reader.onload = async (e) => {
          const base64 = e.target?.result as string
          setPreview(base64)

          const result = await extractMathFromImage(base64)

          if (result.success && result.questions && result.questions.length > 0) {
            if (result.questions.length === 1) {
              handleSelectQuestion(result.questions[0] as ExtractedMathContent)
            } else {
              setExtractedQuestions(result.questions as ExtractedMathContent[])
              setShowQuestionSelector(true)
            }
          } else {
            setError(result.error || "Could not extract math from image")
          }

          setIsProcessing(false)
        }
        reader.readAsDataURL(file)
      } catch {
        setError("Failed to process image")
        setIsProcessing(false)
      }
    },
    [handleSelectQuestion],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file && file.type.startsWith("image/")) {
        processImage(file)
      } else {
        setError("Please drop an image file")
      }
    },
    [processImage],
  )

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processImage(file)
    }
  }

  useEffect(() => {
    if (!isOpen) return

    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items
      if (items) {
        for (const item of items) {
          if (item.type.startsWith("image/")) {
            const file = item.getAsFile()
            if (file) {
              processImage(file)
            }
          }
        }
      }
    }

    document.addEventListener("paste", handlePaste)
    return () => document.removeEventListener("paste", handlePaste)
  }, [isOpen, processImage])

  const getTypeLabel = (type: MathMode): string => {
    const labels: Record<MathMode, string> = {
      equation: "Equation",
      sequence: "Sequence",
      function: "Function",
      graph: "Graph",
      calculus: "Calculus",
    }
    return labels[type] || type
  }

  const getTypeBadgeColor = (type: MathMode): string => {
    const colors: Record<MathMode, string> = {
      equation: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      sequence: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      function: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      graph: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      calculus: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    }
    return colors[type] || "bg-gray-100 text-gray-700"
  }

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-gradient-to-r from-violet-500/10 to-purple-500/10 border-violet-300 dark:border-violet-700 hover:from-violet-500/20 hover:to-purple-500/20"
      >
        <Camera className="w-4 h-4 text-violet-600 dark:text-violet-400" />
        <span className="text-violet-700 dark:text-violet-300">Scan Image</span>
        <Sparkles className="w-3 h-3 text-violet-500" />
      </Button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">
              {showQuestionSelector ? "Select a Question" : "Extract Math from Image"}
            </h3>
          </div>
          <button
            onClick={() => {
              setIsOpen(false)
              setPreview(null)
              setError(null)
              setExtractedQuestions([])
              setShowQuestionSelector(false)
            }}
            className="p-1 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {showQuestionSelector && extractedQuestions.length > 0 ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-4">
                Found {extractedQuestions.length} questions. Select one to solve:
              </p>

              {/* Preview thumbnail */}
              {preview && (
                <div className="mb-4 rounded-lg overflow-hidden border border-border">
                  <img
                    src={preview || "/placeholder.svg"}
                    alt="Scanned"
                    className="w-full max-h-32 object-contain bg-muted"
                  />
                </div>
              )}

              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {extractedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectQuestion(question)}
                    className="w-full text-left p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {question.questionNumber && (
                            <span className="font-mono text-sm font-semibold text-foreground">
                              Q{question.questionNumber}
                            </span>
                          )}
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getTypeBadgeColor(question.type)}`}>
                            {getTypeLabel(question.type)}
                          </span>
                        </div>
                        <p className="text-sm text-foreground font-medium truncate">{question.expression}</p>
                        {question.additionalInfo && (
                          <p className="text-xs text-muted-foreground mt-1 truncate">{question.additionalInfo}</p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                    </div>
                  </button>
                ))}
              </div>

              <Button
                onClick={() => {
                  setShowQuestionSelector(false)
                  setExtractedQuestions([])
                  setPreview(null)
                }}
                variant="outline"
                className="w-full mt-4"
              >
                Scan Different Image
              </Button>
            </div>
          ) : preview ? (
            <div className="space-y-4">
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img
                  src={preview || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full max-h-64 object-contain bg-muted"
                />
                {isProcessing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-white">
                      <Loader2 className="w-8 h-8 animate-spin" />
                      <span className="text-sm">Analyzing image...</span>
                    </div>
                  </div>
                )}
              </div>
              {!isProcessing && (
                <Button
                  onClick={() => {
                    setPreview(null)
                    setError(null)
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Choose Different Image
                </Button>
              )}
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-foreground font-medium mb-1">Drop an image here or click to upload</p>
              <p className="text-sm text-muted-foreground">Supports: PNG, JPG, JPEG, WebP</p>
              <p className="text-xs text-muted-foreground mt-2">You can also paste from clipboard (Ctrl+V)</p>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Tips - only show when not showing question selector */}
          {!showQuestionSelector && (
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium mb-2">Tips for best results:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Use clear, well-lit photos of math problems</li>
                <li>• Works with handwritten or printed equations</li>
                <li>• Can extract multiple questions from one image</li>
                <li>• Supports equations, functions, calculus, and more</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
