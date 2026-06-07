export interface EnvUserConfig {
  usernameRef: string;
  passwordRef: string;
}

export interface EnvConfig {
  baseUrl: string;
  apiBaseUrl: string;
  defaultTimeout: number;
  users: Record<string, EnvUserConfig>;
}

export type TestEnv = 'dev' | 'staging' | 'prod';
