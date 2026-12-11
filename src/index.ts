export interface LunomiProviderConfig {
  enabled?: boolean;
  apiKey?: string;
  baseUrl?: string;
}

export interface OpenClawModelDefinition {
  id: string;
  name: string;
  input: string[];
  contextWindow: number;
  maxTokens: number;
  reasoning: boolean;
  cost: {
    input: number;
    cacheRead: number;
    output: number;
  };
}

export const LUNOMI_DEFAULT_BASE_URL = "https://api.lunomi.io/v1";

export const LUNOMI_MODELS: OpenClawModelDefinition[] = [
  {
    id: "deepseek-v4.1-flash-uncensored",
    name: "DeepSeek V4.1 Flash Uncensored (1M, FP8, ZDR)",
    input: ["text"],
    contextWindow: 1048576,
    maxTokens: 32768,
    reasoning: true,
    cost: { input: 0.18, cacheRead: 0.035, output: 0.75 },
  },
  {
    id: "deepseek-v4.1-flash-uncensored-nothink",
    name: "DeepSeek V4.1 Flash Uncensored No-Think (1M, FP8, ZDR)",
    input: ["text"],
    contextWindow: 1048576,
    maxTokens: 32768,
    reasoning: false,
    cost: { input: 0.18, cacheRead: 0.035, output: 0.75 },
  },
  {
    id: "qwen4-35b-a3b-uncensored",
    name: "Qwen4 35B A3B Uncensored (1M, 320+ tok/s, ZDR)",
    input: ["text"],
    contextWindow: 1048576,
    maxTokens: 32768,
    reasoning: true,
    cost: { input: 0.08, cacheRead: 0.012, output: 0.30 },
  },
  {
    id: "qwen4-35b-a3b-uncensored-nothink",
    name: "Qwen4 35B A3B Uncensored No-Think (1M, 320+ tok/s, ZDR)",
    input: ["text"],
    contextWindow: 1048576,
    maxTokens: 32768,
    reasoning: false,
    cost: { input: 0.08, cacheRead: 0.012, output: 0.30 },
  },
];

export interface OpenClawPluginApi {
  config?: LunomiProviderConfig;
  registerProvider?: (provider: {
    id: string;
    name: string;
    api: "openai";
    baseUrl: string;
    apiKeyEnv: string;
    apiKey?: string;
    models: OpenClawModelDefinition[];
  }) => void;
}

export default function register(api: OpenClawPluginApi): void {
  const cfg = api?.config ?? {};
  if (cfg.enabled === false) return;

  const baseUrl = (cfg.baseUrl || LUNOMI_DEFAULT_BASE_URL).replace(/\/+$/, "");
  const apiKey = cfg.apiKey || process.env.LUNOMI_API_KEY;

  api.registerProvider?.({
    id: "lunomi",
    name: "Lunomi",
    api: "openai",
    baseUrl,
    apiKeyEnv: "LUNOMI_API_KEY",
    ...(apiKey ? { apiKey } : {}),
    models: LUNOMI_MODELS,
  });
}
