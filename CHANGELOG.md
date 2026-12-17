# Changelog

## 1.0.0
- Initial baseline release of `implementation-plan-plugin` (`Implementation Plan Renderer`).
- Registers `chat.body.render` pipeline handler (priority `30`) and `PlanExtractor` helper in `extension.js`.
- Provides `ImplementationPlanMicroRenderer` (`chat.body` slot) to render structured plan step badges via `window.electron.runChatBodyPipeline`.
