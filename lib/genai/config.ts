import * as fs from 'fs';
import * as path from 'path';
import type { GenAIConfig, GenAIProviderName } from './types';

const CONFIG_PATH = path.resolve(process.cwd(), 'config', 'genai', 'genai.config.json');

const VALID_PROVIDERS: GenAIProviderName[] = ['stub', 'openai', 'anthropic'];

function loadConfigFile(): GenAIConfig {
  if (!fs.existsSync(CONFIG_PATH)) {
    throw new Error(`GenAI config not found: ${CONFIG_PATH}`);
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8')) as GenAIConfig;
}

function resolveProvider(config: GenAIConfig): GenAIProviderName {
  const envProvider = process.env.GENAI_PROVIDER as GenAIProviderName | undefined;
  if (envProvider && VALID_PROVIDERS.includes(envProvider)) {
    return envProvider;
  }
  return config.provider;
}

export function loadGenAIConfig(): GenAIConfig {
  const fileConfig = loadConfigFile();
  return {
    ...fileConfig,
    enabled: process.env.GENAI_ENABLED === 'true' || fileConfig.enabled,
    provider: resolveProvider(fileConfig),
    model: process.env.GENAI_MODEL ?? fileConfig.model,
    outputDir: process.env.GENAI_OUTPUT_DIR ?? fileConfig.outputDir,
  };
}

export function isGenAIEnabled(): boolean {
  return loadGenAIConfig().enabled;
}

export function resolveGenAIApiKey(config: GenAIConfig): string | undefined {
  return process.env[config.apiKeyRef] ?? process.env.GENAI_API_KEY;
}

export function isFeatureEnabled(feature: keyof GenAIConfig['features']): boolean {
  const config = loadGenAIConfig();
  return config.enabled && config.features[feature];
}
