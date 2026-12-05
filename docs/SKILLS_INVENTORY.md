# Skill inventory

The official Codex installer staged Vercel and Anthropic skills. A TLS failure on OpenAI's archive endpoint was handled with a pinned Git sparse checkout in the OS temporary directory. Selected folders were inspected and copied into `.agents/skills/` for this project. Bundled guidance was read from the installed skills. No third-party helper script was executed.

| Skill | Repository and exact path | Commit | Status | Applied guidance |
|---|---|---|---|---|
| Playwright | openai/skills · skills/.curated/playwright | `49f948faa9258a0c61caceaf225e179651397431` | Project-local | Inspect the live UI and exercise it with semantic locators and screenshots. |
| Security Best Practices | openai/skills · skills/.curated/security-best-practices | `49f948faa9258a0c61caceaf225e179651397431` | Project-local | Server-only secrets, validation, same-origin submission, rate limits and defense headers. |
| Vercel Deploy | openai/skills · skills/.curated/vercel-deploy | `49f948faa9258a0c61caceaf225e179651397431` | Project-local | Keep preview isolated from the apex and production. |
| React Best Practices | vercel-labs/agent-skills · skills/react-best-practices | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | Project-local | Static Server Components for editorial content and small client boundaries. |
| Web Design Guidelines | vercel-labs/agent-skills · skills/web-design-guidelines | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | Project-local | Semantic controls, visible focus, meaningful labels, and reduced motion. |
| Frontend Design | anthropics/skills · skills/frontend-design | `c82f95bc9d46711013adb11f692bcd915f559ce0` | Project-local | Hospitality-led art direction, restrained accent palette, varied editorial sections. |
| Web App Testing | anthropics/skills · skills/webapp-testing | `c82f95bc9d46711013adb11f692bcd915f559ce0` | Project-local | Verify running browser behavior and collect evidence. |
| Frontend App Builder | Host installation · frontend-app-builder/SKILL.md | Host snapshot | Preinstalled | ImageGen concepts, native controls, responsive visual comparison. |
| ImageGen | Host installation · .system/imagegen/SKILL.md | Host snapshot | Preinstalled | Generate concept boards and representative hospitality artwork. |
| Frontend UI Engineering | addyosmani/agent-skills · skills/frontend-ui-engineering | `57d90c8b288b6d87787e6451f24af6e095ef4488` | Project-local | Semantic product links, keyboard disclosure, responsive hierarchy, and existing Playwright/axe verification. |
| Performance Optimization | addyosmani/agent-skills · skills/performance-optimization | `57d90c8b288b6d87787e6451f24af6e095ef4488` | Project-local | Responsive WebP selection, explicit image dimensions, high priority for the lead image, and browser validation. |
| Impeccable | pbakaus/impeccable · host skill | 4.11.1 | Preinstalled | Refined typography and motion with the typeset and animate references. Ran the CSS and TSX detector for the revised UI. |

Discovery also reviewed the OpenAI Plugins catalog and the official framework/tool repositories. Framework documentation, Search Central and axe/Lighthouse are references and testing tools. Vercel Optimize targets projects with production telemetry and was screened out for this greenfield build.
