import * as fs from 'fs';
import * as path from 'path';
import { Page, APIRequestContext } from '@playwright/test';
import { getEnvConfig, resolveCredential } from '../../config/env';

const AUTH_DIR = path.resolve(process.cwd(), '.auth');
const STORAGE_STATE_PATH = path.join(AUTH_DIR, 'user.json');

export class AuthManager {
  constructor(private readonly page?: Page) {}

  async setupUiSession(): Promise<void> {
    if (!this.page) {
      throw new Error('Page instance required for UI session setup');
    }

    if (fs.existsSync(STORAGE_STATE_PATH)) {
      await this.page.context().addCookies(
        JSON.parse(fs.readFileSync(STORAGE_STATE_PATH, 'utf-8')).cookies ?? [],
      );
      return;
    }

    const config = getEnvConfig();
    const admin = config.users.admin;
    if (process.env[admin.usernameRef] && process.env[admin.passwordRef]) {
      await this.page.goto('/');
    }
  }

  async saveStorageState(): Promise<void> {
    if (!this.page) {
      throw new Error('Page instance required to save storage state');
    }

    if (!fs.existsSync(AUTH_DIR)) {
      fs.mkdirSync(AUTH_DIR, { recursive: true });
    }

    await this.page.context().storageState({ path: STORAGE_STATE_PATH });
  }

  async getApiToken(request: APIRequestContext): Promise<string> {
    const envToken = process.env.API_TOKEN;
    if (envToken) {
      return envToken;
    }

    const config = getEnvConfig();
    const admin = config.users.admin;

    if (process.env[admin.usernameRef] && process.env[admin.passwordRef]) {
      const response = await request.post('/auth/login', {
        data: {
          username: resolveCredential(admin.usernameRef),
          password: resolveCredential(admin.passwordRef),
        },
      });

      if (response.ok()) {
        const body = (await response.json()) as { token?: string };
        if (body.token) {
          return body.token;
        }
      }
    }

    return '';
  }

  static getStorageStatePath(): string {
    return STORAGE_STATE_PATH;
  }
}
