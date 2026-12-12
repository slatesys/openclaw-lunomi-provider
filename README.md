# `@lunomi/openclaw-lunomi-provider` (OpenClaw ClawHub Plugin)

Official **Lunomi** custom model provider plugin for **OpenClaw**.

Connect to Lunomi’s DeepSeek and Qwen models with automatic per-account prefix caching. Lunomi does not log prompts or replies. See the [privacy policy](https://lunomi.io/privacy) for metadata retention. Models can still decline a request.
- `lunomi/deepseek-v4.1-flash-uncensored` (`$0.18` in / `$0.035` cached / `$0.75` out per 1M)
- `lunomi/deepseek-v4.1-flash-uncensored-nothink`
- `lunomi/qwen4-35b-a3b-uncensored` (`$0.09` in / `$0.019` cached / `$0.40` out per 1M)
- `lunomi/qwen4-35b-a3b-uncensored-nothink`

## Context and billing

Eligible GitHub signups can try the API with $0.15. A first top-up of $5 or more unlocks full 1M context. Prices are per million tokens. See [current rates](https://lunomi.io/pricing) and [limits](https://lunomi.io/docs).

## User Installation
```bash
openclaw plugins install clawhub:@lunomi/openclaw-lunomi-provider
export LUNOMI_API_KEY="sk-your-lunomi-key"
```

## Maintainer Publish Steps (ClawHub CLI)
```bash
npm install
npm run plugin:validate
clawhub login
clawhub package publish . --family code-plugin --dry-run
clawhub package publish . --family code-plugin
```
