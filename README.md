# `@lunomi/openclaw-lunomi-provider` (OpenClaw ClawHub Plugin)

Official **Lunomi** custom model provider plugin for **OpenClaw**.

Provides native access to Lunomi's dedicated FP8 1,048,576 (1M) context models with automatic per-account prefix caching, strict [Zero Data Retention (ZDR)](https://lunomi.io/zdr), and zero false safety refusals:
- `lunomi/deepseek-v4.1-flash-uncensored` (`$0.18` in / `$0.035` cached / `$0.75` out per 1M)
- `lunomi/deepseek-v4.1-flash-uncensored-nothink`
- `lunomi/qwen4-35b-a3b-uncensored` (`$0.08` in / `$0.012` cached / `$0.30` out per 1M, 320+ tok/s)
- `lunomi/qwen4-35b-a3b-uncensored-nothink`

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
