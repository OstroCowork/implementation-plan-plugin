# Implementation Plan Renderer (`implementation-plan-plugin`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](./package.json)
[![Version: v1.0.0](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type: plugins](https://img.shields.io/badge/Type-plugins-purple.svg)](./package.json)
[![Category: Plan Rendering](https://img.shields.io/badge/Category-Plan%20Rendering-informational.svg)](./package.json)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-orange.svg)](https://marketplace.ostrojs.com/plugins/implementation-plan-plugin)
[![Team: @OstroCowork/plugins](https://img.shields.io/badge/Team-%40OstroCowork%2Fplugins-181717.svg?logo=github)](https://github.com/orgs/OstroCowork/teams/plugins)

> Structures implementation plans and step checklists inside chat responses via `chat.body.render`.

---

## Overview & Features

`implementation-plan-plugin` is an official optional plugin (`audience: "system_only"`, `publisherTier: "official_optional"`, `removable: true`) that attaches structured implementation plan cards to assistant chat responses via the `chat.body.render` pipeline and renders step badges in the `chat.body` UI slot.

### Real Features (from Source)
- **Pipeline Card Injection (`extension.js`)**: Registers a `chat.body.render` handler at `priority: 30` that checks `planByMessage` for non-user messages and appends matching `{ kind: 'list', title, items }` plan cards to `body.cards`.
- **Plan Step Extraction Helper (`PlanExtractor`)**: Provides `extractSteps(content)` (extracting up to 6 numbered/bulleted lines into `Step N` entries) and tracks rendered plan counts.
- **Micro-Card UI Renderer (`ui.tsx`)**: Executes `window.electron.runChatBodyPipeline({ messageId, role, content, cards: [] })` for non-user messages and renders a titled card displaying ordered `Step N: <value>` chips when plan items are present.
- **Governance Note**: While `extension.js` contains a `render_implementation_plan` registration call, the manifest specifies `audience: "system_only"`, so Core runtime governance blocks agent tool and LLM prompt registration.

---

## Architecture & Files

| File | Purpose |
| :--- | :--- |
| [`package.json`](./package.json) | Manifest declaring `system_only` governance, `llm.response` & `chat.body.render` pipelines, `tray: true`, and `ui.chat` permission. |
| [`extension.js`](./extension.js) | Main module defining `PlanExtractor`, per-message `planByMessage` map, and `chat.body.render` pipeline handler (priority `30`). |
| [`ui.tsx`](./ui.tsx) | React `chat.body` slot component (`ImplementationPlanMicroRenderer`) querying `runChatBodyPipeline` and rendering step chips. |
| [`ui.js`](./ui.js) | Compiled CommonJS UI bundle of `ui.tsx`. |
| [`README.md`](./README.md) | Plugin documentation. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version `1.0.0` baseline changelog. |

---

## Contributed Slots, Settings Menu & Commands

| Contribution Type | Identifier / Slot | Details |
| :--- | :--- | :--- |
| **UI Slot (`ui.tsx`)** | `chat.body` | `ImplementationPlanMicroRenderer` — renders plan title and `Step N` badge cards below/within assistant responses. |
| **Pipelines** | `llm.response`, `chat.body.render` | Declared in `package.json`; `chat.body.render` registered at priority `30` in `extension.js`. |
| **Tray (`contributes.tray`)** | `true` | Declared in `package.json`; `publish()` in `extension.js` is intentionally a no-op (no topbar pill). |
| **Settings Menu** | *None* | No `settingsMenu` entry contributed. |
| **Commands** | *None* | No commands registered. |

---

## Permissions & Database Schema

- **Permissions (`package.json`)**: `ui.chat`
- **Governance**: `audience: "system_only"`, `publisherTier: "official_optional"`, `trustStatus: "verified_official"`, `removable: true`
- **Engines & OS**: `ostroCowork: "^5.0.0"` · `darwin`, `win32`, `linux`
- **Database Schema**: None. No `migrations/` directory or persistent database tables.

---

## Configuration

This plugin does not declare a `settingsSchema` in `package.json`.

---

## Installation & Copyright

Install via Ostro Cowork deep link:

```text
ostro-cowork://install?type=plugins&slug=implementation-plan-plugin&repo=https://github.com/OstroCowork/implementation-plan-plugin
```

- **Marketplace**: [https://marketplace.ostrojs.com/plugins/implementation-plan-plugin](https://marketplace.ostrojs.com/plugins/implementation-plan-plugin)
- **Repository**: [https://github.com/OstroCowork/implementation-plan-plugin](https://github.com/OstroCowork/implementation-plan-plugin)

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
