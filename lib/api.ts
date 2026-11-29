// lib/api.ts

interface RequestOptions extends RequestInit {
  data?: any;
}

class API {
  private baseURL: string = '/api';

  private async request(endpoint: string, options: RequestOptions = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    if (options.data) {
      config.body = JSON.stringify(options.data);
    }

    const url = `${this.baseURL}${endpoint}`;
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw error;
    }

    return response.json();
  }

  async get(endpoint: string, options?: RequestOptions) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  async post(endpoint: string, data?: any, options?: RequestOptions) {
    return this.request(endpoint, { ...options, data, method: 'POST' });
  }

  async put(endpoint: string, data?: any, options?: RequestOptions) {
    return this.request(endpoint, { ...options, data, method: 'PUT' });
  }

  async delete(endpoint: string, options?: RequestOptions) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
}

const api = new API();
export default api;