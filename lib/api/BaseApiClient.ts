import { APIRequestContext, APIResponse } from '@playwright/test';
import { getEnvConfig } from '../../config/env';

export class BaseApiClient {
  private readonly request: APIRequestContext;
  private readonly config = getEnvConfig();
  private authToken: string | null = null;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  private defaultHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    return headers;
  }

  async get(path: string, options?: { params?: Record<string, string> }): Promise<APIResponse> {
    const response = await this.request.get(path, {
      headers: this.defaultHeaders(),
      params: options?.params,
    });
    this.logResponse('GET', path, response.status());
    return response;
  }

  async post(path: string, data?: unknown): Promise<APIResponse> {
    const response = await this.request.post(path, {
      headers: this.defaultHeaders(),
      data,
    });
    this.logResponse('POST', path, response.status());
    return response;
  }

  async put(path: string, data?: unknown): Promise<APIResponse> {
    const response = await this.request.put(path, {
      headers: this.defaultHeaders(),
      data,
    });
    this.logResponse('PUT', path, response.status());
    return response;
  }

  async delete(path: string): Promise<APIResponse> {
    const response = await this.request.delete(path, {
      headers: this.defaultHeaders(),
    });
    this.logResponse('DELETE', path, response.status());
    return response;
  }

  get baseUrl(): string {
    return this.config.apiBaseUrl;
  }

  private logResponse(method: string, path: string, status: number): void {
    if (process.env.DEBUG_API === 'true') {
      console.log(`[API] ${method} ${path} → ${status}`);
    }
  }
}
