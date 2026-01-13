module.exports = [
"[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"401fb7600c28371a43526ebe1584e3614cc8014806":"extractMathFromImage"},"",""] */ __turbopack_context__.s([
    "extractMathFromImage",
    ()=>extractMathFromImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/ai/dist/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function extractTextWithGoogleVision(imageBase64) {
    const apiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY;
    if (!apiKey) {
        throw new Error("GOOGLE_CLOUD_VISION_API_KEY environment variable is not set");
    }
    // Remove data URL prefix if present
    const base64Image = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    const response = await fetch(`https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            requests: [
                {
                    image: {
                        content: base64Image
                    },
                    features: [
                        {
                            type: "TEXT_DETECTION",
                            maxResults: 10
                        },
                        {
                            type: "DOCUMENT_TEXT_DETECTION",
                            maxResults: 10
                        }
                    ]
                }
            ]
        })
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Google Vision API error: ${response.status} - ${errorText}`);
    }
    const data = await response.json();
    // Extract text from response - fullTextAnnotation provides better structured text
    const fullText = data.responses?.[0]?.fullTextAnnotation?.text || data.responses?.[0]?.textAnnotations?.[0]?.description || "";
    if (!fullText) {
        throw new Error("No text detected in the image");
    }
    return fullText;
}
const mathExtractionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "equation",
        "sequence",
        "function",
        "graph",
        "calculus"
    ]).describe("The type of math problem detected"),
    expression: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().describe("The mathematical expression extracted, formatted for the solver (e.g., '2x + 5 = 13', '3, 6, 9, ...', 'x² - 4x + 3')"),
    additionalInfo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().describe("Any additional context like 'find the derivative' or 'sum to 20 terms'"),
    diagramDescription: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().describe("Description of any diagram or graph mentioned in the text"),
    operation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "derivative",
        "integral",
        "none"
    ]).optional().describe("For calculus problems, whether to find derivative or integral")
});
async function extractMathFromImage(imageBase64) {
    try {
        const extractedText = await extractTextWithGoogleVision(imageBase64);
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["generateObject"])({
            model: "openai/gpt-4o-mini",
            schema: mathExtractionSchema,
            messages: [
                {
                    role: "user",
                    content: `Analyze this text extracted from a math problem image and identify the mathematical content.

EXTRACTED TEXT:
"""
${extractedText}
"""

Identify:
1. The TYPE of problem:
   - "equation" for equations like 2x + 5 = 13, x² - 4 = 0, |x - 3| = 5, log equations
   - "sequence" for number sequences like 2, 4, 6, 8, ... or geometric sequences
   - "function" for function analysis like f(x) = 2x + 3
   - "graph" for problems with two functions to compare/intersect
   - "calculus" for derivatives or integrals

2. The EXPRESSION formatted for a math solver:
   - Use x as the variable
   - Use ^ for exponents (e.g., x^2 for x²)
   - Use standard notation: +, -, *, /, =
   - For sequences: use format like "2, 4, 6, ..., 100" or "2, 4, 8, ..."
   - For absolute value: use |x - 3| = 5
   - For logarithms: use log₂(x) or ln(x)
   - For fractions in rational functions: use a/(x-b) + c format

3. Any ADDITIONAL INFO (like "find the sum", "solve for x", "find the 10th term")

4. For calculus: specify if it's asking for derivative or integral

Be precise with the expression - it will be parsed by a math solver.`
                }
            ]
        });
        return {
            success: true,
            content: result.object,
            rawText: extractedText
        };
    } catch (error) {
        console.error("Error extracting math from image:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to extract math from image"
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    extractMathFromImage
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(extractMathFromImage, "401fb7600c28371a43526ebe1584e3614cc8014806", null);
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$extract$2d$math$2d$from$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "401fb7600c28371a43526ebe1584e3614cc8014806",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$extract$2d$math$2d$from$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["extractMathFromImage"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$actions$2f$extract$2d$math$2d$from$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => "[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$extract$2d$math$2d$from$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_0bb251af._.js.map