import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
import type { EnvConfig, TestEnv } from './env.types';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const VALID_ENVS: TestEnv[] = ['dev', 'staging', 'prod'];

export function getTestEnv(): TestEnv {
  const env = (process.env.TEST_ENV ?? 'dev') as TestEnv;
  if (!VALID_ENVS.includes(env)) {
    throw new Error(`Invalid TEST_ENV "${env}". Must be one of: ${VALID_ENVS.join(', ')}`);
  }
  return env;
}

export function loadEnvConfig(testEnv: TestEnv = getTestEnv()): EnvConfig {
  const configPath = path.resolve(process.cwd(), 'config', 'env', `${testEnv}.env.json`);

  if (!fs.existsSync(configPath)) {
    throw new Error(`Environment config not found: ${configPath}`);
  }

  const raw = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(raw) as EnvConfig;
}

export function resolveCredential(ref: string): string {
  const value = process.env[ref];
  if (!value) {
    throw new Error(`Missing credential env var: ${ref}`);
  }
  return value;
}

export function getEnvConfig(): EnvConfig {
  return loadEnvConfig();
}
