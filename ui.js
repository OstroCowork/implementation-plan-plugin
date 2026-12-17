"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// extensions/plugins/implementation-plan-plugin/ui.tsx
var ui_exports = {};
__export(ui_exports, {
  default: () => ImplementationPlanMicroRenderer,
  slot: () => slot
});
module.exports = __toCommonJS(ui_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var slot = "chat.body";
function ImplementationPlanMicroRenderer({
  messageId,
  role,
  content
}) {
  const [plan, setPlan] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    if (role === "user" || !messageId || !content?.trim()) {
      setPlan(null);
      return;
    }
    let cancelled = false;
    const run = async () => {
      const fn = window.electron?.runChatBodyPipeline;
      if (!fn) return;
      try {
        const res = await fn({ messageId, role, content, cards: [] });
        const found = res?.cards?.find((c) => Boolean(c.items?.length));
        if (!cancelled) setPlan(found ?? null);
      } catch {
        if (!cancelled) setPlan(null);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [messageId, role, content]);
  if (!plan || !plan.items?.length) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-2 rounded-xl border border-[#2c2d35] bg-[#1a1b20] p-3 text-xs", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-1.5 font-semibold text-sky-300", children: plan.title || "Implementation Plan" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: plan.items.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-lg border border-[#2c2d35] bg-[#141519] px-2.5 py-1 text-[11px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-slate-400", children: [
        it.label,
        ": "
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-white", children: it.value })
    ] }, idx)) })
  ] });
}
