const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private baseUrl: string;
  private token: string | null = null;

  constructor() {
    this.baseUrl = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth methods
  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async login(email: string, password: string) {
    const response = await this.request<{
      token: string;
      user: any;
      message: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    this.setToken(response.token);
    return response;
  }

  async register(userData: {
    name: string;
    email: string;
    password: string;
    role: string;
    company: string;
    phone?: string;
  }) {
    const response = await this.request<{
      token: string;
      user: any;
      message: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    this.setToken(response.token);
    return response;
  }

  async getProfile() {
    return this.request<{ user: any }>('/auth/profile');
  }

  // Project methods
  async createProject(projectData: any) {
    return this.request<any>('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async getProjects() {
    return this.request<{ projects: any[] }>('/projects');
  }

  async getProject(id: string) {
    return this.request<{ project: any }>(`/projects/${id}`);
  }

  async updateProject(id: string, updates: any) {
    return this.request<{ project: any }>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // File upload methods
  async uploadFiles(projectId: string, files: FileList) {
    const formData = new FormData();
    formData.append('projectId', projectId);
    
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    return this.request<{
      files: any[];
      jobId: string;
      status: string;
      message: string;
    }>('/upload/project-files', {
      method: 'POST',
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      body: formData,
    });
  }

  async getExtractionStatus(jobId: string) {
    return this.request<{
      id: string;
      status: string;
      progress: number;
      extractedItems: any[];
      error?: string;
    }>(`/upload/extraction-status/${jobId}`);
  }

  // Supplier methods
  async findSuppliers(projectId: string) {
    return this.request<{
      matches: any[];
      message: string;
    }>(`/suppliers/match/${projectId}`, {
      method: 'POST',
    });
  }

  async getSupplierMatches(projectId: string) {
    return this.request<{ matches: any[] }>(`/suppliers/match/${projectId}`);
  }

  // Order methods
  async createOrder(orderData: any) {
    return this.request<{ order: any }>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders() {
    return this.request<{ orders: any[] }>('/orders');
  }

  async getOrder(id: string) {
    return this.request<{ order: any }>(`/orders/${id}`);
  }

  async updateOrderStatus(id: string, status: string, data?: any) {
    return this.request<{ order: any }>(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status, ...data }),
    });
  }

  // Chat methods
  async sendChatMessage(message: string, projectId?: string) {
    return this.request<{ response: string }>('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message, projectId }),
    });
  }

  async getChatMessages(projectId: string) {
    return this.request<{ messages: any[] }>(`/chat/messages/${projectId}`);
  }

  async getAIResponse(query: string, context?: any) {
    return this.request<{ response: string }>('/chat/ai-response', {
      method: 'GET',
      // Add query parameters if needed
    });
  }
}

export const apiService = new ApiService();
export default apiService;