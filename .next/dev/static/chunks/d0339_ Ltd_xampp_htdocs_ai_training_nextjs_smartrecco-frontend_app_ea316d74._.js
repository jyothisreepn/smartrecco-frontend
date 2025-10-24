(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/PromptButtons.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const promptButtonsList = [
    {
        id: 1,
        prompt: "Suggest books about habits"
    },
    {
        id: 2,
        prompt: "Recommend movies like Inception"
    },
    {
        id: 3,
        prompt: "Find podcasts on AI safety"
    },
    {
        id: 4,
        prompt: "Courses for learning design"
    }
];
const PromptButtons = ({ promptClick })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mt-8 flex flex-wrap gap-3 justify-center",
        children: promptButtonsList.map((promptButton)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>promptClick(promptButton.prompt),
                className: "bg-primary text-text-primary/80 font-poppins text-lg px-6 py-1 tracking-wide rounded-full border border-text-primary/20 shadow-lg cursor-pointer hover:border-accent transition-all ease-in-out duration-300",
                children: promptButton.prompt
            }, promptButton.id, false, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/PromptButtons.js",
                lineNumber: 27,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0));
        })
    }, void 0, false, {
        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/PromptButtons.js",
        lineNumber: 24,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = PromptButtons;
const __TURBOPACK__default__export__ = PromptButtons;
var _c;
__turbopack_context__.k.register(_c, "PromptButtons");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$app$2f$PromptButtons$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/PromptButtons.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const InputForm = ()=>{
    _s();
    const [inputValue, setInpuValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const submitQuestion = ()=>{
        console.log(inputValue);
    };
    const promptClick = (promptText)=>{
        setInpuValue(promptText);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-[70%] mt-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full flex items-center bg-primary rounded-full px-4 py-3 shadow-lg ring-2 ring-text-primary/40 hover:ring-accent transition ease-in-out duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        placeholder: "Search here...",
                        onChange: (event)=>setInpuValue(event.target.value),
                        value: inputValue,
                        className: "bg-transparent w-full text-text-primary placeholder:text-text-secondary placeholder:tracking-wider outline-none text-lg"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js",
                        lineNumber: 19,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: submitQuestion,
                        className: "ml-4 text-lg font-semibold text-accent tracking-wide hover:brightness-110 transition-all cursor-pointer ease-in-out duration-300",
                        children: "Search"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js",
                lineNumber: 18,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$app$2f$PromptButtons$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                promptClick: promptClick
            }, void 0, false, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js",
                lineNumber: 33,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/InputForm.js",
        lineNumber: 17,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(InputForm, "Wr+tpsUpW8hnmfPXbrWS1i3DyJk=");
_c = InputForm;
const __TURBOPACK__default__export__ = InputForm;
var _c;
__turbopack_context__.k.register(_c, "InputForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$app$2f$ThemeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/ThemeProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const Navbar = ()=>{
    _s();
    const { toggleTheme, isRagOn } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$app$2f$ThemeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "w-full flex justify-between py-4 px-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-mono text-accent text-2xl font-semibold tracking-wide [text-shadow:1px_1px_0_rgb(255_255_255/_0.3)]",
                children: "SmartRecco"
            }, void 0, false, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js",
                lineNumber: 9,
                columnNumber: 1
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "bg-text-secondary text-secondary text-lg font-semibold tracking-wider px-4 py-1 rounded-full shadow-lg border border-white/50 cursor-pointer font-poppins",
                onClick: toggleTheme,
                children: [
                    "RAG:",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `${isRagOn ? "text-accent/60 [text-shadow:_0_0_3px_#f6339a]" : "text-white/60 [text-shadow:_0_0_3px_#fff]"}`,
                        children: isRagOn ? "ON" : "OFF"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js",
                        lineNumber: 17,
                        columnNumber: 1
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js",
                lineNumber: 12,
                columnNumber: 1
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "bg-primary text-text-secondary text-lg px-4 py-1 rounded-full cursor-pointer font-medium shadow-sm font-poppins",
                children: "Logout"
            }, void 0, false, {
                fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js",
                lineNumber: 23,
                columnNumber: 1
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive - MuseComm Pvt. Ltd/xampp/htdocs/ai_training/nextjs/smartrecco-frontend/app/Navbar.js",
        lineNumber: 8,
        columnNumber: 1
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Navbar, "MUjA0dfcPSekkGNSCIH0xv2SUqU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive__$2d$__MuseComm__Pvt$2e$__Ltd$2f$xampp$2f$htdocs$2f$ai_training$2f$nextjs$2f$smartrecco$2d$frontend$2f$app$2f$ThemeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Navbar;
const __TURBOPACK__default__export__ = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=d0339_%20Ltd_xampp_htdocs_ai_training_nextjs_smartrecco-frontend_app_ea316d74._.js.map