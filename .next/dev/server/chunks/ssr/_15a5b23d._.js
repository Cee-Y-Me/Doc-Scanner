module.exports = [
"[project]/app/actions/extract-math-from-image.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"401fb7600c28371a43526ebe1584e3614cc8014806":"extractMathFromImage"},"",""] */ __turbopack_context__.s([
    "extractMathFromImage",
    ()=>extractMathFromImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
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
function extractAllQuestions(text) {
    const questions = [];
    const lines = text.split("\n").map((l)=>l.trim()).filter((l)=>l.length > 0);
    // Check if this is a numbered sub-question format (e.g., "4.1", "6.1", "1.1")
    const subQuestionPattern = /^(\d+\.\d+)\s+(.+)/;
    const hasSubQuestions = lines.some((line)=>subQuestionPattern.test(line));
    // Extract main context (function definitions, graph descriptions) at the top
    let mainContext = "";
    const functionDefMatch = text.match(/(?:The\s+graph\s+of\s+)?f\s*$$\s*x\s*$$\s*=\s*([^\n]+)/i);
    const secondFunctionMatch = text.match(/g\s*$$\s*x\s*$$\s*=\s*([^\n]+)/i);
    const hFunctionMatch = text.match(/h\s*$$\s*x\s*$$\s*=\s*([^\n]+)/i);
    if (functionDefMatch) {
        mainContext += `f(x) = ${normalizeExpression(functionDefMatch[1].split(".")[0].trim())}`;
    }
    if (secondFunctionMatch) {
        mainContext += `; g(x) = ${normalizeExpression(secondFunctionMatch[1].split(".")[0].trim())}`;
    }
    if (hFunctionMatch) {
        mainContext += `; h(x) = ${normalizeExpression(hFunctionMatch[1].split(".")[0].trim())}`;
    }
    // Check for graph description context
    const graphContextMatch = text.match(/(?:The\s+graph[s]?\s+of\s+)?(.+?)\s+(?:is|are)\s+drawn\s+below/i);
    if (graphContextMatch) {
        mainContext = graphContextMatch[1].trim();
    }
    if (hasSubQuestions) {
        // Parse sub-questions (e.g., 4.1, 4.2, 6.1, 6.2)
        for (const line of lines){
            const match = line.match(subQuestionPattern);
            if (match) {
                const questionNumber = match[1];
                const questionText = match[2].trim();
                const question = classifySingleQuestion(questionText, mainContext);
                question.questionNumber = questionNumber;
                question.context = mainContext;
                questions.push(question);
            }
        }
    } else {
        // Look for standalone equations/expressions
        const equationPatterns = [
            // Equations with =
            /([0-9x²³⁴⁵⁶⁷⁸⁹⁰√+\-*/^()]+\s*=\s*[0-9x²³⁴⁵⁶⁷⁸⁹⁰√+\-*/^()]+)/g,
            // Inequalities
            /([0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()]+\s*[<>≤≥]\s*[0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()]+)/g
        ];
        const foundExpressions = new Set();
        for (const line of lines){
            // Skip lines that are just instructions
            if (/^(?:solve|find|calculate|determine|correct\s+to)/i.test(line)) continue;
            // Check for equation-like patterns
            for (const pattern of equationPatterns){
                const matches = line.matchAll(pattern);
                for (const match of matches){
                    const expr = normalizeExpression(match[1]);
                    if (expr.length > 2 && !foundExpressions.has(expr)) {
                        foundExpressions.add(expr);
                        // Check for additional instructions on the same line or nearby
                        let additionalInfo = "";
                        if (/correct\s+to\s+(\w+)\s+decimal/i.test(line)) {
                            const decMatch = line.match(/correct\s+to\s+(\w+)\s+decimal/i);
                            additionalInfo = decMatch ? `Correct to ${decMatch[1]} decimal places` : "";
                        }
                        const question = classifySingleQuestion(expr, "");
                        question.additionalInfo = additionalInfo || question.additionalInfo;
                        questions.push(question);
                    }
                }
            }
            // Also check for full line equations
            const lineExpr = normalizeExpression(line);
            if (lineExpr.includes("=") || lineExpr.includes("≤") || lineExpr.includes("≥") || lineExpr.includes("<") || lineExpr.includes(">")) {
                if (!foundExpressions.has(lineExpr) && lineExpr.length > 2) {
                    foundExpressions.add(lineExpr);
                    questions.push(classifySingleQuestion(lineExpr, ""));
                }
            }
        }
    }
    // If no questions found, try to extract at least one from the whole text
    if (questions.length === 0) {
        const fallbackQuestion = classifyAndExtractMath(text);
        questions.push(fallbackQuestion);
    }
    return questions;
}
function classifySingleQuestion(text, context) {
    const normalizedText = text.toLowerCase();
    const fullContext = (context + " " + text).toLowerCase();
    // Detect calculus
    const derivativePatterns = [
        /derivative/i,
        /d\/dx/i,
        /f['\u2032]\(/i,
        /differentiate/i,
        /gradient/i,
        /dy\/dx/i
    ];
    const integralPatterns = [
        /integral/i,
        /∫/i,
        /integrate/i,
        /area\s+under/i
    ];
    if (derivativePatterns.some((p)=>p.test(fullContext))) {
        return {
            type: "calculus",
            expression: normalizeExpression(text),
            operation: "derivative",
            additionalInfo: "Find the derivative"
        };
    }
    if (integralPatterns.some((p)=>p.test(fullContext))) {
        return {
            type: "calculus",
            expression: normalizeExpression(text),
            operation: "integral",
            additionalInfo: "Find the integral"
        };
    }
    // Detect function-related questions
    const functionKeywords = [
        /asymptote/i,
        /intercept/i,
        /domain/i,
        /range/i,
        /coordinates/i,
        /symmetry/i,
        /transformation/i,
        /vertex/i,
        /turning\s*point/i,
        /values?\s+of\s+[a-z]/i,
        /calculate\s+the\s+value/i,
        /determine\s+the\s+value/i,
        /f\s*$$\s*x\s*$$/i,
        /g\s*$$\s*x\s*$$/i
    ];
    if (functionKeywords.some((p)=>p.test(fullContext)) || context.includes("f(x)")) {
        return {
            type: "function",
            expression: context || normalizeExpression(text),
            additionalInfo: text
        };
    }
    // Detect graph/intersection problems
    if (/intersection/i.test(fullContext) || /where.*meet/i.test(fullContext) || context.includes("f(x)") && context.includes("g(x)")) {
        return {
            type: "graph",
            expression: context || normalizeExpression(text),
            additionalInfo: text
        };
    }
    // Detect sequences
    const sequencePattern = /(\d+)\s*[,;]\s*(\d+)\s*[,;]\s*(\d+)/;
    if (sequencePattern.test(text) || /sequence|series|term|nth/i.test(fullContext)) {
        const numbers = text.match(/\d+/g);
        if (numbers && numbers.length >= 3) {
            return {
                type: "sequence",
                expression: numbers.slice(0, 6).join(", ") + ", ..."
            };
        }
    }
    // Default to equation
    return {
        type: "equation",
        expression: normalizeExpression(text),
        additionalInfo: getEquationInfo(text)
    };
}
function normalizeExpression(expr) {
    return expr.replace(/²/g, "^2").replace(/³/g, "^3").replace(/⁴/g, "^4").replace(/⁺/g, "+").replace(/⁻/g, "-").replace(/ˣ/g, "^x").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/√/g, "sqrt").replace(/\s+/g, " ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").trim();
}
function getEquationInfo(text) {
    if (/correct\s+to\s+(\w+)\s+decimal/i.test(text)) {
        const match = text.match(/correct\s+to\s+(\w+)\s+decimal/i);
        return match ? `Round to ${match[1]} decimal places` : "Solve for x";
    }
    if (/[<>≤≥]|<=|>=/i.test(text)) {
        return "Solve the inequality";
    }
    return "Solve for x";
}
function classifyAndExtractMath(text) {
    const normalizedText = text.toLowerCase().trim();
    // Detect calculus problems
    const derivativePatterns = [
        /derivative/i,
        /d\/dx/i,
        /f['\u2032\u0027]\s*\(/i,
        /differentiate/i,
        /find\s+the\s+gradient/i,
        /dy\/dx/i,
        /rate\s+of\s+change/i
    ];
    const integralPatterns = [
        /integral/i,
        /∫/i,
        /integrate/i,
        /antiderivative/i,
        /area\s+under/i,
        /find\s+the\s+area/i
    ];
    const isDerivative = derivativePatterns.some((p)=>p.test(normalizedText));
    const isIntegral = integralPatterns.some((p)=>p.test(normalizedText));
    if (isDerivative || isIntegral) {
        const expression = extractExpression(text);
        return {
            type: "calculus",
            expression: expression,
            operation: isDerivative ? "derivative" : "integral",
            additionalInfo: isDerivative ? "Find the derivative" : "Find the integral"
        };
    }
    // Detect sequences
    const sequencePattern = /(\d+)\s*[,;]\s*(\d+)\s*[,;]\s*(\d+)/;
    const sequenceMatch = text.match(sequencePattern);
    if (sequenceMatch || /sequence/i.test(normalizedText) || /series/i.test(normalizedText) || /term/i.test(normalizedText)) {
        const numbers = text.match(/\d+/g);
        if (numbers && numbers.length >= 3) {
            const sequence = numbers.slice(0, Math.min(6, numbers.length)).join(", ");
            return {
                type: "sequence",
                expression: sequence + ", ..."
            };
        }
    }
    // Detect graph/two function problems
    const graphPatterns = [
        /f\s*$$x$$.*g\s*$$x$$/i,
        /intersection/i,
        /where\s+.*\s+meet/i,
        /two\s+functions?/i
    ];
    if (graphPatterns.some((p)=>p.test(normalizedText))) {
        const expressions = extractTwoFunctions(text);
        return {
            type: "graph",
            expression: expressions,
            additionalInfo: "Find intersection points"
        };
    }
    // Detect function analysis
    const functionPatterns = [
        /f\s*$$\s*x\s*$$\s*=/i,
        /domain/i,
        /range/i,
        /asymptote/i,
        /intercept/i,
        /vertex/i
    ];
    if (functionPatterns.some((p)=>p.test(normalizedText))) {
        const expression = extractExpression(text);
        return {
            type: "function",
            expression: expression,
            additionalInfo: extractFunctionTask(text)
        };
    }
    // Default to equation
    const expression = extractExpression(text);
    return {
        type: "equation",
        expression: expression,
        additionalInfo: "Solve for x"
    };
}
function extractExpression(text) {
    let expr = text.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
    const patterns = [
        /([0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()√\s|]+\s*=\s*[0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()√\s|]+)/i,
        /f\s*$$\s*x\s*$$\s*=\s*([^\n]+)/i,
        /y\s*=\s*([^\n]+)/i,
        /([0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()\s]+\s*[<>≤≥]\s*[0-9x²³⁴⁵⁶⁷⁸⁹⁰+\-*/^()\s]+)/i
    ];
    for (const pattern of patterns){
        const match = text.match(pattern);
        if (match) {
            expr = match[1] || match[0];
            break;
        }
    }
    return normalizeExpression(expr);
}
function extractTwoFunctions(text) {
    const fMatch = text.match(/f\s*$$\s*x\s*$$\s*=\s*([^\n;]+)/i);
    const gMatch = text.match(/g\s*$$\s*x\s*$$\s*=\s*([^\n;]+)/i);
    if (fMatch && gMatch) {
        return `f(x) = ${normalizeExpression(fMatch[1].trim())}; g(x) = ${normalizeExpression(gMatch[1].trim())}`;
    }
    const yMatches = text.match(/y\s*=\s*([^\n;]+)/gi);
    if (yMatches && yMatches.length >= 2) {
        return `f(x) = ${normalizeExpression(yMatches[0].replace(/y\s*=\s*/i, ""))}; g(x) = ${normalizeExpression(yMatches[1].replace(/y\s*=\s*/i, ""))}`;
    }
    return extractExpression(text);
}
function extractFunctionTask(text) {
    const tasks = [];
    if (/domain/i.test(text)) tasks.push("domain");
    if (/range/i.test(text)) tasks.push("range");
    if (/asymptote/i.test(text)) tasks.push("asymptotes");
    if (/intercept/i.test(text)) tasks.push("intercepts");
    if (/vertex|turning/i.test(text)) tasks.push("vertex");
    return tasks.length > 0 ? `Find: ${tasks.join(", ")}` : "Analyze the function";
}
async function extractMathFromImage(imageBase64) {
    try {
        const extractedText = await extractTextWithGoogleVision(imageBase64);
        const questions = extractAllQuestions(extractedText);
        return {
            success: true,
            questions,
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
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)"); //# sourceMappingURL=server-reference.js.map
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw Object.defineProperty(new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`), "__NEXT_ERROR_CODE", {
                value: "E352",
                enumerable: false,
                configurable: true
            });
        }
    }
} //# sourceMappingURL=action-validate.js.map
}),
];

//# sourceMappingURL=_15a5b23d._.js.map