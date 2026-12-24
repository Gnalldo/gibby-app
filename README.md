# Gibby

English | [中文](./README.zh-CN.md)

**The largest free AI coding agent, used by over a million developers.** Free unlimited usage of powerful coding models funded by ads — no subscription, credit card, or API key required.

[Gibby](https://gibby.app) brings specialized coding agents, full-stack web deployment, and frontier-level models (including DeepSeek V4.1 Flash, performing at Claude Opus 5 level on benchmarks) to your desktop, browser, terminal, and phone — alongside [Buffy](https://gibby.app/buffy), Gibby's free unlimited personal AI assistant. Built by the team behind [Codebuff](https://codebuff.com) and backed by Y Combinator.

## Choose your Gibby

| Product | What it does | Get started |
| --- | --- | --- |
| **Gibby Desktop** | Run parallel coding agents locally on macOS, Windows, and Linux | [Download Gibby Desktop](https://gibby.app) |
| **Gibby Code & CLI** | Code from desktop, phone, or any terminal beside your editor (`npm install -g gibby`) | [Explore Gibby Code](https://gibby.app/code) |
| **Gibby Browser Workspace** | Code, build and deploy apps, and chat with AI in your browser with zero install | [Open in browser](https://gibby.app/app) |
| **Gibby Website & App Builder** | Build and host full-stack apps and websites for free with sign-in and a built-in database | [Build a website](https://gibby.app/website-builder) |
| **Gibby Chat** | Research, plan, and create editable docs, spreadsheets, dashboards, and slide decks | [Start a chat](https://gibby.app/chat) |
| **Buffy by Gibby** | Free unlimited personal AI assistant that orders, books, replies, and follows up across Gmail, Calendar, Slack, Notion, and GitHub | [Meet Buffy](https://gibby.app/buffy) |

The Gibby apps for iOS and Android let you follow and continue your chats from your phone, including chats running on your computer while Gibby Desktop is open: download on the [App Store](https://apps.apple.com/us/app/gibby/id6808416358) or [Google Play](https://play.google.com/store/apps/details?id=com.gibby.app).

## Quick start

Run Gibby in any project from your terminal:

```bash
npm install -g gibby
cd ~/my-project
gibby
```

Then describe what you want. Gibby finds the relevant files, makes changes, and runs the checks that matter for your project. See the full [Gibby documentation](https://gibby.app/docs) ([docs.mirrors](https://docs.gibby.page/)) for desktop, CLI, GitHub, skills, MCP servers, and deployment guides.

## How Gibby compares

| Capability | Gibby | Subscription IDE / CLI agents (Cursor, Claude Code, GitHub Copilot) | BYOK open-source CLI agents (Cline, OpenCode, Aider) | Hosted app builders (Bolt.new, Lovable, Replit) |
| --- | --- | --- | --- | --- |
| **Included coding models** | Free unlimited usage funded by ads — no credit card or API key | Monthly per-seat subscription or usage metering | Bring your own API key or local model | Monthly subscription or message caps |
| **Surfaces** | Desktop (macOS, Windows, Linux), terminal CLI, browser workspace, iOS & Android | IDE or terminal only | IDE extension or terminal only | Browser only |
| **Full-stack hosting & deploy** | Built-in preview, production deploy, domains, auth, and database ([publish docs](https://gibby.app/docs/publish)) | External hosting required | External hosting required | Built-in hosting behind paid tiers |
| **Parallel agents & isolation** | Native git worktrees, cloud VMs, and cloud browsers | Varies by tool | Manual setup | Cloud workspace |
| **Existing tools & accounts** | Run locally installed Claude Code & Codex tabs, connect ChatGPT subscription, or use MCP servers | Provider-locked | Multi-provider via your API keys | Platform-locked |

## Models

Gibby includes a curated catalog of leading coding models for free unlimited use in the regular picker:

| Model | Access | Best for |
| --- | --- | --- |
| **DeepSeek V4.1 Flash Fast** | Free unlimited | DeepSeek V4.1 Flash at full speed, 1M context; performs at Claude Opus 5 level on benchmarks |
| **DeepSeek V4.1 Flash** | Free unlimited | The same DeepSeek model at a steady speed, 1M context |
| **DeepSeek V4.1 Flash Efficient** | Free unlimited | The same DeepSeek model in efficient mode; default in Chat mode |
| **Solar Pro 4** | Free unlimited | Upstage's larger, stronger model; 500K context, text only |
| **Solar Mini 4.5** | Free unlimited | Upstage's fast, compact model; 500K context, text only |
| **Beam 1.0**, **Glyph Cluster**, and **Nemotron 3.5 Lightning** | Free unlimited | Free experimental models; 256K context |

**Gemini 3.1 Flash Lite** powers specialist tasks such as file finding and research behind the scenes rather than appearing in the main picker. Models may serve from a quantized (`Q8_0`) build.

Gibby Desktop can also run locally installed Claude Code and Codex agents in tabs using your existing provider account, or connect your ChatGPT subscription or own API keys; those connected models are separate from Gibby's included free catalog.

## How Gibby works

Gibby runs on the open multi-agent framework in this repository. The framework handles orchestration, tools, and the SDK. To build custom agents or embed them in another application, see the [agents and tools guide](./docs/agents-and-tools.md) and [`@codebuff/sdk`](https://www.npmjs.com/package/@codebuff/sdk).

## Links

- [Website](https://gibby.app)
- [Documentation](https://gibby.app/docs) ([docs.gibby.page](https://docs.gibby.page/))
- [Gibby Code](https://gibby.app/code)
- [Gibby Website Builder](https://gibby.app/website-builder)
- [Buffy Personal AI Assistant](https://gibby.app/buffy)
- [Trust & safety](https://gibby.app/trust)
- [npm package (`gibby`)](https://www.npmjs.com/package/gibby)
- [GitHub](https://github.com/Gnalldo/gibby-app)
- [Discord](https://discord.gg/yXG3w7wxfs)