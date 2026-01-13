(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/math-solver/mode-tabs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ModeTabs",
    ()=>ModeTabs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.js [app-client] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-line.js [app-client] (ecmascript) <export default as LineChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/git-branch.js [app-client] (ecmascript) <export default as GitBranch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sigma$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sigma$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sigma.js [app-client] (ecmascript) <export default as Sigma>");
"use client";
;
;
const modes = [
    {
        id: "equation",
        label: "Equations",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/components/math-solver/mode-tabs.tsx",
            lineNumber: 13,
            columnNumber: 47
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "sequence",
        label: "Sequences",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/components/math-solver/mode-tabs.tsx",
            lineNumber: 14,
            columnNumber: 47
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "function",
        label: "Functions",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/components/math-solver/mode-tabs.tsx",
            lineNumber: 15,
            columnNumber: 47
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "graph",
        label: "Graph Analysis",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__["GitBranch"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/components/math-solver/mode-tabs.tsx",
            lineNumber: 16,
            columnNumber: 49
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "calculus",
        label: "Calculus",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sigma$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sigma$3e$__["Sigma"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/components/math-solver/mode-tabs.tsx",
            lineNumber: 17,
            columnNumber: 46
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const ModeTabs = ({ currentMode, setMode })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap gap-2 p-1 bg-muted rounded-xl",
        children: modes.map((mode)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setMode(mode.id),
                className: `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentMode === mode.id ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground hover:bg-background"}`,
                children: [
                    mode.icon,
                    mode.label
                ]
            }, mode.id, true, {
                fileName: "[project]/components/math-solver/mode-tabs.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)))
    }, void 0, false, {
        fileName: "[project]/components/math-solver/mode-tabs.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ModeTabs;
var _c;
__turbopack_context__.k.register(_c, "ModeTabs");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/actions/data:4d12e0 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"401fb7600c28371a43526ebe1584e3614cc8014806":"extractMathFromImage"},"app/actions/extract-math-from-image.ts",""] */ __turbopack_context__.s([
    "extractMathFromImage",
    ()=>extractMathFromImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var extractMathFromImage = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("401fb7600c28371a43526ebe1584e3614cc8014806", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "extractMathFromImage"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vZXh0cmFjdC1tYXRoLWZyb20taW1hZ2UudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCJcblxudHlwZSBNYXRoUHJvYmxlbVR5cGUgPSBcImVxdWF0aW9uXCIgfCBcInNlcXVlbmNlXCIgfCBcImZ1bmN0aW9uXCIgfCBcImdyYXBoXCIgfCBcImNhbGN1bHVzXCJcbnR5cGUgQ2FsY3VsdXNPcGVyYXRpb24gPSBcImRlcml2YXRpdmVcIiB8IFwiaW50ZWdyYWxcIiB8IFwibm9uZVwiXG5cbmludGVyZmFjZSBFeHRyYWN0ZWRNYXRoQ29udGVudCB7XG4gIHR5cGU6IE1hdGhQcm9ibGVtVHlwZVxuICBleHByZXNzaW9uOiBzdHJpbmdcbiAgYWRkaXRpb25hbEluZm8/OiBzdHJpbmdcbiAgZGlhZ3JhbURlc2NyaXB0aW9uPzogc3RyaW5nXG4gIG9wZXJhdGlvbj86IENhbGN1bHVzT3BlcmF0aW9uXG59XG5cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RUZXh0V2l0aEdvb2dsZVZpc2lvbihpbWFnZUJhc2U2NDogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgY29uc3QgYXBpS2V5ID0gcHJvY2Vzcy5lbnYuR09PR0xFX0NMT1VEX1ZJU0lPTl9BUElfS0VZXG5cbiAgaWYgKCFhcGlLZXkpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJHT09HTEVfQ0xPVURfVklTSU9OX0FQSV9LRVkgZW52aXJvbm1lbnQgdmFyaWFibGUgaXMgbm90IHNldFwiKVxuICB9XG5cbiAgLy8gUmVtb3ZlIGRhdGEgVVJMIHByZWZpeCBpZiBwcmVzZW50XG4gIGNvbnN0IGJhc2U2NEltYWdlID0gaW1hZ2VCYXNlNjQucmVwbGFjZSgvXmRhdGE6aW1hZ2VcXC9cXHcrO2Jhc2U2NCwvLCBcIlwiKVxuXG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goYGh0dHBzOi8vdmlzaW9uLmdvb2dsZWFwaXMuY29tL3YxL2ltYWdlczphbm5vdGF0ZT9rZXk9JHthcGlLZXl9YCwge1xuICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgaGVhZGVyczoge1xuICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgfSxcbiAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICByZXF1ZXN0czogW1xuICAgICAgICB7XG4gICAgICAgICAgaW1hZ2U6IHtcbiAgICAgICAgICAgIGNvbnRlbnQ6IGJhc2U2NEltYWdlLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgZmVhdHVyZXM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgdHlwZTogXCJURVhUX0RFVEVDVElPTlwiLFxuICAgICAgICAgICAgICBtYXhSZXN1bHRzOiAxMCxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIHR5cGU6IFwiRE9DVU1FTlRfVEVYVF9ERVRFQ1RJT05cIixcbiAgICAgICAgICAgICAgbWF4UmVzdWx0czogMTAsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIF0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0pLFxuICB9KVxuXG4gIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCByZXNwb25zZS50ZXh0KClcbiAgICB0aHJvdyBuZXcgRXJyb3IoYEdvb2dsZSBWaXNpb24gQVBJIGVycm9yOiAke3Jlc3BvbnNlLnN0YXR1c30gLSAke2Vycm9yVGV4dH1gKVxuICB9XG5cbiAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKVxuXG4gIC8vIEV4dHJhY3QgdGV4dCBmcm9tIHJlc3BvbnNlIC0gZnVsbFRleHRBbm5vdGF0aW9uIHByb3ZpZGVzIGJldHRlciBzdHJ1Y3R1cmVkIHRleHRcbiAgY29uc3QgZnVsbFRleHQgPVxuICAgIGRhdGEucmVzcG9uc2VzPy5bMF0/LmZ1bGxUZXh0QW5ub3RhdGlvbj8udGV4dCB8fCBkYXRhLnJlc3BvbnNlcz8uWzBdPy50ZXh0QW5ub3RhdGlvbnM/LlswXT8uZGVzY3JpcHRpb24gfHwgXCJcIlxuXG4gIGlmICghZnVsbFRleHQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJObyB0ZXh0IGRldGVjdGVkIGluIHRoZSBpbWFnZVwiKVxuICB9XG5cbiAgcmV0dXJuIGZ1bGxUZXh0XG59XG5cbmZ1bmN0aW9uIGNsYXNzaWZ5QW5kRXh0cmFjdE1hdGgodGV4dDogc3RyaW5nKTogRXh0cmFjdGVkTWF0aENvbnRlbnQge1xuICBjb25zdCBub3JtYWxpemVkVGV4dCA9IHRleHQudG9Mb3dlckNhc2UoKS50cmltKClcbiAgY29uc3QgbGluZXMgPSB0ZXh0XG4gICAgLnNwbGl0KFwiXFxuXCIpXG4gICAgLm1hcCgobCkgPT4gbC50cmltKCkpXG4gICAgLmZpbHRlcigobCkgPT4gbC5sZW5ndGggPiAwKVxuXG4gIC8vIERldGVjdCBjYWxjdWx1cyBwcm9ibGVtc1xuICBjb25zdCBkZXJpdmF0aXZlUGF0dGVybnMgPSBbXG4gICAgL2Rlcml2YXRpdmUvaSxcbiAgICAvZFxcL2R4L2ksXG4gICAgL2ZbJ1xcdTIwMzJcXHUwMDI3XVxccypcXCgvaSxcbiAgICAvZGlmZmVyZW50aWF0ZS9pLFxuICAgIC9maW5kXFxzK3RoZVxccytncmFkaWVudC9pLFxuICAgIC9keVxcL2R4L2ksXG4gICAgL3JhdGVcXHMrb2ZcXHMrY2hhbmdlL2ksXG4gIF1cbiAgY29uc3QgaW50ZWdyYWxQYXR0ZXJucyA9IFsvaW50ZWdyYWwvaSwgL+KIqy9pLCAvaW50ZWdyYXRlL2ksIC9hbnRpZGVyaXZhdGl2ZS9pLCAvYXJlYVxccyt1bmRlci9pLCAvZmluZFxccyt0aGVcXHMrYXJlYS9pXVxuXG4gIGNvbnN0IGlzRGVyaXZhdGl2ZSA9IGRlcml2YXRpdmVQYXR0ZXJucy5zb21lKChwKSA9PiBwLnRlc3Qobm9ybWFsaXplZFRleHQpKVxuICBjb25zdCBpc0ludGVncmFsID0gaW50ZWdyYWxQYXR0ZXJucy5zb21lKChwKSA9PiBwLnRlc3Qobm9ybWFsaXplZFRleHQpKVxuXG4gIGlmIChpc0Rlcml2YXRpdmUgfHwgaXNJbnRlZ3JhbCkge1xuICAgIGNvbnN0IGV4cHJlc3Npb24gPSBleHRyYWN0RXhwcmVzc2lvbih0ZXh0KVxuICAgIHJldHVybiB7XG4gICAgICB0eXBlOiBcImNhbGN1bHVzXCIsXG4gICAgICBleHByZXNzaW9uOiBleHByZXNzaW9uLFxuICAgICAgb3BlcmF0aW9uOiBpc0Rlcml2YXRpdmUgPyBcImRlcml2YXRpdmVcIiA6IFwiaW50ZWdyYWxcIixcbiAgICAgIGFkZGl0aW9uYWxJbmZvOiBpc0Rlcml2YXRpdmUgPyBcIkZpbmQgdGhlIGRlcml2YXRpdmVcIiA6IFwiRmluZCB0aGUgaW50ZWdyYWxcIixcbiAgICB9XG4gIH1cblxuICAvLyBEZXRlY3Qgc2VxdWVuY2VzIChudW1iZXJzIHNlcGFyYXRlZCBieSBjb21tYXMgd2l0aCBwYXR0ZXJuKVxuICBjb25zdCBzZXF1ZW5jZVBhdHRlcm4gPSAvKFxcZCspXFxzKlssO11cXHMqKFxcZCspXFxzKlssO11cXHMqKFxcZCspL1xuICBjb25zdCBzZXF1ZW5jZU1hdGNoID0gdGV4dC5tYXRjaChzZXF1ZW5jZVBhdHRlcm4pXG4gIGlmIChcbiAgICBzZXF1ZW5jZU1hdGNoIHx8XG4gICAgL3NlcXVlbmNlL2kudGVzdChub3JtYWxpemVkVGV4dCkgfHxcbiAgICAvc2VyaWVzL2kudGVzdChub3JtYWxpemVkVGV4dCkgfHxcbiAgICAvdGVybS9pLnRlc3Qobm9ybWFsaXplZFRleHQpIHx8XG4gICAgL250aC9pLnRlc3Qobm9ybWFsaXplZFRleHQpXG4gICkge1xuICAgIGNvbnN0IG51bWJlcnMgPSB0ZXh0Lm1hdGNoKC9cXGQrL2cpXG4gICAgaWYgKG51bWJlcnMgJiYgbnVtYmVycy5sZW5ndGggPj0gMykge1xuICAgICAgY29uc3Qgc2VxdWVuY2UgPSBudW1iZXJzLnNsaWNlKDAsIE1hdGgubWluKDYsIG51bWJlcnMubGVuZ3RoKSkuam9pbihcIiwgXCIpXG4gICAgICBsZXQgYWRkaXRpb25hbEluZm8gPSBcIlwiXG5cbiAgICAgIC8vIENoZWNrIGZvciBzcGVjaWZpYyByZXF1ZXN0c1xuICAgICAgY29uc3QgdGVybU1hdGNoID0gdGV4dC5tYXRjaCgvKFxcZCspKD86dGh8c3R8bmR8cmQpXFxzKnRlcm0vaSlcbiAgICAgIGlmICh0ZXJtTWF0Y2gpIHtcbiAgICAgICAgYWRkaXRpb25hbEluZm8gPSBgRmluZCB0aGUgJHt0ZXJtTWF0Y2hbMV19dGggdGVybWBcbiAgICAgIH1cbiAgICAgIGNvbnN0IHN1bU1hdGNoID0gdGV4dC5tYXRjaCgvc3VtXFxzKyg/Om9mXFxzKyk/KD86dGhlXFxzKyk/KD86Zmlyc3RcXHMrKT8oXFxkKykvaSlcbiAgICAgIGlmIChzdW1NYXRjaCkge1xuICAgICAgICBhZGRpdGlvbmFsSW5mbyA9IGBGaW5kIHRoZSBzdW0gb2YgJHtzdW1NYXRjaFsxXX0gdGVybXNgXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHR5cGU6IFwic2VxdWVuY2VcIixcbiAgICAgICAgZXhwcmVzc2lvbjogc2VxdWVuY2UgKyBcIiwgLi4uXCIsXG4gICAgICAgIGFkZGl0aW9uYWxJbmZvOiBhZGRpdGlvbmFsSW5mbyB8fCB1bmRlZmluZWQsXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRGV0ZWN0IGZ1bmN0aW9uIGFuYWx5c2lzXG4gIGNvbnN0IGZ1bmN0aW9uUGF0dGVybnMgPSBbXG4gICAgL2ZcXHMqJCRcXHMqeFxccyokJFxccyo9L2ksXG4gICAgL2dcXHMqJCRcXHMqeFxccyokJFxccyo9L2ksXG4gICAgL3lcXHMqPS9pLFxuICAgIC9kb21haW4vaSxcbiAgICAvcmFuZ2UvaSxcbiAgICAvYXN5bXB0b3RlL2ksXG4gICAgL2ludGVyY2VwdC9pLFxuICAgIC92ZXJ0ZXgvaSxcbiAgICAvdHVybmluZ1xccypwb2ludC9pLFxuICAgIC9heGlzXFxzK29mXFxzK3N5bW1ldHJ5L2ksXG4gIF1cblxuICAvLyBEZXRlY3QgZ3JhcGgvdHdvIGZ1bmN0aW9uIHByb2JsZW1zXG4gIGNvbnN0IGdyYXBoUGF0dGVybnMgPSBbXG4gICAgL2ZcXHMqJCRcXHMqeFxccyokJC4qZ1xccyokJFxccyp4XFxzKiQkL2ksXG4gICAgL2ludGVyc2VjdGlvbi9pLFxuICAgIC93aGVyZVxccysuKlxccyttZWV0L2ksXG4gICAgL3BvaW50cz9cXHMrb2ZcXHMraW50ZXJzZWN0aW9uL2ksXG4gICAgL3NrZXRjaFxccysoPzp0aGVcXHMrKT9ncmFwaHM/L2ksXG4gICAgL3R3b1xccytmdW5jdGlvbnM/L2ksXG4gIF1cblxuICBpZiAoZ3JhcGhQYXR0ZXJucy5zb21lKChwKSA9PiBwLnRlc3Qobm9ybWFsaXplZFRleHQpKSkge1xuICAgIGNvbnN0IGV4cHJlc3Npb25zID0gZXh0cmFjdFR3b0Z1bmN0aW9ucyh0ZXh0KVxuICAgIHJldHVybiB7XG4gICAgICB0eXBlOiBcImdyYXBoXCIsXG4gICAgICBleHByZXNzaW9uOiBleHByZXNzaW9ucyxcbiAgICAgIGFkZGl0aW9uYWxJbmZvOiBcIkZpbmQgaW50ZXJzZWN0aW9uIHBvaW50c1wiLFxuICAgIH1cbiAgfVxuXG4gIGlmIChmdW5jdGlvblBhdHRlcm5zLnNvbWUoKHApID0+IHAudGVzdChub3JtYWxpemVkVGV4dCkpKSB7XG4gICAgY29uc3QgZXhwcmVzc2lvbiA9IGV4dHJhY3RFeHByZXNzaW9uKHRleHQpXG4gICAgcmV0dXJuIHtcbiAgICAgIHR5cGU6IFwiZnVuY3Rpb25cIixcbiAgICAgIGV4cHJlc3Npb246IGV4cHJlc3Npb24sXG4gICAgICBhZGRpdGlvbmFsSW5mbzogZXh0cmFjdEZ1bmN0aW9uVGFzayh0ZXh0KSxcbiAgICB9XG4gIH1cblxuICAvLyBEZWZhdWx0IHRvIGVxdWF0aW9uXG4gIGNvbnN0IGV4cHJlc3Npb24gPSBleHRyYWN0RXhwcmVzc2lvbih0ZXh0KVxuICByZXR1cm4ge1xuICAgIHR5cGU6IFwiZXF1YXRpb25cIixcbiAgICBleHByZXNzaW9uOiBleHByZXNzaW9uLFxuICAgIGFkZGl0aW9uYWxJbmZvOiBcIlNvbHZlIGZvciB4XCIsXG4gIH1cbn1cblxuZnVuY3Rpb24gZXh0cmFjdEV4cHJlc3Npb24odGV4dDogc3RyaW5nKTogc3RyaW5nIHtcbiAgLy8gQ2xlYW4gdXAgdGhlIHRleHRcbiAgbGV0IGV4cHIgPSB0ZXh0LnJlcGxhY2UoL1xcbi9nLCBcIiBcIikucmVwbGFjZSgvXFxzKy9nLCBcIiBcIikudHJpbSgpXG5cbiAgLy8gRmluZCBlcXVhdGlvbiBwYXR0ZXJuc1xuICBjb25zdCBwYXR0ZXJucyA9IFtcbiAgICAvLyBTdGFuZGFyZCBlcXVhdGlvbiBwYXR0ZXJuc1xuICAgIC8oWzAtOXjCssKz4oG04oG14oG24oG34oG44oG54oGwK1xcLSovXiQkJCRcXHN8XStcXHMqPVxccypbMC05eMKywrPigbTigbXigbbigbfigbjigbnigbArXFwtKi9eJCQkJFxcc3xdKykvaSxcbiAgICAvLyBGdW5jdGlvbiBkZWZpbml0aW9uXG4gICAgL2ZcXHMqJCRcXHMqeFxccyokJFxccyo9XFxzKihbXlxcbl0rKS9pLFxuICAgIC95XFxzKj1cXHMqKFteXFxuXSspL2ksXG4gICAgLy8gSW5lcXVhbGl0eVxuICAgIC8oWzAtOXjCssKz4oG04oG14oG24oG34oG44oG54oGwK1xcLSovXiQkJCRcXHNdK1xccypbPD7iiaTiiaVdXFxzKlswLTl4wrLCs+KBtOKBteKBtuKBt+KBuOKBueKBsCtcXC0qL14kJCQkXFxzXSspL2ksXG4gIF1cblxuICBmb3IgKGNvbnN0IHBhdHRlcm4gb2YgcGF0dGVybnMpIHtcbiAgICBjb25zdCBtYXRjaCA9IHRleHQubWF0Y2gocGF0dGVybilcbiAgICBpZiAobWF0Y2gpIHtcbiAgICAgIGV4cHIgPSBtYXRjaFsxXSB8fCBtYXRjaFswXVxuICAgICAgYnJlYWtcbiAgICB9XG4gIH1cblxuICAvLyBOb3JtYWxpemUgbWF0aGVtYXRpY2FsIHN5bWJvbHNcbiAgZXhwciA9IGV4cHJcbiAgICAucmVwbGFjZSgvwrIvZywgXCJeMlwiKVxuICAgIC5yZXBsYWNlKC/Csy9nLCBcIl4zXCIpXG4gICAgLnJlcGxhY2UoL+KBtC9nLCBcIl40XCIpXG4gICAgLnJlcGxhY2UoL8OXL2csIFwiKlwiKVxuICAgIC5yZXBsYWNlKC/Dty9nLCBcIi9cIilcbiAgICAucmVwbGFjZSgv4oiSL2csIFwiLVwiKVxuICAgIC5yZXBsYWNlKC/iiaQvZywgXCI8PVwiKVxuICAgIC5yZXBsYWNlKC/iiaUvZywgXCI+PVwiKVxuICAgIC5yZXBsYWNlKC9cXHMrL2csIFwiIFwiKVxuICAgIC50cmltKClcblxuICByZXR1cm4gZXhwclxufVxuXG5mdW5jdGlvbiBleHRyYWN0VHdvRnVuY3Rpb25zKHRleHQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGZNYXRjaCA9IHRleHQubWF0Y2goL2ZcXHMqJCRcXHMqeFxccyokJFxccyo9XFxzKihbXlxcbjtdKykvaSlcbiAgY29uc3QgZ01hdGNoID0gdGV4dC5tYXRjaCgvZ1xccyokJFxccyp4XFxzKiQkXFxzKj1cXHMqKFteXFxuO10rKS9pKVxuXG4gIGlmIChmTWF0Y2ggJiYgZ01hdGNoKSB7XG4gICAgcmV0dXJuIGBmKHgpID0gJHtmTWF0Y2hbMV0udHJpbSgpfTsgZyh4KSA9ICR7Z01hdGNoWzFdLnRyaW0oKX1gXG4gIH1cblxuICAvLyBUcnkgdG8gZmluZCB0d28geT0gZXF1YXRpb25zXG4gIGNvbnN0IHlNYXRjaGVzID0gdGV4dC5tYXRjaCgveVxccyo9XFxzKihbXlxcbjtdKykvZ2kpXG4gIGlmICh5TWF0Y2hlcyAmJiB5TWF0Y2hlcy5sZW5ndGggPj0gMikge1xuICAgIHJldHVybiBgZih4KSA9ICR7eU1hdGNoZXNbMF0ucmVwbGFjZSgveVxccyo9XFxzKi9pLCBcIlwiKS50cmltKCl9OyBnKHgpID0gJHt5TWF0Y2hlc1sxXS5yZXBsYWNlKC95XFxzKj1cXHMqL2ksIFwiXCIpLnRyaW0oKX1gXG4gIH1cblxuICByZXR1cm4gZXh0cmFjdEV4cHJlc3Npb24odGV4dClcbn1cblxuZnVuY3Rpb24gZXh0cmFjdEZ1bmN0aW9uVGFzayh0ZXh0OiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCB0YXNrcyA9IFtdXG5cbiAgaWYgKC9kb21haW4vaS50ZXN0KHRleHQpKSB0YXNrcy5wdXNoKFwiZG9tYWluXCIpXG4gIGlmICgvcmFuZ2UvaS50ZXN0KHRleHQpKSB0YXNrcy5wdXNoKFwicmFuZ2VcIilcbiAgaWYgKC9hc3ltcHRvdGUvaS50ZXN0KHRleHQpKSB0YXNrcy5wdXNoKFwiYXN5bXB0b3Rlc1wiKVxuICBpZiAoL2ludGVyY2VwdC9pLnRlc3QodGV4dCkpIHRhc2tzLnB1c2goXCJpbnRlcmNlcHRzXCIpXG4gIGlmICgvdmVydGV4fHR1cm5pbmcvaS50ZXN0KHRleHQpKSB0YXNrcy5wdXNoKFwidmVydGV4XCIpXG4gIGlmICgvYXhpc1xccytvZlxccytzeW1tZXRyeS9pLnRlc3QodGV4dCkpIHRhc2tzLnB1c2goXCJheGlzIG9mIHN5bW1ldHJ5XCIpXG5cbiAgcmV0dXJuIHRhc2tzLmxlbmd0aCA+IDAgPyBgRmluZDogJHt0YXNrcy5qb2luKFwiLCBcIil9YCA6IFwiQW5hbHl6ZSB0aGUgZnVuY3Rpb25cIlxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZXh0cmFjdE1hdGhGcm9tSW1hZ2UoaW1hZ2VCYXNlNjQ6IHN0cmluZyk6IFByb21pc2U8e1xuICBzdWNjZXNzOiBib29sZWFuXG4gIGNvbnRlbnQ/OiBFeHRyYWN0ZWRNYXRoQ29udGVudFxuICByYXdUZXh0Pzogc3RyaW5nXG4gIGVycm9yPzogc3RyaW5nXG59PiB7XG4gIHRyeSB7XG4gICAgLy8gU3RlcCAxOiBFeHRyYWN0IHRleHQgdXNpbmcgR29vZ2xlIENsb3VkIFZpc2lvblxuICAgIGNvbnN0IGV4dHJhY3RlZFRleHQgPSBhd2FpdCBleHRyYWN0VGV4dFdpdGhHb29nbGVWaXNpb24oaW1hZ2VCYXNlNjQpXG5cbiAgICAvLyBTdGVwIDI6IENsYXNzaWZ5IGFuZCBzdHJ1Y3R1cmUgdXNpbmcgcGF0dGVybiBtYXRjaGluZ1xuICAgIGNvbnN0IGNvbnRlbnQgPSBjbGFzc2lmeUFuZEV4dHJhY3RNYXRoKGV4dHJhY3RlZFRleHQpXG5cbiAgICByZXR1cm4ge1xuICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgIGNvbnRlbnQsXG4gICAgICByYXdUZXh0OiBleHRyYWN0ZWRUZXh0LFxuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZXh0cmFjdGluZyBtYXRoIGZyb20gaW1hZ2U6XCIsIGVycm9yKVxuICAgIHJldHVybiB7XG4gICAgICBzdWNjZXNzOiBmYWxzZSxcbiAgICAgIGVycm9yOiBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6IFwiRmFpbGVkIHRvIGV4dHJhY3QgbWF0aCBmcm9tIGltYWdlXCIsXG4gICAgfVxuICB9XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Im9UQTRQc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/image-upload.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ImageUpload",
    ()=>ImageUpload
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as ImageIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$data$3a$4d12e0__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/actions/data:4d12e0 [app-client] (ecmascript) <text/javascript>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function ImageUpload({ onExtracted, setMode, setCalculusOperation }) {
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [preview, setPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const processImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ImageUpload.useCallback[processImage]": async (file)=>{
            setError(null);
            setIsProcessing(true);
            try {
                const reader = new FileReader();
                reader.onload = ({
                    "ImageUpload.useCallback[processImage]": async (e)=>{
                        const base64 = e.target?.result;
                        setPreview(base64);
                        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$data$3a$4d12e0__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["extractMathFromImage"])(base64);
                        if (result.success && result.content) {
                            setMode(result.content.type);
                            if (result.content.type === "calculus" && setCalculusOperation) {
                                const op = result.content.operation;
                                if (op === "derivative" || op === "integral") {
                                    setCalculusOperation(op);
                                }
                            }
                            onExtracted(result.content);
                            setIsOpen(false);
                            setPreview(null);
                        } else {
                            setError(result.error || "Could not extract math from image");
                        }
                        setIsProcessing(false);
                    }
                })["ImageUpload.useCallback[processImage]"];
                reader.readAsDataURL(file);
            } catch  {
                setError("Failed to process image");
                setIsProcessing(false);
            }
        }
    }["ImageUpload.useCallback[processImage]"], [
        onExtracted,
        setMode,
        setCalculusOperation
    ]);
    const handleDrop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ImageUpload.useCallback[handleDrop]": (e)=>{
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith("image/")) {
                processImage(file);
            } else {
                setError("Please drop an image file");
            }
        }
    }["ImageUpload.useCallback[handleDrop]"], [
        processImage
    ]);
    const handleFileChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            processImage(file);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageUpload.useEffect": ()=>{
            if (!isOpen) return;
            const handlePaste = {
                "ImageUpload.useEffect.handlePaste": (e)=>{
                    const items = e.clipboardData?.items;
                    if (items) {
                        for (const item of items){
                            if (item.type.startsWith("image/")) {
                                const file = item.getAsFile();
                                if (file) {
                                    processImage(file);
                                }
                            }
                        }
                    }
                }
            }["ImageUpload.useEffect.handlePaste"];
            document.addEventListener("paste", handlePaste);
            return ({
                "ImageUpload.useEffect": ()=>document.removeEventListener("paste", handlePaste)
            })["ImageUpload.useEffect"];
        }
    }["ImageUpload.useEffect"], [
        isOpen,
        processImage
    ]);
    if (!isOpen) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "outline",
            onClick: ()=>setIsOpen(true),
            className: "flex items-center gap-2 bg-gradient-to-r from-violet-500/10 to-purple-500/10 border-violet-300 dark:border-violet-700 hover:from-violet-500/20 hover:to-purple-500/20",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                    className: "w-4 h-4 text-violet-600 dark:text-violet-400"
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/image-upload.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-violet-700 dark:text-violet-300",
                    children: "Scan Image"
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/image-upload.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                    className: "w-3 h-3 text-violet-500"
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/image-upload.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/math-solver/image-upload.tsx",
            lineNumber: 112,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between p-4 border-b border-border",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageIcon$3e$__["ImageIcon"], {
                                    className: "w-5 h-5 text-primary"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-foreground",
                                    children: "Extract Math from Image"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                setIsOpen(false);
                                setPreview(null);
                                setError(null);
                            },
                            className: "p-1 hover:bg-muted rounded-full transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/components/math-solver/image-upload.tsx",
                                lineNumber: 141,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/image-upload.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6",
                    children: [
                        preview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative rounded-lg overflow-hidden border border-border",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: preview || "/placeholder.svg",
                                            alt: "Preview",
                                            className: "w-full max-h-64 object-contain bg-muted"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 150,
                                            columnNumber: 17
                                        }, this),
                                        isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-black/50 flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col items-center gap-2 text-white",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "w-8 h-8 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/math-solver/image-upload.tsx",
                                                        lineNumber: 158,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm",
                                                        children: "Analyzing image..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/math-solver/image-upload.tsx",
                                                        lineNumber: 159,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/math-solver/image-upload.tsx",
                                                lineNumber: 157,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 156,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 149,
                                    columnNumber: 15
                                }, this),
                                !isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>{
                                        setPreview(null);
                                        setError(null);
                                    },
                                    variant: "outline",
                                    className: "w-full",
                                    children: "Choose Different Image"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 165,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 148,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onDragOver: (e)=>{
                                e.preventDefault();
                                setIsDragging(true);
                            },
                            onDragLeave: ()=>setIsDragging(false),
                            onDrop: handleDrop,
                            onClick: ()=>fileInputRef.current?.click(),
                            className: `border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    ref: fileInputRef,
                                    type: "file",
                                    accept: "image/*",
                                    onChange: handleFileChange,
                                    className: "hidden"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 192,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                    className: `w-12 h-12 mx-auto mb-4 ${isDragging ? "text-primary" : "text-muted-foreground"}`
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 193,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-foreground font-medium mb-1",
                                    children: "Drop an image here or click to upload"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 194,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Supports: PNG, JPG, JPEG, WebP"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 195,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground mt-2",
                                    children: "You can also paste from clipboard (Ctrl+V)"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 196,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 178,
                            columnNumber: 13
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 201,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4 p-3 bg-muted/50 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground font-medium mb-2",
                                    children: "Tips for best results:"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 208,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "text-xs text-muted-foreground space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: "• Use clear, well-lit photos of math problems"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 210,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: "• Works with handwritten or printed equations"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 211,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: "• Can recognize graphs, diagrams, and sequences"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 212,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: "• Supports equations, functions, calculus, and more"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/image-upload.tsx",
                                            lineNumber: 213,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/math-solver/image-upload.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/image-upload.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/image-upload.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/math-solver/image-upload.tsx",
            lineNumber: 126,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/math-solver/image-upload.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(ImageUpload, "mX9XVJRdOvCbmuy72ZrFEv06p5c=");
_c = ImageUpload;
var _c;
__turbopack_context__.k.register(_c, "ImageUpload");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/input-panels.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputPanel",
    ()=>InputPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.js [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$image$2d$upload$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/image-upload.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
const InputPanel = ({ mode, equationInput, setEquationInput, sequenceInput, setSequenceInput, functionInput, setFunctionInput, calculusInput, setCalculusInput, calculusOperation, setCalculusOperation, graphInput, setGraphInput, detailedMode, setDetailedMode, isAnimating, onSolve, onReset, setMode })=>{
    const getPlaceholder = ()=>{
        switch(mode){
            case "equation":
                return "e.g., 2x + 5 = 13, x² - 4x + 3 = 0, |2x - 3| = 5";
            case "sequence":
                return "e.g., 5, 7, 9, ..., 93 or 2, 6, 18, ...";
            case "function":
                return "e.g., 2x + 3, x² - 4x + 1, 4/(x-2) + 3";
            case "calculus":
                return "e.g., 3x^2 + 2x - 5";
            case "graph":
                return "e.g., f(x) = 2x + 1; g(x) = x² - 3";
            default:
                return "";
        }
    };
    const getExamples = ()=>{
        switch(mode){
            case "equation":
                return [
                    "2x + 5 = 13",
                    "x² - 4x + 3 = 0",
                    "2^(x+1) = 16",
                    "|3x - 6| = 9",
                    "log₂(x) = 4"
                ];
            case "sequence":
                return [
                    "5, 7, 9, ..., 93",
                    "2, 6, 18, ...",
                    "3, 6, 12, 24, ..."
                ];
            case "function":
                return [
                    "2x + 3",
                    "x² - 4x + 1",
                    "4/(x-2) + 3"
                ];
            case "calculus":
                return [
                    "3x^2 + 2x - 5",
                    "x^3 - 2x^2 + x",
                    "5x^4 - 3x + 1"
                ];
            case "graph":
                return [
                    "f(x) = 2x + 1; g(x) = x² - 3",
                    "y = x; y = 4 - x²",
                    "f(x) = x²; g(x) = 2x"
                ];
            default:
                return [];
        }
    };
    const getValue = ()=>{
        switch(mode){
            case "equation":
                return equationInput;
            case "sequence":
                return sequenceInput;
            case "function":
                return functionInput;
            case "calculus":
                return calculusInput;
            case "graph":
                return graphInput;
            default:
                return "";
        }
    };
    const setValue = (v)=>{
        switch(mode){
            case "equation":
                setEquationInput?.(v);
                break;
            case "sequence":
                setSequenceInput?.(v);
                break;
            case "function":
                setFunctionInput?.(v);
                break;
            case "calculus":
                setCalculusInput?.(v);
                break;
            case "graph":
                setGraphInput?.(v);
                break;
        }
    };
    const getLabel = ()=>{
        switch(mode){
            case "equation":
                return "Enter Equation";
            case "sequence":
                return "Enter Sequence";
            case "function":
                return "Enter Function";
            case "calculus":
                return "Enter Function";
            case "graph":
                return "Enter Two Functions";
            default:
                return "Enter Expression";
        }
    };
    const handleExtracted = (content)=>{
        setValue(content.expression);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4 p-6 bg-card rounded-xl border border-border shadow-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-medium text-foreground",
                        children: getLabel()
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$image$2d$upload$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ImageUpload"], {
                        onExtracted: handleExtracted,
                        setMode: setMode,
                        setCalculusOperation: setCalculusOperation
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/input-panels.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    value: getValue(),
                    onChange: (e)=>setValue(e.target.value),
                    placeholder: getPlaceholder(),
                    className: "w-full px-4 py-3 text-lg font-mono bg-background border-2 border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/input-panels.tsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/math-solver/input-panels.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            mode === "calculus" && calculusOperation && setCalculusOperation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setCalculusOperation("derivative"),
                        className: `flex-1 py-2 px-4 rounded-lg font-medium transition-all ${calculusOperation === "derivative" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`,
                        children: "Derivative (f')"
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setCalculusOperation("integral"),
                        className: `flex-1 py-2 px-4 rounded-lg font-medium transition-all ${calculusOperation === "integral" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`,
                        children: "Integral (∫)"
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/input-panels.tsx",
                lineNumber: 167,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs text-muted-foreground",
                        children: "Examples: "
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2 mt-1",
                        children: getExamples().map((ex, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setValue(ex),
                                className: "px-2 py-1 text-xs bg-muted hover:bg-muted/80 rounded text-muted-foreground hover:text-foreground transition-colors",
                                children: ex
                            }, i, false, {
                                fileName: "[project]/components/math-solver/input-panels.tsx",
                                lineNumber: 196,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/input-panels.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onSolve,
                        disabled: isAnimating,
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/math-solver/input-panels.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            "Solve"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onReset,
                        variant: "outline",
                        className: "flex items-center gap-2 bg-transparent",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/math-solver/input-panels.tsx",
                                lineNumber: 215,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            "Reset"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 214,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setDetailedMode(!detailedMode),
                        className: `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${detailedMode ? "bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700" : "bg-muted text-muted-foreground hover:bg-muted/80"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/math-solver/input-panels.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            detailedMode ? "Detailed Mode ON" : "Detailed Mode"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/math-solver/input-panels.tsx",
                        lineNumber: 219,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/input-panels.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/math-solver/input-panels.tsx",
        lineNumber: 148,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = InputPanel;
var _c;
__turbopack_context__.k.register(_c, "InputPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/animation-components.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnimatedEquationPart",
    ()=>AnimatedEquationPart,
    "AnimatedGraph",
    ()=>AnimatedGraph,
    "Typewriter",
    ()=>Typewriter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
const Typewriter = ({ text, speed = 50, className = "" })=>{
    _s();
    const [displayText, setDisplayText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Typewriter.useEffect": ()=>{
            setDisplayText("");
            setCurrentIndex(0);
        }
    }["Typewriter.useEffect"], [
        text
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Typewriter.useEffect": ()=>{
            if (currentIndex < text.length) {
                const timer = setTimeout({
                    "Typewriter.useEffect.timer": ()=>{
                        setDisplayText({
                            "Typewriter.useEffect.timer": (prev)=>prev + text[currentIndex]
                        }["Typewriter.useEffect.timer"]);
                        setCurrentIndex(currentIndex + 1);
                    }
                }["Typewriter.useEffect.timer"], speed);
                return ({
                    "Typewriter.useEffect": ()=>clearTimeout(timer)
                })["Typewriter.useEffect"];
            }
        }
    }["Typewriter.useEffect"], [
        currentIndex,
        text,
        speed
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: className,
        children: [
            displayText,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "animate-pulse",
                children: "|"
            }, void 0, false, {
                fileName: "[project]/components/math-solver/animation-components.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/math-solver/animation-components.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Typewriter, "0hE0zm3JUS/xZAaAxmzh8mpn+xo=");
_c = Typewriter;
const AnimatedEquationPart = ({ children, delay = 0, animate = true, moveFrom = null })=>{
    _s1();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!animate);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedEquationPart.useEffect": ()=>{
            if (animate) {
                const timer = setTimeout({
                    "AnimatedEquationPart.useEffect.timer": ()=>setIsVisible(true)
                }["AnimatedEquationPart.useEffect.timer"], delay);
                return ({
                    "AnimatedEquationPart.useEffect": ()=>clearTimeout(timer)
                })["AnimatedEquationPart.useEffect"];
            }
        }
    }["AnimatedEquationPart.useEffect"], [
        animate,
        delay
    ]);
    let animationClass = "";
    if (moveFrom === "left") {
        animationClass = isVisible ? "translate-x-0 opacity-100" : "-translate-x-32 opacity-0";
    } else if (moveFrom === "right") {
        animationClass = isVisible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0";
    } else if (moveFrom === "down") {
        animationClass = isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0";
    } else {
        animationClass = isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0";
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-block transition-all duration-700 ease-out ${animationClass}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/math-solver/animation-components.tsx",
        lineNumber: 75,
        columnNumber: 10
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(AnimatedEquationPart, "VGc58Ebh4QXSkmPq5VkvLcT+ovA=");
_c1 = AnimatedEquationPart;
const AnimatedGraph = ({ functionData, animate = true })=>{
    _s2();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedGraph.useEffect": ()=>{
            if (!animate) {
                setProgress(1);
                return;
            }
            let startTime = null;
            const duration = 3000;
            const animateProgress = {
                "AnimatedGraph.useEffect.animateProgress": (timestamp)=>{
                    if (!startTime) startTime = timestamp;
                    const elapsed = timestamp - startTime;
                    const newProgress = Math.min(elapsed / duration, 1);
                    setProgress(newProgress);
                    if (newProgress < 1) {
                        requestAnimationFrame(animateProgress);
                    }
                }
            }["AnimatedGraph.useEffect.animateProgress"];
            requestAnimationFrame(animateProgress);
        }
    }["AnimatedGraph.useEffect"], [
        animate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedGraph.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas || !functionData) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const width = canvas.width;
            const height = canvas.height;
            // Clear canvas
            ctx.fillStyle = "#f8fafc";
            ctx.fillRect(0, 0, width, height);
            // Setup coordinate system
            const xMin = functionData.xMin || -10;
            const xMax = functionData.xMax || 10;
            const yMin = functionData.yMin || -10;
            const yMax = functionData.yMax || 10;
            const xScale = width / (xMax - xMin);
            const yScale = height / (yMax - yMin);
            const toCanvasX = {
                "AnimatedGraph.useEffect.toCanvasX": (x)=>(x - xMin) * xScale
            }["AnimatedGraph.useEffect.toCanvasX"];
            const toCanvasY = {
                "AnimatedGraph.useEffect.toCanvasY": (y)=>height - (y - yMin) * yScale
            }["AnimatedGraph.useEffect.toCanvasY"];
            // Draw grid
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 0.5;
            for(let x = Math.ceil(xMin); x <= xMax; x++){
                if (x === 0) continue;
                ctx.beginPath();
                ctx.moveTo(toCanvasX(x), 0);
                ctx.lineTo(toCanvasX(x), height);
                ctx.stroke();
            }
            for(let y = Math.ceil(yMin); y <= yMax; y++){
                if (y === 0) continue;
                ctx.beginPath();
                ctx.moveTo(0, toCanvasY(y));
                ctx.lineTo(width, toCanvasY(y));
                ctx.stroke();
            }
            // Draw axes
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, toCanvasY(0));
            ctx.lineTo(width, toCanvasY(0));
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(toCanvasX(0), 0);
            ctx.lineTo(toCanvasX(0), height);
            ctx.stroke();
            // Axis labels
            ctx.fillStyle = "#475569";
            ctx.font = "12px sans-serif";
            ctx.fillText("x", width - 20, toCanvasY(0) - 10);
            ctx.fillText("y", toCanvasX(0) + 10, 20);
            // Phase 1: Draw asymptotes (0-30%)
            if (progress > 0 && (functionData.verticalAsymptote !== undefined || functionData.horizontalAsymptote !== undefined)) {
                const asymptoteProgress = Math.min(progress / 0.3, 1);
                ctx.setLineDash([
                    5,
                    5
                ]);
                ctx.strokeStyle = "#dc2626";
                ctx.lineWidth = 2;
                if (functionData.verticalAsymptote !== undefined) {
                    const vx = toCanvasX(functionData.verticalAsymptote);
                    ctx.beginPath();
                    ctx.moveTo(vx, height);
                    ctx.lineTo(vx, height - height * asymptoteProgress);
                    ctx.stroke();
                    if (asymptoteProgress > 0.5) {
                        ctx.fillStyle = "#dc2626";
                        ctx.font = "bold 14px sans-serif";
                        ctx.fillText(`x = ${functionData.verticalAsymptote}`, vx + 5, 20);
                    }
                }
                if (functionData.horizontalAsymptote !== undefined) {
                    const hy = toCanvasY(functionData.horizontalAsymptote);
                    ctx.beginPath();
                    ctx.moveTo(0, hy);
                    ctx.lineTo(width * asymptoteProgress, hy);
                    ctx.stroke();
                    if (asymptoteProgress > 0.5) {
                        ctx.fillStyle = "#dc2626";
                        ctx.font = "bold 14px sans-serif";
                        ctx.fillText(`y = ${functionData.horizontalAsymptote}`, 10, hy - 5);
                    }
                }
                ctx.setLineDash([]);
            }
            // Phase 2: Draw function curves (30-80%)
            if (progress > 0.3 && (functionData.plotFunction || functionData.functions)) {
                const curveProgress = Math.min((progress - 0.3) / 0.5, 1);
                const functionsToPlot = functionData.functions || [
                    {
                        plotFunction: functionData.plotFunction,
                        color: "#3b82f6",
                        name: "f",
                        label: functionData.label
                    }
                ];
                functionsToPlot.forEach({
                    "AnimatedGraph.useEffect": (func, funcIdx)=>{
                        const funcDelay = funcIdx * 0.3;
                        const funcProgress = Math.max(0, Math.min(1, (curveProgress - funcDelay) / 0.7));
                        if (funcProgress > 0) {
                            ctx.strokeStyle = func.color || "#3b82f6";
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            let started = false;
                            const steps = 500;
                            const drawUpTo = Math.floor(steps * funcProgress);
                            for(let i = 0; i <= drawUpTo; i++){
                                const t = i / steps;
                                const x = xMin + t * (xMax - xMin);
                                try {
                                    const y = func.plotFunction(x);
                                    if (functionData.verticalAsymptote && Math.abs(x - functionData.verticalAsymptote) < 0.1) {
                                        started = false;
                                        continue;
                                    }
                                    if (Math.abs(y) > 1000 || isNaN(y) || !isFinite(y)) {
                                        started = false;
                                        continue;
                                    }
                                    const canvasX = toCanvasX(x);
                                    const canvasY = toCanvasY(y);
                                    if (!started) {
                                        ctx.moveTo(canvasX, canvasY);
                                        started = true;
                                    } else {
                                        ctx.lineTo(canvasX, canvasY);
                                    }
                                } catch  {
                                    started = false;
                                }
                            }
                            ctx.stroke();
                            if (funcProgress > 0.5 && func.label) {
                                ctx.fillStyle = func.color;
                                ctx.font = "bold 14px sans-serif";
                                ctx.globalAlpha = funcProgress;
                                ctx.fillText(func.label, width - 150, funcIdx * 20 + 50);
                                ctx.globalAlpha = 1;
                            }
                        }
                    }
                }["AnimatedGraph.useEffect"]);
            }
            // Phase 3: Draw key points (80-100%)
            if (progress > 0.8 && functionData.keyPoints) {
                const pointProgress = (progress - 0.8) / 0.2;
                functionData.keyPoints.forEach({
                    "AnimatedGraph.useEffect": (point, idx)=>{
                        const delay = idx * 0.2;
                        const pointAlpha = Math.max(0, Math.min(1, (pointProgress - delay) / 0.2));
                        if (pointAlpha > 0) {
                            const cx = toCanvasX(point.x);
                            const cy = toCanvasY(point.y);
                            ctx.fillStyle = point.color || "#10b981";
                            ctx.globalAlpha = pointAlpha;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 6 * pointAlpha, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.globalAlpha = 1;
                            ctx.fillStyle = "#1f2937";
                            ctx.font = "bold 12px sans-serif";
                            ctx.globalAlpha = pointAlpha;
                            ctx.fillText(point.label, cx + 10, cy - 10);
                            ctx.globalAlpha = 1;
                        }
                    }
                }["AnimatedGraph.useEffect"]);
            }
            // Phase 4: Draw vertex
            if (progress > 0.8 && functionData.vertex) {
                const pointProgress = (progress - 0.8) / 0.2;
                const cx = toCanvasX(functionData.vertex.x);
                const cy = toCanvasY(functionData.vertex.y);
                ctx.strokeStyle = "#8b5cf6";
                ctx.lineWidth = 3;
                ctx.globalAlpha = pointProgress;
                ctx.beginPath();
                ctx.arc(cx, cy, 10 * pointProgress, 0, 2 * Math.PI);
                ctx.stroke();
                ctx.fillStyle = "#8b5cf6";
                ctx.beginPath();
                ctx.arc(cx, cy, 5, 0, 2 * Math.PI);
                ctx.fill();
                ctx.fillStyle = "#6d28d9";
                ctx.font = "bold 14px sans-serif";
                ctx.fillText(`Vertex (${functionData.vertex.x.toFixed(1)}, ${functionData.vertex.y.toFixed(1)})`, cx + 15, cy - 15);
                ctx.globalAlpha = 1;
            }
        }
    }["AnimatedGraph.useEffect"], [
        progress,
        functionData
    ]);
    if (!functionData) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-6 p-4 bg-card rounded-xl border-2 border-primary/20 shadow-lg",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center mb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-lg font-bold text-primary",
                    children: "Animated Graph"
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/animation-components.tsx",
                    lineNumber: 336,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/math-solver/animation-components.tsx",
                lineNumber: 335,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                width: 600,
                height: 400,
                className: "w-full border-2 border-border rounded-lg shadow-inner bg-background"
            }, void 0, false, {
                fileName: "[project]/components/math-solver/animation-components.tsx",
                lineNumber: 338,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            progress < 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm font-semibold text-primary",
                        children: progress < 0.3 ? "Drawing asymptotes..." : progress < 0.8 ? "Plotting function curve..." : "Marking key points..."
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/animation-components.tsx",
                        lineNumber: 346,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xs text-muted-foreground mt-1",
                        children: [
                            Math.round(progress * 100),
                            "% complete"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/math-solver/animation-components.tsx",
                        lineNumber: 353,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/animation-components.tsx",
                lineNumber: 345,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            progress >= 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 p-3 bg-muted/50 rounded-lg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xs font-semibold text-foreground mb-2",
                        children: "Legend:"
                    }, void 0, false, {
                        fileName: "[project]/components/math-solver/animation-components.tsx",
                        lineNumber: 358,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3 text-xs text-muted-foreground",
                        children: [
                            functionData.functions ? functionData.functions.map((func, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-3 h-0.5",
                                            style: {
                                                backgroundColor: func.color
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/animation-components.tsx",
                                            lineNumber: 363,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: func.label || func.name + "(x)"
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/animation-components.tsx",
                                            lineNumber: 364,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, idx, true, {
                                    fileName: "[project]/components/math-solver/animation-components.tsx",
                                    lineNumber: 362,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-3 h-0.5 bg-blue-500"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 369,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Function curve"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 370,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/math-solver/animation-components.tsx",
                                lineNumber: 368,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            functionData.verticalAsymptote !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-3 h-0.5 border-t-2 border-dashed border-red-600"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 375,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Vertical Asymptote"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 376,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/math-solver/animation-components.tsx",
                                lineNumber: 374,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            functionData.horizontalAsymptote !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-3 h-0.5 border-t-2 border-dashed border-red-600"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 381,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Horizontal Asymptote"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 382,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/math-solver/animation-components.tsx",
                                lineNumber: 380,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-2 h-2 rounded-full bg-green-500"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 386,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Key Points"
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/animation-components.tsx",
                                        lineNumber: 387,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/math-solver/animation-components.tsx",
                                lineNumber: 385,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/math-solver/animation-components.tsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/math-solver/animation-components.tsx",
                lineNumber: 357,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/math-solver/animation-components.tsx",
        lineNumber: 334,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s2(AnimatedGraph, "DfluigTYoBRAz8v4EiIUF3RiT5s=");
_c2 = AnimatedGraph;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Typewriter");
__turbopack_context__.k.register(_c1, "AnimatedEquationPart");
__turbopack_context__.k.register(_c2, "AnimatedGraph");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/step-display.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StepDisplay",
    ()=>StepDisplay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$animation$2d$components$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/animation-components.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lightbulb.js [app-client] (ecmascript) <export default as Lightbulb>");
"use client";
;
;
;
const StepDisplay = ({ steps, currentStep, showTypewriter, expandedExplanation, setExpandedExplanation })=>{
    const getPartColor = (type)=>{
        switch(type){
            case "coefficient":
                return "text-blue-600";
            case "variable":
                return "text-emerald-600";
            case "operator":
                return "text-amber-600";
            case "operator-new":
                return "text-purple-600 font-bold";
            case "constant":
                return "text-rose-600";
            case "equals":
                return "text-foreground";
            case "result":
                return "text-cyan-600";
            case "solution":
                return "text-primary font-bold text-2xl";
            case "moving":
                return "text-purple-600";
            case "divisor":
                return "text-orange-600";
            case "formula":
                return "text-indigo-600";
            case "term":
                return "text-teal-600";
            default:
                return "text-foreground";
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: steps.slice(0, currentStep + 1).map((step, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `p-4 rounded-xl border-2 transition-all duration-500 ${index === currentStep ? "bg-primary/5 border-primary shadow-lg scale-[1.02]" : "bg-card border-border"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${index === currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
                            children: index + 1
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/step-display.tsx",
                            lineNumber: 62,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xl font-mono mb-2 flex flex-wrap items-center gap-1",
                                    children: step.parts.map((part, partIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$animation$2d$components$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatedEquationPart"], {
                                            delay: partIndex * 100,
                                            animate: index === currentStep,
                                            moveFrom: part.moveFrom,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: getPartColor(part.type),
                                                children: part.text
                                            }, void 0, false, {
                                                fileName: "[project]/components/math-solver/step-display.tsx",
                                                lineNumber: 79,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, partIndex, false, {
                                            fileName: "[project]/components/math-solver/step-display.tsx",
                                            lineNumber: 73,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-muted-foreground",
                                    children: showTypewriter && index === currentStep ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$animation$2d$components$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Typewriter"], {
                                        text: step.explanation,
                                        speed: 30
                                    }, void 0, false, {
                                        fileName: "[project]/components/math-solver/step-display.tsx",
                                        lineNumber: 86,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)) : step.explanation
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                step.whyExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setExpandedExplanation(expandedExplanation === index ? null : index),
                                            className: "flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                                    lineNumber: 98,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Why this step?"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                                    lineNumber: 99,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                expandedExplanation === index ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                                    lineNumber: 101,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                                    lineNumber: 103,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/math-solver/step-display.tsx",
                                            lineNumber: 94,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        expandedExplanation === index && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-2 p-3 bg-primary/5 rounded-lg border border-primary/20 text-sm text-foreground animate-in fade-in slide-in-from-top-2 duration-300",
                                            children: step.whyExplanation
                                        }, void 0, false, {
                                            fileName: "[project]/components/math-solver/step-display.tsx",
                                            lineNumber: 108,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/math-solver/step-display.tsx",
                                    lineNumber: 93,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/step-display.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/step-display.tsx",
                    lineNumber: 61,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, index, false, {
                fileName: "[project]/components/math-solver/step-display.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)))
    }, void 0, false, {
        fileName: "[project]/components/math-solver/step-display.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = StepDisplay;
var _c;
__turbopack_context__.k.register(_c, "StepDisplay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/solvers/equation-solver.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "solveAbsoluteValue",
    ()=>solveAbsoluteValue,
    "solveEquation",
    ()=>solveEquation,
    "solveExponential",
    ()=>solveExponential,
    "solveInequality",
    ()=>solveInequality,
    "solveLinear",
    ()=>solveLinear,
    "solveLogarithmic",
    ()=>solveLogarithmic,
    "solveQuadratic",
    ()=>solveQuadratic
]);
const solveLinear = (equation, detailedMode)=>{
    const sides = equation.split("=").map((s)=>s.trim());
    if (sides.length !== 2) throw new Error("Invalid equation");
    const left = sides[0];
    const right = Number.parseFloat(sides[1]);
    const match = left.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/);
    if (!match) throw new Error("Invalid format");
    const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
    const b = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0;
    const steps = [
        {
            parts: [
                {
                    text: a === 1 ? "" : a === -1 ? "-" : `${a}`,
                    type: "coefficient"
                },
                {
                    text: "x",
                    type: "variable"
                },
                {
                    text: b >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(b)}`,
                    type: "constant"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${right}`,
                    type: "result"
                }
            ],
            explanation: "Original equation",
            whyExplanation: "This is our starting point. We need to isolate x on one side.",
            animationType: "fadeIn"
        }
    ];
    if (b !== 0) {
        if (detailedMode) {
            steps.push({
                parts: [
                    {
                        text: a === 1 ? "" : a === -1 ? "-" : `${a}`,
                        type: "coefficient"
                    },
                    {
                        text: "x",
                        type: "variable"
                    },
                    {
                        text: b >= 0 ? " + " : " - ",
                        type: "operator"
                    },
                    {
                        text: `${Math.abs(b)}`,
                        type: "constant"
                    },
                    {
                        text: b >= 0 ? " - " : " + ",
                        type: "operator-new",
                        moveFrom: "down"
                    },
                    {
                        text: `${Math.abs(b)}`,
                        type: "moving",
                        moveFrom: "down"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${right}`,
                        type: "result"
                    },
                    {
                        text: b >= 0 ? " - " : " + ",
                        type: "operator-new",
                        moveFrom: "down"
                    },
                    {
                        text: `${Math.abs(b)}`,
                        type: "moving",
                        moveFrom: "down"
                    }
                ],
                explanation: `Subtract ${Math.abs(b)} from both sides`,
                whyExplanation: `We subtract ${Math.abs(b)} to eliminate the constant term. What we do to one side, we must do to the other.`,
                animationType: "subtract"
            });
        }
        steps.push({
            parts: [
                {
                    text: a === 1 ? "" : a === -1 ? "-" : `${a}`,
                    type: "coefficient"
                },
                {
                    text: "x",
                    type: "variable"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${right - b}`,
                    type: "result",
                    moveFrom: "right"
                }
            ],
            explanation: detailedMode ? "Simplify" : `Subtract ${Math.abs(b)} from both sides`,
            whyExplanation: `The constants cancel on the left, leaving us with ${a === 1 ? "" : a}x.`,
            animationType: "simplify"
        });
    }
    const x = (right - b) / a;
    if (a !== 1) {
        if (detailedMode) {
            steps.push({
                parts: [
                    {
                        text: a === -1 ? "-" : `${a}`,
                        type: "coefficient"
                    },
                    {
                        text: "x",
                        type: "variable"
                    },
                    {
                        text: " ÷ ",
                        type: "operator-new",
                        moveFrom: "down"
                    },
                    {
                        text: `${a}`,
                        type: "divisor",
                        moveFrom: "down"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${right - b}`,
                        type: "result"
                    },
                    {
                        text: " ÷ ",
                        type: "operator-new",
                        moveFrom: "down"
                    },
                    {
                        text: `${a}`,
                        type: "divisor",
                        moveFrom: "down"
                    }
                ],
                explanation: `Divide both sides by ${a}`,
                whyExplanation: `To isolate x, we divide by its coefficient. Division undoes multiplication.`,
                animationType: "divide"
            });
        }
    }
    steps.push({
        parts: [
            {
                text: "x",
                type: "variable"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${x}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Solution!",
        whyExplanation: `We've isolated x. The answer is ${x}. Verify by substituting back into the original equation.`,
        animationType: "solution"
    });
    return {
        steps,
        solution: x
    };
};
const solveQuadratic = (equation, detailedMode)=>{
    equation = equation.replace(/x²/g, "x^2");
    const sides = equation.split("=").map((s)=>s.trim());
    const left = sides[0];
    const right = Number.parseFloat(sides[1]) || 0;
    const x2Match = left.match(/(-?\d*\.?\d*)x\^2/);
    const xMatch = left.match(/([+-]\s*\d*\.?\d*)x(?!\^)/);
    const constMatch = left.match(/([+-]\s*\d+\.?\d*)(?!x)(?!\^)/);
    const a = x2Match ? x2Match[1] === "" || x2Match[1] === "+" ? 1 : x2Match[1] === "-" ? -1 : Number.parseFloat(x2Match[1]) : 1;
    const bCoef = xMatch ? Number.parseFloat(xMatch[1].replace(/\s/g, "")) || (xMatch[1].includes("-") ? -1 : 1) : 0;
    const c = (constMatch ? Number.parseFloat(constMatch[1].replace(/\s/g, "")) : 0) - right;
    const steps = [
        {
            parts: [
                {
                    text: `${a === 1 ? "" : a === -1 ? "-" : a}x²`,
                    type: "coefficient"
                },
                {
                    text: bCoef >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(bCoef)}x`,
                    type: "term"
                },
                {
                    text: c >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(c)}`,
                    type: "constant"
                },
                {
                    text: " = 0",
                    type: "equals"
                }
            ],
            explanation: "Quadratic equation in standard form",
            whyExplanation: "A quadratic has an x² term. We'll use the quadratic formula to solve it.",
            animationType: "fadeIn"
        }
    ];
    if (detailedMode) {
        steps.push({
            parts: [
                {
                    text: `a = ${a}`,
                    type: "coefficient",
                    moveFrom: "down"
                },
                {
                    text: ", ",
                    type: "equals"
                },
                {
                    text: `b = ${bCoef}`,
                    type: "coefficient",
                    moveFrom: "down"
                },
                {
                    text: ", ",
                    type: "equals"
                },
                {
                    text: `c = ${c}`,
                    type: "coefficient",
                    moveFrom: "down"
                }
            ],
            explanation: "Identify coefficients",
            whyExplanation: "We extract a, b, c for the quadratic formula.",
            animationType: "identify"
        });
    }
    steps.push({
        parts: [
            {
                text: "x = ",
                type: "variable"
            },
            {
                text: "(-b ± √(b² - 4ac)) / 2a",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "Quadratic formula",
        whyExplanation: "This formula works for any quadratic. The ± gives us two solutions.",
        animationType: "formula"
    });
    const discriminant = bCoef * bCoef - 4 * a * c;
    steps.push({
        parts: [
            {
                text: "Discriminant = b² - 4ac = ",
                type: "variable"
            },
            {
                text: `${discriminant}`,
                type: "result",
                moveFrom: "right"
            }
        ],
        explanation: `Calculate: (${bCoef})² - 4(${a})(${c})`,
        whyExplanation: discriminant > 0 ? "Positive discriminant means two real solutions." : discriminant === 0 ? "Zero discriminant means one repeated solution." : "Negative discriminant means no real solutions.",
        animationType: "calculate"
    });
    if (discriminant < 0) {
        steps.push({
            parts: [
                {
                    text: "No real solutions",
                    type: "solution"
                }
            ],
            explanation: "The discriminant is negative",
            whyExplanation: "We cannot take the square root of a negative number in real numbers.",
            animationType: "solution"
        });
        return {
            steps,
            solution: "No real solutions"
        };
    }
    const sqrtDisc = Math.sqrt(discriminant);
    const x1 = (-bCoef + sqrtDisc) / (2 * a);
    const x2 = (-bCoef - sqrtDisc) / (2 * a);
    if (discriminant === 0) {
        steps.push({
            parts: [
                {
                    text: "x = ",
                    type: "variable"
                },
                {
                    text: `${x1}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "One solution (repeated root)",
            whyExplanation: `When discriminant is 0, both solutions are the same: x = ${x1}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: x1
        };
    }
    steps.push({
        parts: [
            {
                text: "√",
                type: "operator"
            },
            {
                text: `${discriminant}`,
                type: "result"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${sqrtDisc.toFixed(4)}`,
                type: "result",
                moveFrom: "right"
            }
        ],
        explanation: "Calculate the square root",
        animationType: "calculate"
    });
    steps.push({
        parts: [
            {
                text: "x₁ = ",
                type: "variable"
            },
            {
                text: `${x1.toFixed(4)}`,
                type: "solution",
                moveFrom: "right"
            },
            {
                text: "  ,  x₂ = ",
                type: "variable"
            },
            {
                text: `${x2.toFixed(4)}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Two solutions!",
        whyExplanation: `Using +√ gives x₁ = ${x1.toFixed(4)}, using -√ gives x₂ = ${x2.toFixed(4)}`,
        animationType: "solution"
    });
    return {
        steps,
        solution: `x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`
    };
};
const solveExponential = (equation, detailedMode)=>{
    const steps = [];
    // Pattern: base^(expression) = result or base^x = result
    const match = equation.match(/(\d+)\^[$$]?([^=$$]+)[)]?\s*=\s*(\d+)/);
    if (!match) {
        throw new Error("Invalid exponential format");
    }
    const base = Number.parseFloat(match[1]);
    const exponent = match[2].trim();
    const result = Number.parseFloat(match[3]);
    steps.push({
        parts: [
            {
                text: `${base}`,
                type: "coefficient"
            },
            {
                text: "^",
                type: "operator"
            },
            {
                text: `(${exponent})`,
                type: "variable"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${result}`,
                type: "result"
            }
        ],
        explanation: "Original exponential equation",
        whyExplanation: "We need to find the value in the exponent that makes this equation true.",
        animationType: "fadeIn"
    });
    // Use logarithms
    const logResult = Math.log(result) / Math.log(base);
    steps.push({
        parts: [
            {
                text: `log₍${base}₎`,
                type: "operator"
            },
            {
                text: `(${result})`,
                type: "result"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${exponent}`,
                type: "variable"
            }
        ],
        explanation: "Take logarithm of both sides",
        whyExplanation: `Taking log base ${base} "undoes" the exponentiation, isolating the exponent.`,
        animationType: "transform"
    });
    steps.push({
        parts: [
            {
                text: `${logResult.toFixed(4)}`,
                type: "result",
                moveFrom: "down"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${exponent}`,
                type: "variable"
            }
        ],
        explanation: `Calculate: log₍${base}₎(${result}) = ${logResult.toFixed(4)}`,
        whyExplanation: `This means ${base}^${logResult.toFixed(4)} = ${result}`,
        animationType: "calculate"
    });
    // Now solve for x if exponent contains x
    if (exponent.includes("x")) {
        const xMatch = exponent.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/);
        if (xMatch) {
            const coef = xMatch[1] === "" || xMatch[1] === "+" ? 1 : xMatch[1] === "-" ? -1 : Number.parseFloat(xMatch[1]);
            const constant = xMatch[2] ? Number.parseFloat(xMatch[2].replace(/\s/g, "")) : 0;
            const x = (logResult - constant) / coef;
            steps.push({
                parts: [
                    {
                        text: "x",
                        type: "variable"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${x.toFixed(4)}`,
                        type: "solution",
                        moveFrom: "right"
                    }
                ],
                explanation: "Solution!",
                whyExplanation: `Solving ${exponent} = ${logResult.toFixed(4)} gives x = ${x.toFixed(4)}`,
                animationType: "solution"
            });
            return {
                steps,
                solution: x
            };
        }
    }
    return {
        steps,
        solution: logResult
    };
};
const solveInequality = (equation, detailedMode)=>{
    let operator = "";
    let parts = [];
    if (equation.includes("≤")) {
        operator = "≤";
        parts = equation.split("≤");
    } else if (equation.includes("≥")) {
        operator = "≥";
        parts = equation.split("≥");
    } else if (equation.includes("<")) {
        operator = "<";
        parts = equation.split("<");
    } else if (equation.includes(">")) {
        operator = ">";
        parts = equation.split(">");
    }
    const left = parts[0].trim();
    const right = Number.parseFloat(parts[1].trim());
    const steps = [
        {
            parts: [
                {
                    text: left,
                    type: "variable"
                },
                {
                    text: ` ${operator} `,
                    type: "operator"
                },
                {
                    text: `${right}`,
                    type: "result"
                }
            ],
            explanation: "Original inequality",
            whyExplanation: "We solve inequalities like equations, but watch out for sign flips when multiplying/dividing by negatives.",
            animationType: "fadeIn"
        }
    ];
    // Simple linear inequality: ax + b op c
    const match = left.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/);
    if (!match) throw new Error("Invalid format");
    const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
    const b = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0;
    if (b !== 0) {
        steps.push({
            parts: [
                {
                    text: `${a === 1 ? "" : a}x`,
                    type: "variable"
                },
                {
                    text: ` ${operator} `,
                    type: "operator"
                },
                {
                    text: `${right - b}`,
                    type: "result",
                    moveFrom: "right"
                }
            ],
            explanation: `Subtract ${Math.abs(b)} from both sides`,
            animationType: "simplify"
        });
    }
    let finalOperator = operator;
    if (a < 0) {
        // Flip inequality when dividing by negative
        if (operator === "<") finalOperator = ">";
        else if (operator === ">") finalOperator = "<";
        else if (operator === "≤") finalOperator = "≥";
        else if (operator === "≥") finalOperator = "≤";
        steps.push({
            parts: [
                {
                    text: "Note: Dividing by negative flips the inequality!",
                    type: "formula"
                }
            ],
            explanation: "Important rule",
            whyExplanation: "When we multiply or divide by a negative number, the inequality direction reverses.",
            animationType: "warning"
        });
    }
    const solution = (right - b) / a;
    steps.push({
        parts: [
            {
                text: "x",
                type: "variable"
            },
            {
                text: ` ${finalOperator} `,
                type: "operator"
            },
            {
                text: `${solution}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Solution!",
        whyExplanation: `All values of x ${finalOperator === "<" ? "less than" : finalOperator === ">" ? "greater than" : finalOperator === "≤" ? "less than or equal to" : "greater than or equal to"} ${solution} satisfy this inequality.`,
        animationType: "solution"
    });
    return {
        steps,
        solution: `x ${finalOperator} ${solution}`
    };
};
const solveLogarithmic = (equation, detailedMode)=>{
    const steps = [];
    // Match patterns like log₂(x) = 3, log(x) = 2, ln(x) = 5
    const logMatch = equation.match(/log[₍_]?(\d+)?[₎]?\s*$$([^)]+)$$\s*=\s*(-?\d+\.?\d*)/);
    const lnMatch = equation.match(/ln\s*$$([^)]+)$$\s*=\s*(-?\d+\.?\d*)/);
    if (lnMatch) {
        const expr = lnMatch[1].trim();
        const result = Number.parseFloat(lnMatch[2]);
        steps.push({
            parts: [
                {
                    text: "ln(",
                    type: "operator"
                },
                {
                    text: expr,
                    type: "variable"
                },
                {
                    text: ")",
                    type: "operator"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${result}`,
                    type: "result"
                }
            ],
            explanation: "Natural logarithm equation",
            whyExplanation: "ln is log base e (≈2.718). We'll convert to exponential form.",
            animationType: "fadeIn"
        });
        const value = Math.exp(result);
        steps.push({
            parts: [
                {
                    text: expr,
                    type: "variable"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `e^${result}`,
                    type: "formula",
                    moveFrom: "down"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${value.toFixed(4)}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Convert to exponential form",
            whyExplanation: `If ln(x) = a, then x = e^a. So ${expr} = e^${result} ≈ ${value.toFixed(4)}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: value
        };
    }
    if (logMatch) {
        const base = logMatch[1] ? Number.parseFloat(logMatch[1]) : 10;
        const expr = logMatch[2].trim();
        const result = Number.parseFloat(logMatch[3]);
        steps.push({
            parts: [
                {
                    text: `log₍${base}₎(`,
                    type: "operator"
                },
                {
                    text: expr,
                    type: "variable"
                },
                {
                    text: ")",
                    type: "operator"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${result}`,
                    type: "result"
                }
            ],
            explanation: `Logarithm base ${base} equation`,
            whyExplanation: `log base ${base} asks "what power of ${base} gives us the argument?"`,
            animationType: "fadeIn"
        });
        const value = Math.pow(base, result);
        steps.push({
            parts: [
                {
                    text: expr,
                    type: "variable"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${base}^${result}`,
                    type: "formula",
                    moveFrom: "down"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${value}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Convert to exponential form",
            whyExplanation: `If log₍${base}₎(x) = ${result}, then x = ${base}^${result} = ${value}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: value
        };
    }
    throw new Error("Invalid logarithmic format");
};
const solveAbsoluteValue = (equation, detailedMode)=>{
    const steps = [];
    const match = equation.match(/\|([^|]+)\|\s*=\s*(-?\d+\.?\d*)/);
    if (!match) throw new Error("Invalid absolute value format");
    const inner = match[1].trim();
    const result = Number.parseFloat(match[2]);
    steps.push({
        parts: [
            {
                text: "|",
                type: "operator"
            },
            {
                text: inner,
                type: "variable"
            },
            {
                text: "|",
                type: "operator"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${result}`,
                type: "result"
            }
        ],
        explanation: "Absolute value equation",
        whyExplanation: "Absolute value gives the distance from zero, always non-negative.",
        animationType: "fadeIn"
    });
    if (result < 0) {
        steps.push({
            parts: [
                {
                    text: "No solution",
                    type: "solution"
                }
            ],
            explanation: "Absolute value cannot equal a negative number",
            whyExplanation: "Since |x| ≥ 0 for all x, no solution exists when the result is negative.",
            animationType: "solution"
        });
        return {
            steps,
            solution: "No solution"
        };
    }
    steps.push({
        parts: [
            {
                text: "Case 1: ",
                type: "operator"
            },
            {
                text: inner,
                type: "variable"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${result}`,
                type: "result"
            }
        ],
        explanation: "Positive case",
        whyExplanation: `If the expression inside is positive, |x| = x, so ${inner} = ${result}`,
        animationType: "split"
    });
    steps.push({
        parts: [
            {
                text: "Case 2: ",
                type: "operator"
            },
            {
                text: inner,
                type: "variable"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${-result}`,
                type: "result"
            }
        ],
        explanation: "Negative case",
        whyExplanation: `If the expression inside is negative, |x| = -x, so ${inner} = ${-result}`,
        animationType: "split"
    });
    // Solve the linear equation inside
    const xMatch = inner.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/);
    if (xMatch) {
        const a = xMatch[1] === "" || xMatch[1] === "+" ? 1 : xMatch[1] === "-" ? -1 : Number.parseFloat(xMatch[1]);
        const b = xMatch[2] ? Number.parseFloat(xMatch[2].replace(/\s/g, "")) : 0;
        const x1 = (result - b) / a;
        const x2 = (-result - b) / a;
        steps.push({
            parts: [
                {
                    text: "x₁ = ",
                    type: "variable"
                },
                {
                    text: `${x1}`,
                    type: "solution",
                    moveFrom: "right"
                },
                {
                    text: "  ,  x₂ = ",
                    type: "variable"
                },
                {
                    text: `${x2}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Solutions!",
            whyExplanation: `Solving both cases: x = ${x1} or x = ${x2}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: `x = ${x1} or x = ${x2}`
        };
    }
    return {
        steps,
        solution: `${inner} = ±${result}`
    };
};
const solveEquation = (equation, detailedMode)=>{
    // Detect equation type
    const isInequality = equation.includes("≤") || equation.includes("≥") || equation.includes("<") || equation.includes(">");
    const hasExponent = equation.includes("^") && !equation.includes("x^2") && !equation.includes("x²");
    const hasX2 = equation.includes("x²") || equation.includes("x^2");
    const hasLog = equation.includes("log") || equation.includes("ln");
    const hasAbsValue = equation.includes("|");
    if (hasAbsValue) {
        return solveAbsoluteValue(equation, detailedMode);
    } else if (hasLog) {
        return solveLogarithmic(equation, detailedMode);
    } else if (isInequality) {
        return solveInequality(equation, detailedMode);
    } else if (hasExponent) {
        return solveExponential(equation, detailedMode);
    } else if (hasX2) {
        return solveQuadratic(equation, detailedMode);
    } else {
        return solveLinear(equation, detailedMode);
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/solvers/sequence-solver.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "solveArithmeticSequence",
    ()=>solveArithmeticSequence,
    "solveGeometricSequence",
    ()=>solveGeometricSequence,
    "solveSequence",
    ()=>solveSequence
]);
const solveArithmeticSequence = (terms, lastTerm, detailedMode)=>{
    const a = terms[0];
    const d = terms[1] - terms[0];
    const steps = [];
    steps.push({
        parts: terms.map((t, i)=>({
                text: i === 0 ? `${t}` : `, ${t}`,
                type: "constant"
            })),
        explanation: "Given sequence",
        whyExplanation: "This is an arithmetic sequence where each term differs by a constant amount.",
        animationType: "fadeIn"
    });
    steps.push({
        parts: [
            {
                text: "d = ",
                type: "variable"
            },
            {
                text: `${terms[1]} - ${terms[0]}`,
                type: "formula"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${d}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Find common difference (d)",
        whyExplanation: `The common difference is found by subtracting consecutive terms: ${terms[1]} - ${terms[0]} = ${d}`,
        animationType: "calculate"
    });
    steps.push({
        parts: [
            {
                text: "Tₙ = a + (n-1)d",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "General term formula",
        whyExplanation: "For arithmetic sequences, the nth term is: first term + (n-1) × common difference",
        animationType: "formula"
    });
    steps.push({
        parts: [
            {
                text: `Tₙ = ${a} + (n-1)(${d})`,
                type: "formula"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${a} + ${d}n - ${d}`,
                type: "result"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${d}n + ${a - d}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Simplified general term",
        whyExplanation: `Substituting a = ${a} and d = ${d}, we get Tₙ = ${d}n + ${a - d}`,
        animationType: "simplify"
    });
    // If last term given, find n
    if (lastTerm !== null) {
        const n = (lastTerm - a) / d + 1;
        steps.push({
            parts: [
                {
                    text: `${lastTerm} = ${a} + (n-1)(${d})`,
                    type: "formula"
                }
            ],
            explanation: `Find n when Tₙ = ${lastTerm}`,
            whyExplanation: `We substitute the last term ${lastTerm} into the formula to find which term number it is.`,
            animationType: "substitute"
        });
        steps.push({
            parts: [
                {
                    text: "n = ",
                    type: "variable"
                },
                {
                    text: `${n}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: `There are ${n} terms`,
            whyExplanation: `Solving: (${lastTerm} - ${a}) ÷ ${d} + 1 = ${n}`,
            animationType: "solution"
        });
        // Sum formula
        const sum = n / 2 * (a + lastTerm);
        steps.push({
            parts: [
                {
                    text: "Sₙ = n/2 × (a + l)",
                    type: "formula",
                    moveFrom: "down"
                }
            ],
            explanation: "Sum formula for arithmetic series",
            whyExplanation: "The sum equals: (number of terms / 2) × (first term + last term)",
            animationType: "formula"
        });
        steps.push({
            parts: [
                {
                    text: `S₍${n}₎ = ${n}/2 × (${a} + ${lastTerm})`,
                    type: "formula"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${sum}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: `Sum of ${n} terms = ${sum}`,
            whyExplanation: `Calculating: ${n}/2 × ${a + lastTerm} = ${n / 2} × ${a + lastTerm} = ${sum}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: `n = ${n}, Sum = ${sum}`
        };
    }
    return {
        steps,
        solution: `Tₙ = ${d}n + ${a - d}`
    };
};
const solveGeometricSequence = (terms, lastTerm, detailedMode)=>{
    const a = terms[0];
    const r = terms[1] / terms[0];
    const steps = [];
    steps.push({
        parts: terms.map((t, i)=>({
                text: i === 0 ? `${t}` : `, ${t}`,
                type: "constant"
            })),
        explanation: "Given sequence",
        whyExplanation: "This is a geometric sequence where each term is multiplied by a constant ratio.",
        animationType: "fadeIn"
    });
    steps.push({
        parts: [
            {
                text: "r = ",
                type: "variable"
            },
            {
                text: `${terms[1]} ÷ ${terms[0]}`,
                type: "formula"
            },
            {
                text: " = ",
                type: "equals"
            },
            {
                text: `${r}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Find common ratio (r)",
        whyExplanation: `The common ratio is found by dividing consecutive terms: ${terms[1]} ÷ ${terms[0]} = ${r}`,
        animationType: "calculate"
    });
    steps.push({
        parts: [
            {
                text: "Tₙ = a × r^(n-1)",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "General term formula",
        whyExplanation: "For geometric sequences, the nth term is: first term × ratio^(n-1)",
        animationType: "formula"
    });
    steps.push({
        parts: [
            {
                text: `Tₙ = ${a} × ${r}^(n-1)`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Substituted formula",
        whyExplanation: `With a = ${a} and r = ${r}, the general term is ${a} × ${r}^(n-1)`,
        animationType: "simplify"
    });
    // If last term given, find n
    if (lastTerm !== null) {
        const n = Math.round(Math.log(lastTerm / a) / Math.log(r) + 1);
        steps.push({
            parts: [
                {
                    text: `${lastTerm} = ${a} × ${r}^(n-1)`,
                    type: "formula"
                }
            ],
            explanation: `Find n when Tₙ = ${lastTerm}`,
            whyExplanation: "We use logarithms to solve for n in the exponential equation.",
            animationType: "substitute"
        });
        steps.push({
            parts: [
                {
                    text: "n = ",
                    type: "variable"
                },
                {
                    text: `${n}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: `There are ${n} terms`,
            whyExplanation: `Using logarithms: n = log(${lastTerm}/${a}) / log(${r}) + 1 = ${n}`,
            animationType: "solution"
        });
        // Sum formula
        if (r !== 1) {
            const sum = a * (Math.pow(r, n) - 1) / (r - 1);
            steps.push({
                parts: [
                    {
                        text: "Sₙ = a(rⁿ - 1)/(r - 1)",
                        type: "formula",
                        moveFrom: "down"
                    }
                ],
                explanation: "Sum formula for geometric series (r ≠ 1)",
                whyExplanation: "This formula calculates the sum of a finite geometric series.",
                animationType: "formula"
            });
            steps.push({
                parts: [
                    {
                        text: `S₍${n}₎ = ${a}(${r}^${n} - 1)/(${r} - 1)`,
                        type: "formula"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${sum.toFixed(2)}`,
                        type: "solution",
                        moveFrom: "right"
                    }
                ],
                explanation: `Sum of ${n} terms`,
                animationType: "solution"
            });
            // Sum to infinity if |r| < 1
            if (Math.abs(r) < 1) {
                const sumInfinity = a / (1 - r);
                steps.push({
                    parts: [
                        {
                            text: "S∞ = a/(1 - r)",
                            type: "formula",
                            moveFrom: "down"
                        },
                        {
                            text: " = ",
                            type: "equals"
                        },
                        {
                            text: `${sumInfinity.toFixed(4)}`,
                            type: "solution",
                            moveFrom: "right"
                        }
                    ],
                    explanation: "Sum to infinity (since |r| < 1)",
                    whyExplanation: `When |r| < 1, the series converges. S∞ = ${a}/(1 - ${r}) = ${sumInfinity.toFixed(4)}`,
                    animationType: "solution"
                });
                return {
                    steps,
                    solution: `n = ${n}, Sₙ = ${sum.toFixed(2)}, S∞ = ${sumInfinity.toFixed(4)}`
                };
            }
            return {
                steps,
                solution: `n = ${n}, Sum = ${sum.toFixed(2)}`
            };
        }
    }
    // Sum to infinity if |r| < 1
    if (Math.abs(r) < 1) {
        const sumInfinity = a / (1 - r);
        steps.push({
            parts: [
                {
                    text: "S∞ = a/(1 - r)",
                    type: "formula",
                    moveFrom: "down"
                },
                {
                    text: " = ",
                    type: "equals"
                },
                {
                    text: `${sumInfinity.toFixed(4)}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Sum to infinity (since |r| < 1)",
            whyExplanation: `When |r| < 1, the infinite series converges to ${a}/(1 - ${r}) = ${sumInfinity.toFixed(4)}`,
            animationType: "solution"
        });
        return {
            steps,
            solution: `Tₙ = ${a} × ${r}^(n-1), S∞ = ${sumInfinity.toFixed(4)}`
        };
    }
    return {
        steps,
        solution: `Tₙ = ${a} × ${r}^(n-1)`
    };
};
const solveSequence = (input, detailedMode)=>{
    // Parse input like "5, 7, 9, ..., 93" or "2, 6, 18, ..."
    const parts = input.split(",").map((s)=>s.trim());
    const terms = [];
    let lastTerm = null;
    for (const part of parts){
        if (part === "...") continue;
        const num = Number.parseFloat(part);
        if (!isNaN(num)) {
            if (parts.indexOf(part) === parts.length - 1 && parts.includes("...")) {
                lastTerm = num;
            } else {
                terms.push(num);
            }
        }
    }
    if (terms.length < 2) {
        throw new Error("Need at least 2 terms");
    }
    // Determine if arithmetic or geometric
    const diff1 = terms[1] - terms[0];
    const ratio1 = terms[1] / terms[0];
    let isArithmetic = true;
    let isGeometric = terms[0] !== 0;
    for(let i = 2; i < terms.length; i++){
        if (terms[i] - terms[i - 1] !== diff1) isArithmetic = false;
        if (terms[0] !== 0 && terms[i] / terms[i - 1] !== ratio1) isGeometric = false;
    }
    if (isArithmetic) {
        return solveArithmeticSequence(terms, lastTerm, detailedMode);
    } else if (isGeometric) {
        return solveGeometricSequence(terms, lastTerm, detailedMode);
    }
    throw new Error("Could not identify sequence type");
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/solvers/function-analyzer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeFunction",
    ()=>analyzeFunction,
    "analyzeLinear",
    ()=>analyzeLinear,
    "analyzeQuadratic",
    ()=>analyzeQuadratic,
    "analyzeRational",
    ()=>analyzeRational
]);
const analyzeLinear = (expr, detailedMode)=>{
    const match = expr.match(/(-?\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)?/);
    if (!match) throw new Error("Invalid linear function");
    const m = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
    const c = match[2] ? Number.parseFloat(match[2].replace(/\s/g, "")) : 0;
    const steps = [
        {
            parts: [
                {
                    text: "f(x) = ",
                    type: "variable"
                },
                {
                    text: `${m === 1 ? "" : m === -1 ? "-" : m}x`,
                    type: "coefficient"
                },
                {
                    text: c >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(c)}`,
                    type: "constant"
                }
            ],
            explanation: "Linear function in slope-intercept form",
            whyExplanation: "f(x) = mx + c where m is the slope and c is the y-intercept.",
            animationType: "fadeIn"
        },
        {
            parts: [
                {
                    text: "Slope (m) = ",
                    type: "variable"
                },
                {
                    text: `${m}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: m > 0 ? "Positive slope: line rises from left to right" : m < 0 ? "Negative slope: line falls from left to right" : "Zero slope: horizontal line",
            animationType: "calculate"
        },
        {
            parts: [
                {
                    text: "Y-intercept = ",
                    type: "variable"
                },
                {
                    text: `(0, ${c})`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Where the line crosses the y-axis",
            animationType: "calculate"
        }
    ];
    // X-intercept
    if (m !== 0) {
        const xInt = -c / m;
        steps.push({
            parts: [
                {
                    text: "X-intercept = ",
                    type: "variable"
                },
                {
                    text: `(${xInt}, 0)`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: `Set f(x) = 0: ${m}x + ${c} = 0, so x = ${xInt}`,
            animationType: "calculate"
        });
    }
    const graphData = {
        xMin: -10,
        xMax: 10,
        yMin: -10,
        yMax: 10,
        plotFunction: (x)=>m * x + c,
        keyPoints: [
            {
                x: 0,
                y: c,
                label: `(0, ${c})`,
                color: "#10b981"
            },
            ...m !== 0 ? [
                {
                    x: -c / m,
                    y: 0,
                    label: `(${(-c / m).toFixed(1)}, 0)`,
                    color: "#f59e0b"
                }
            ] : []
        ],
        label: `f(x) = ${m}x + ${c}`
    };
    return {
        steps,
        solution: `Slope: ${m}, Y-intercept: ${c}`,
        graphData
    };
};
const analyzeQuadratic = (expr, detailedMode)=>{
    expr = expr.replace(/x²/g, "x^2");
    const x2Match = expr.match(/(-?\d*\.?\d*)x\^2/);
    const xMatch = expr.match(/([+-]\s*\d*\.?\d*)x(?!\^)/);
    const constMatch = expr.match(/([+-]\s*\d+\.?\d*)(?!x)(?!\^)/);
    const a = x2Match ? x2Match[1] === "" || x2Match[1] === "+" ? 1 : x2Match[1] === "-" ? -1 : Number.parseFloat(x2Match[1]) : 1;
    const b = xMatch ? Number.parseFloat(xMatch[1].replace(/\s/g, "")) || (xMatch[1].includes("-") ? -1 : 1) : 0;
    const c = constMatch ? Number.parseFloat(constMatch[1].replace(/\s/g, "")) : 0;
    const steps = [
        {
            parts: [
                {
                    text: "f(x) = ",
                    type: "variable"
                },
                {
                    text: `${a === 1 ? "" : a === -1 ? "-" : a}x²`,
                    type: "coefficient"
                },
                {
                    text: b >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(b)}x`,
                    type: "term"
                },
                {
                    text: c >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(c)}`,
                    type: "constant"
                }
            ],
            explanation: "Quadratic function",
            whyExplanation: `This parabola opens ${a > 0 ? "upward" : "downward"} because a ${a > 0 ? "> 0" : "< 0"}.`,
            animationType: "fadeIn"
        }
    ];
    // Vertex
    const vertexX = -b / (2 * a);
    const vertexY = a * vertexX * vertexX + b * vertexX + c;
    steps.push({
        parts: [
            {
                text: "Vertex x = -b/(2a) = ",
                type: "variable"
            },
            {
                text: `${vertexX.toFixed(2)}`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "X-coordinate of vertex (axis of symmetry)",
        animationType: "calculate"
    });
    steps.push({
        parts: [
            {
                text: "Vertex = ",
                type: "variable"
            },
            {
                text: `(${vertexX.toFixed(2)}, ${vertexY.toFixed(2)})`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: a > 0 ? "This is the minimum point" : "This is the maximum point",
        animationType: "calculate"
    });
    // Y-intercept
    steps.push({
        parts: [
            {
                text: "Y-intercept = ",
                type: "variable"
            },
            {
                text: `(0, ${c})`,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Where the parabola crosses the y-axis",
        animationType: "calculate"
    });
    // X-intercepts (roots)
    const discriminant = b * b - 4 * a * c;
    if (discriminant >= 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        steps.push({
            parts: [
                {
                    text: "X-intercepts: ",
                    type: "variable"
                },
                {
                    text: discriminant === 0 ? `(${x1.toFixed(2)}, 0)` : `(${x1.toFixed(2)}, 0) and (${x2.toFixed(2)}, 0)`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: discriminant === 0 ? "One root (touches x-axis)" : "Two roots (crosses x-axis twice)",
            animationType: "calculate"
        });
    } else {
        steps.push({
            parts: [
                {
                    text: "No real x-intercepts",
                    type: "solution"
                }
            ],
            explanation: "Discriminant < 0: parabola doesn't cross x-axis",
            animationType: "calculate"
        });
    }
    const graphData = {
        xMin: vertexX - 5,
        xMax: vertexX + 5,
        yMin: Math.min(vertexY - 5, -2),
        yMax: Math.max(vertexY + 5, 2),
        plotFunction: (x)=>a * x * x + b * x + c,
        vertex: {
            x: vertexX,
            y: vertexY
        },
        keyPoints: [
            {
                x: 0,
                y: c,
                label: `(0, ${c})`,
                color: "#10b981"
            }
        ],
        label: `f(x) = ${a}x² + ${b}x + ${c}`
    };
    return {
        steps,
        solution: `Vertex: (${vertexX.toFixed(2)}, ${vertexY.toFixed(2)})`,
        graphData
    };
};
const analyzeRational = (expr, detailedMode)=>{
    // Match pattern like 4/(x-3) + 4 or 2/(x+1) - 3
    const match = expr.match(/(-?\d*\.?\d*)\/$$x\s*([+-]\s*\d+\.?\d*)$$\s*([+-]\s*\d+\.?\d*)?/);
    if (!match) throw new Error("Invalid rational function format");
    const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
    const hRaw = match[2].replace(/\s/g, "");
    const h = -Number.parseFloat(hRaw) // x - h means h is negative of what's written
    ;
    const k = match[3] ? Number.parseFloat(match[3].replace(/\s/g, "")) : 0;
    const steps = [
        {
            parts: [
                {
                    text: "f(x) = ",
                    type: "variable"
                },
                {
                    text: `${a}/(x ${hRaw})`,
                    type: "formula"
                },
                {
                    text: k >= 0 ? " + " : " - ",
                    type: "operator"
                },
                {
                    text: `${Math.abs(k)}`,
                    type: "constant"
                }
            ],
            explanation: "Rational function (hyperbola)",
            whyExplanation: "This is a transformed reciprocal function with asymptotes.",
            animationType: "fadeIn"
        },
        {
            parts: [
                {
                    text: "Vertical Asymptote: ",
                    type: "variable"
                },
                {
                    text: `x = ${h}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "Function undefined when denominator = 0",
            whyExplanation: `x ${hRaw} = 0, so x = ${h}. The function approaches ±∞ near this line.`,
            animationType: "calculate"
        },
        {
            parts: [
                {
                    text: "Horizontal Asymptote: ",
                    type: "variable"
                },
                {
                    text: `y = ${k}`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: "As x → ±∞, f(x) → k",
            whyExplanation: `When x is very large, ${a}/(x${hRaw}) → 0, so f(x) → ${k}`,
            animationType: "calculate"
        }
    ];
    // Y-intercept (if h ≠ 0)
    if (h !== 0) {
        const yInt = a / -h + k;
        steps.push({
            parts: [
                {
                    text: "Y-intercept = ",
                    type: "variable"
                },
                {
                    text: `(0, ${yInt.toFixed(2)})`,
                    type: "solution",
                    moveFrom: "right"
                }
            ],
            explanation: `f(0) = ${a}/(0${hRaw}) + ${k} = ${yInt.toFixed(2)}`,
            animationType: "calculate"
        });
    }
    const graphData = {
        xMin: h - 8,
        xMax: h + 8,
        yMin: k - 8,
        yMax: k + 8,
        verticalAsymptote: h,
        horizontalAsymptote: k,
        plotFunction: (x)=>{
            if (Math.abs(x - h) < 0.01) return Number.NaN;
            return a / (x - h) + k;
        },
        keyPoints: h !== 0 ? [
            {
                x: 0,
                y: a / -h + k,
                label: `(0, ${(a / -h + k).toFixed(1)})`,
                color: "#10b981"
            }
        ] : [],
        label: `f(x) = ${a}/(x-${h}) + ${k}`
    };
    return {
        steps,
        solution: `VA: x = ${h}, HA: y = ${k}`,
        graphData
    };
};
const analyzeFunction = (expr, detailedMode)=>{
    // Detect function type
    const hasX2 = expr.includes("x²") || expr.includes("x^2");
    const hasDivision = expr.includes("/");
    if (hasDivision) {
        return analyzeRational(expr, detailedMode);
    } else if (hasX2) {
        return analyzeQuadratic(expr, detailedMode);
    } else {
        return analyzeLinear(expr, detailedMode);
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/solvers/calculus-solver.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "solveCalculus",
    ()=>solveCalculus,
    "solveDerivative",
    ()=>solveDerivative,
    "solveIntegral",
    ()=>solveIntegral
]);
// Parse a polynomial function and return coefficients
const parsePolynomial = (expr)=>{
    const coeffs = new Map();
    expr = expr.replace(/\s/g, "").replace(/-/g, "+-");
    const terms = expr.split("+").filter((t)=>t);
    for (const term of terms){
        if (term.includes("x^")) {
            const match = term.match(/(-?\d*\.?\d*)x\^(\d+)/);
            if (match) {
                const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
                const power = Number.parseInt(match[2]);
                coeffs.set(power, (coeffs.get(power) || 0) + coef);
            }
        } else if (term.includes("x²")) {
            const match = term.match(/(-?\d*\.?\d*)x²/);
            if (match) {
                const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
                coeffs.set(2, (coeffs.get(2) || 0) + coef);
            }
        } else if (term.includes("x")) {
            const match = term.match(/(-?\d*\.?\d*)x/);
            if (match) {
                const coef = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number.parseFloat(match[1]);
                coeffs.set(1, (coeffs.get(1) || 0) + coef);
            }
        } else {
            const num = Number.parseFloat(term);
            if (!isNaN(num)) {
                coeffs.set(0, (coeffs.get(0) || 0) + num);
            }
        }
    }
    return coeffs;
};
// Format polynomial from coefficients
const formatPolynomial = (coeffs)=>{
    const terms = [];
    const powers = Array.from(coeffs.keys()).sort((a, b)=>b - a);
    for (const power of powers){
        const coef = coeffs.get(power);
        if (coef === 0) continue;
        let term = "";
        if (power === 0) {
            term = `${coef}`;
        } else if (power === 1) {
            term = coef === 1 ? "x" : coef === -1 ? "-x" : `${coef}x`;
        } else {
            term = coef === 1 ? `x^${power}` : coef === -1 ? `-x^${power}` : `${coef}x^${power}`;
        }
        if (terms.length > 0 && coef > 0) {
            term = "+" + term;
        }
        terms.push(term);
    }
    return terms.join(" ") || "0";
};
const solveDerivative = (expr, detailedMode)=>{
    const steps = [];
    const coeffs = parsePolynomial(expr);
    steps.push({
        parts: [
            {
                text: "f(x) = ",
                type: "variable"
            },
            {
                text: expr,
                type: "formula"
            }
        ],
        explanation: "Original function",
        whyExplanation: "We'll find the derivative using the power rule: d/dx(xⁿ) = nxⁿ⁻¹",
        animationType: "fadeIn"
    });
    steps.push({
        parts: [
            {
                text: "Power Rule: ",
                type: "operator"
            },
            {
                text: "d/dx(xⁿ) = nxⁿ⁻¹",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "The power rule for differentiation",
        whyExplanation: "To differentiate xⁿ, multiply by the power and reduce the power by 1.",
        animationType: "formula"
    });
    // Calculate derivative
    const derivCoeffs = new Map();
    for (const [power, coef] of coeffs){
        if (power === 0) continue; // Constant term becomes 0
        derivCoeffs.set(power - 1, coef * power);
    }
    if (detailedMode) {
        const powers = Array.from(coeffs.keys()).sort((a, b)=>b - a);
        for (const power of powers){
            const coef = coeffs.get(power);
            if (coef === 0) continue;
            if (power === 0) {
                steps.push({
                    parts: [
                        {
                            text: `d/dx(${coef})`,
                            type: "formula"
                        },
                        {
                            text: " = ",
                            type: "equals"
                        },
                        {
                            text: "0",
                            type: "result",
                            moveFrom: "right"
                        }
                    ],
                    explanation: "Derivative of constant is 0",
                    whyExplanation: "Constants don't change, so their rate of change is zero.",
                    animationType: "calculate"
                });
            } else {
                const newCoef = coef * power;
                const newPower = power - 1;
                steps.push({
                    parts: [
                        {
                            text: `d/dx(${coef === 1 ? "" : coef}x${power > 1 ? `^${power}` : ""})`,
                            type: "formula"
                        },
                        {
                            text: " = ",
                            type: "equals"
                        },
                        {
                            text: `${power} × ${coef}x^${newPower}`,
                            type: "result"
                        },
                        {
                            text: " = ",
                            type: "equals"
                        },
                        {
                            text: newPower === 0 ? `${newCoef}` : newPower === 1 ? `${newCoef}x` : `${newCoef}x^${newPower}`,
                            type: "solution",
                            moveFrom: "right"
                        }
                    ],
                    explanation: `Apply power rule to ${coef}x^${power}`,
                    whyExplanation: `${power} × ${coef} = ${newCoef}, and the power decreases from ${power} to ${newPower}`,
                    animationType: "calculate"
                });
            }
        }
    }
    const derivative = formatPolynomial(derivCoeffs);
    steps.push({
        parts: [
            {
                text: "f'(x) = ",
                type: "variable"
            },
            {
                text: derivative,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Derivative!",
        whyExplanation: `The derivative represents the rate of change of f(x). f'(x) = ${derivative}`,
        animationType: "solution"
    });
    // Create graph data
    const graphData = {
        xMin: -5,
        xMax: 5,
        yMin: -10,
        yMax: 10,
        functions: [
            {
                plotFunction: (x)=>{
                    let y = 0;
                    for (const [power, coef] of coeffs){
                        y += coef * Math.pow(x, power);
                    }
                    return y;
                },
                color: "#3b82f6",
                name: "f",
                label: "f(x)"
            },
            {
                plotFunction: (x)=>{
                    let y = 0;
                    for (const [power, coef] of derivCoeffs){
                        y += coef * Math.pow(x, power);
                    }
                    return y;
                },
                color: "#10b981",
                name: "f'",
                label: "f'(x)"
            }
        ]
    };
    return {
        steps,
        solution: `f'(x) = ${derivative}`,
        graphData
    };
};
const solveIntegral = (expr, detailedMode)=>{
    const steps = [];
    const coeffs = parsePolynomial(expr);
    steps.push({
        parts: [
            {
                text: "∫ ",
                type: "operator"
            },
            {
                text: expr,
                type: "formula"
            },
            {
                text: " dx",
                type: "operator"
            }
        ],
        explanation: "Integral to solve",
        whyExplanation: "We'll find the antiderivative using the power rule for integration.",
        animationType: "fadeIn"
    });
    steps.push({
        parts: [
            {
                text: "Power Rule: ",
                type: "operator"
            },
            {
                text: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "The power rule for integration",
        whyExplanation: "To integrate xⁿ, increase the power by 1 and divide by the new power.",
        animationType: "formula"
    });
    // Calculate integral
    const integralCoeffs = new Map();
    for (const [power, coef] of coeffs){
        const newPower = power + 1;
        integralCoeffs.set(newPower, coef / newPower);
    }
    if (detailedMode) {
        const powers = Array.from(coeffs.keys()).sort((a, b)=>b - a);
        for (const power of powers){
            const coef = coeffs.get(power);
            if (coef === 0) continue;
            const newPower = power + 1;
            const newCoef = coef / newPower;
            steps.push({
                parts: [
                    {
                        text: `∫${coef === 1 ? "" : coef}x${power > 0 ? power === 1 ? "" : `^${power}` : "^0"} dx`,
                        type: "formula"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${coef}x^${newPower}/${newPower}`,
                        type: "result"
                    },
                    {
                        text: " = ",
                        type: "equals"
                    },
                    {
                        text: `${newCoef === 1 ? "" : newCoef.toFixed(2)}x^${newPower}`,
                        type: "solution",
                        moveFrom: "right"
                    }
                ],
                explanation: `Integrate ${coef}x^${power}`,
                whyExplanation: `Power increases from ${power} to ${newPower}, coefficient becomes ${coef}/${newPower} = ${newCoef.toFixed(2)}`,
                animationType: "calculate"
            });
        }
    }
    const integral = formatPolynomial(integralCoeffs) + " + C";
    steps.push({
        parts: [
            {
                text: "∫f(x)dx = ",
                type: "variable"
            },
            {
                text: integral,
                type: "solution",
                moveFrom: "right"
            }
        ],
        explanation: "Integral!",
        whyExplanation: `The indefinite integral includes the constant of integration C, since any constant differentiates to 0.`,
        animationType: "solution"
    });
    // Create graph data
    const graphData = {
        xMin: -5,
        xMax: 5,
        yMin: -10,
        yMax: 10,
        functions: [
            {
                plotFunction: (x)=>{
                    let y = 0;
                    for (const [power, coef] of coeffs){
                        y += coef * Math.pow(x, power);
                    }
                    return y;
                },
                color: "#3b82f6",
                name: "f",
                label: "f(x)"
            },
            {
                plotFunction: (x)=>{
                    let y = 0;
                    for (const [power, coef] of integralCoeffs){
                        y += coef * Math.pow(x, power);
                    }
                    return y;
                },
                color: "#8b5cf6",
                name: "F",
                label: "F(x) = ∫f(x)dx"
            }
        ]
    };
    return {
        steps,
        solution: integral,
        graphData
    };
};
const solveCalculus = (expr, operation, detailedMode)=>{
    if (operation === "derivative") {
        return solveDerivative(expr, detailedMode);
    } else {
        return solveIntegral(expr, detailedMode);
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/solvers/graph-analyzer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeGraph",
    ()=>analyzeGraph,
    "analyzeGraphIntersection",
    ()=>analyzeGraphIntersection
]);
const analyzeGraphIntersection = (input, detailedMode)=>{
    const steps = [];
    // Parse input like "f(x) = 2x + 1; g(x) = x² - 3" or "y = 2x + 1, y = x² - 3"
    const parts = input.split(/[;,]/).map((s)=>s.trim());
    if (parts.length < 2) {
        throw new Error("Please enter two functions separated by ; or ,");
    }
    // Extract function expressions
    const f1Match = parts[0].match(/[=:]\s*(.+)$/);
    const f2Match = parts[1].match(/[=:]\s*(.+)$/);
    const f1Expr = f1Match ? f1Match[1].trim() : parts[0];
    const f2Expr = f2Match ? f2Match[1].trim() : parts[1];
    steps.push({
        parts: [
            {
                text: "f(x) = ",
                type: "variable"
            },
            {
                text: f1Expr,
                type: "formula"
            }
        ],
        explanation: "First function",
        whyExplanation: "We'll graph this function and find where it intersects with the second.",
        animationType: "fadeIn"
    });
    steps.push({
        parts: [
            {
                text: "g(x) = ",
                type: "variable"
            },
            {
                text: f2Expr,
                type: "formula"
            }
        ],
        explanation: "Second function",
        animationType: "fadeIn"
    });
    // Create evaluation functions
    const evalF1 = createEvaluator(f1Expr);
    const evalF2 = createEvaluator(f2Expr);
    // Find intersection points numerically
    const intersections = [];
    for(let x = -10; x <= 10; x += 0.01){
        const y1 = evalF1(x);
        const y2 = evalF2(x);
        const y1Next = evalF1(x + 0.01);
        const y2Next = evalF2(x + 0.01);
        // Check for sign change in difference
        const diff = y1 - y2;
        const diffNext = y1Next - y2Next;
        if (!isNaN(diff) && !isNaN(diffNext) && diff * diffNext < 0) {
            // Refine with bisection
            let lo = x;
            let hi = x + 0.01;
            for(let i = 0; i < 20; i++){
                const mid = (lo + hi) / 2;
                const diffMid = evalF1(mid) - evalF2(mid);
                if (diff * diffMid < 0) {
                    hi = mid;
                } else {
                    lo = mid;
                }
            }
            const xInt = (lo + hi) / 2;
            const yInt = evalF1(xInt);
            // Avoid duplicates
            const isDuplicate = intersections.some((p)=>Math.abs(p.x - xInt) < 0.1);
            if (!isDuplicate && !isNaN(yInt)) {
                intersections.push({
                    x: xInt,
                    y: yInt
                });
            }
        }
    }
    steps.push({
        parts: [
            {
                text: "Setting f(x) = g(x) to find intersections",
                type: "formula",
                moveFrom: "down"
            }
        ],
        explanation: "Find where the two functions meet",
        whyExplanation: "Intersection points are where both functions have the same value for the same x.",
        animationType: "formula"
    });
    if (intersections.length === 0) {
        steps.push({
            parts: [
                {
                    text: "No intersection points found in [-10, 10]",
                    type: "solution"
                }
            ],
            explanation: "The functions don't intersect in this range",
            animationType: "solution"
        });
    } else {
        for(let i = 0; i < intersections.length; i++){
            const p = intersections[i];
            steps.push({
                parts: [
                    {
                        text: `Point ${i + 1}: `,
                        type: "variable"
                    },
                    {
                        text: `(${p.x.toFixed(3)}, ${p.y.toFixed(3)})`,
                        type: "solution",
                        moveFrom: "right"
                    }
                ],
                explanation: `Intersection point ${i + 1}`,
                whyExplanation: `At x = ${p.x.toFixed(3)}, both f(x) and g(x) equal ${p.y.toFixed(3)}`,
                animationType: "solution"
            });
        }
    }
    const graphData = {
        xMin: -10,
        xMax: 10,
        yMin: -10,
        yMax: 10,
        functions: [
            {
                plotFunction: evalF1,
                color: "#3b82f6",
                name: "f",
                label: `f(x) = ${f1Expr}`
            },
            {
                plotFunction: evalF2,
                color: "#10b981",
                name: "g",
                label: `g(x) = ${f2Expr}`
            }
        ],
        keyPoints: intersections.map((p, i)=>({
                x: p.x,
                y: p.y,
                label: `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`,
                color: "#f59e0b"
            }))
    };
    const solutionStr = intersections.length === 0 ? "No intersections" : intersections.map((p)=>`(${p.x.toFixed(3)}, ${p.y.toFixed(3)})`).join(", ");
    return {
        steps,
        solution: solutionStr,
        graphData
    };
};
// Helper to create an evaluator function from an expression
function createEvaluator(expr) {
    // Normalize the expression
    const normalized = expr.replace(/x²/g, "x^2").replace(/\^/g, "**").replace(/(\d)x/g, "$1*x").replace(/x(\d)/g, "x*$1").replace(/\)x/g, ")*x").replace(/x\(/g, "x*(");
    return (x)=>{
        try {
            // Safe evaluation using Function constructor
            const fn = new Function("x", `return ${normalized}`);
            return fn(x);
        } catch  {
            return Number.NaN;
        }
    };
}
const analyzeGraph = (input, detailedMode)=>{
    return analyzeGraphIntersection(input, detailedMode);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/math-solver/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MathSolver
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$mode$2d$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/mode-tabs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$input$2d$panels$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/input-panels.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$step$2d$display$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/step-display.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$animation$2d$components$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/animation-components.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$equation$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/solvers/equation-solver.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$sequence$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/solvers/sequence-solver.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$function$2d$analyzer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/solvers/function-analyzer.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$calculus$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/solvers/calculus-solver.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$graph$2d$analyzer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/math-solver/solvers/graph-analyzer.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
function MathSolver() {
    _s();
    // Mode state
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("equation");
    // Input states
    const [equationInput, setEquationInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("2x + 5 = 13");
    const [sequenceInput, setSequenceInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("5, 7, 9, ..., 93");
    const [functionInput, setFunctionInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("x² - 4x + 3");
    const [calculusInput, setCalculusInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("3x^2 + 2x - 5");
    const [calculusOperation, setCalculusOperation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("derivative");
    const [graphInput, setGraphInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("f(x) = 2x + 1; g(x) = x² - 3");
    // Solution states
    const [steps, setSteps] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentStep, setCurrentStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [isAnimating, setIsAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [solution, setSolution] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [graphData, setGraphData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // UI states
    const [detailedMode, setDetailedMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showTypewriter, setShowTypewriter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [expandedExplanation, setExpandedExplanation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Animation effect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MathSolver.useEffect": ()=>{
            if (isAnimating && currentStep < steps.length - 1) {
                const timer = setTimeout({
                    "MathSolver.useEffect.timer": ()=>{
                        setCurrentStep({
                            "MathSolver.useEffect.timer": (prev)=>prev + 1
                        }["MathSolver.useEffect.timer"]);
                        setShowTypewriter(true);
                    }
                }["MathSolver.useEffect.timer"], 1500);
                return ({
                    "MathSolver.useEffect": ()=>clearTimeout(timer)
                })["MathSolver.useEffect"];
            } else if (currentStep >= steps.length - 1) {
                setIsAnimating(false);
            }
        }
    }["MathSolver.useEffect"], [
        isAnimating,
        currentStep,
        steps.length
    ]);
    const handleSolve = ()=>{
        try {
            let result;
            switch(mode){
                case "equation":
                    result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$equation$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["solveEquation"])(equationInput, detailedMode);
                    break;
                case "sequence":
                    result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$sequence$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["solveSequence"])(sequenceInput, detailedMode);
                    break;
                case "function":
                    result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$function$2d$analyzer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["analyzeFunction"])(functionInput, detailedMode);
                    break;
                case "calculus":
                    result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$calculus$2d$solver$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["solveCalculus"])(calculusInput, calculusOperation, detailedMode);
                    break;
                case "graph":
                    result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$solvers$2f$graph$2d$analyzer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["analyzeGraph"])(graphInput, detailedMode);
                    break;
                default:
                    throw new Error("Unknown mode");
            }
            setSteps(result.steps);
            setSolution(result.solution);
            setGraphData(result.graphData || null);
            setCurrentStep(0);
            setIsAnimating(true);
            setShowTypewriter(true);
            setExpandedExplanation(null);
        } catch (error) {
            alert(`Could not solve. Please check the format. Error: ${error}`);
        }
    };
    const handleReset = ()=>{
        setSteps([]);
        setCurrentStep(-1);
        setIsAnimating(false);
        setSolution(null);
        setGraphData(null);
        setShowTypewriter(false);
        setExpandedExplanation(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background p-4 md:p-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-4xl mx-auto space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl md:text-4xl font-bold text-foreground",
                            children: "Math Problem Solver"
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground",
                            children: "Step-by-step solutions with animated explanations"
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$mode$2d$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ModeTabs"], {
                    currentMode: mode,
                    setMode: setMode
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 109,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$input$2d$panels$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputPanel"], {
                    mode: mode,
                    setMode: setMode,
                    equationInput: equationInput,
                    setEquationInput: setEquationInput,
                    sequenceInput: sequenceInput,
                    setSequenceInput: setSequenceInput,
                    functionInput: functionInput,
                    setFunctionInput: setFunctionInput,
                    calculusInput: calculusInput,
                    setCalculusInput: setCalculusInput,
                    calculusOperation: calculusOperation,
                    setCalculusOperation: setCalculusOperation,
                    graphInput: graphInput,
                    setGraphInput: setGraphInput,
                    detailedMode: detailedMode,
                    setDetailedMode: setDetailedMode,
                    isAnimating: isAnimating,
                    onSolve: handleSolve,
                    onReset: handleReset
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this),
                steps.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-semibold text-foreground flex items-center gap-2",
                            children: [
                                "Solution Steps",
                                !isAnimating && currentStep === steps.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                    className: "w-5 h-5 text-green-500"
                                }, void 0, false, {
                                    fileName: "[project]/components/math-solver/index.tsx",
                                    lineNumber: 139,
                                    columnNumber: 68
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 137,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$step$2d$display$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StepDisplay"], {
                            steps: steps,
                            currentStep: currentStep,
                            showTypewriter: showTypewriter,
                            expandedExplanation: expandedExplanation,
                            setExpandedExplanation: setExpandedExplanation
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 136,
                    columnNumber: 11
                }, this),
                graphData && !isAnimating && currentStep === steps.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$math$2d$solver$2f$animation$2d$components$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatedGraph"], {
                    functionData: graphData,
                    animate: true
                }, void 0, false, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 154,
                    columnNumber: 11
                }, this),
                solution !== null && !isAnimating && currentStep === steps.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 bg-green-50 dark:bg-green-950/30 border-2 border-green-200 dark:border-green-800 rounded-xl text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm text-green-600 dark:text-green-400 font-medium mb-1",
                            children: "Final Answer"
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 160,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-2xl font-bold text-green-700 dark:text-green-300",
                            children: solution
                        }, void 0, false, {
                            fileName: "[project]/components/math-solver/index.tsx",
                            lineNumber: 161,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/math-solver/index.tsx",
                    lineNumber: 159,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/math-solver/index.tsx",
            lineNumber: 101,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/math-solver/index.tsx",
        lineNumber: 100,
        columnNumber: 5
    }, this);
}
_s(MathSolver, "vN5aMAWbBJLNTUcTmN2Xg6F1Gmo=");
_c = MathSolver;
var _c;
__turbopack_context__.k.register(_c, "MathSolver");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_40d165dc._.js.map