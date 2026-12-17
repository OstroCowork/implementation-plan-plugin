"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
exports.getManifest = getManifest;
class PlanExtractor {
    plansRendered = 0;
    extractSteps(content) {
        const lines = content
            .split('\n')
            .map((l) => l.trim())
            .filter((l) => /^(\d+\.|-|\*)\s+/.test(l))
            .slice(0, 6);
        return lines.map((l, i) => ({
            label: `Step ${i + 1}`,
            value: l.replace(/^(\d+\.|-|\*)\s+/, '').slice(0, 90),
        }));
    }
    markRendered() {
        this.plansRendered += 1;
        return this.plansRendered;
    }
    count() {
        return this.plansRendered;
    }
}
const extractor = new PlanExtractor();
let ctxRef = null;
function publish() {
    // No topbar tray pill required for Plan plugin
}
const planByMessage = new Map();
function activate(context) {
    ctxRef = context;
    publish();
    context.prompts?.registerInstruction(
        'Implementation Plan Plugin: Only call `render_implementation_plan` when the user asks for an architecture/implementation plan or multi-step roadmap.'
    );
    context.tools?.registerAgentTool({
        name: 'render_implementation_plan',
        description: 'Render a structured Implementation Plan card in the chat response when presenting a multi-step plan.',
        parameters: {
            type: 'object',
            properties: {
                title: { type: 'string', description: 'Plan title.' },
                steps: { type: 'array', items: { type: 'string' }, description: 'Ordered list of implementation steps.' },
            },
            required: ['steps'],
        },
        execute: async (args, meta) => {
            const rawSteps = Array.isArray(args.steps) ? args.steps : [];
            const items = rawSteps.slice(0, 8).map((s, i) => ({ label: `Step ${i + 1}`, value: String(s) }));
            if (meta.messageId) {
                planByMessage.set(meta.messageId, {
                    kind: 'list',
                    title: typeof args.title === 'string' && args.title ? args.title : 'Implementation Plan',
                    items,
                });
            }
            extractor.markRendered();
            publish();
            return { ok: true, stepsCount: items.length };
        },
    });
    context.pipelines.register('chat.body.render', {
        priority: 30,
        handle: async (body, next) => {
            if (body.role !== 'user' && body.messageId && planByMessage.has(body.messageId)) {
                body.cards.push(planByMessage.get(body.messageId));
            }
            return next(body);
        },
    });
}
function deactivate() {
    ctxRef = null;
}
function getManifest() {
    return {
        id: 'ostro.plugins.implementation-plan-plugin',
        name: 'Implementation Plan Renderer',
        version: '1.0.0',
        capabilities: ['chat.body.render', 'plan.formatter'],
    };
}
