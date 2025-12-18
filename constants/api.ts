// API Configuration
export const API_URL = "https://api.sjtechsol.com";

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_URL}/api/auth/login`,
    REGISTER: `${API_URL}/api/auth/register`,
  },
  WORKER: {
    REQUEST: `${API_URL}/api/worker/request`,
    MY_REQUESTS: (workerId: string) => `${API_URL}/api/worker/my-requests/${workerId}`,
    RECEIVED: (id: string) => `${API_URL}/api/worker/request/${id}/received`,
  },
  ADMIN: {
    REQUESTS: `${API_URL}/api/admin/requests`,
    APPROVE: (id: string) => `${API_URL}/api/admin/requests/${id}/approve`,
    REJECT: (id: string) => `${API_URL}/api/admin/requests/${id}/reject`,
    SUMMARY: `${API_URL}/api/admin/summary`,
  },
  CASHIER: {
    LIST: `${API_URL}/api/cashier/list`,
    PAY: (id: string) => `${API_URL}/api/cashier/pay/${id}`,
    SUMMARY: `${API_URL}/api/cashier/summary`,
    APPROVED_REQUESTS: `${API_URL}/api/admin/requests`,
  },
  REGISTRAR: {
    REGISTRATIONS: `${API_URL}/api/cashier/registrations`,
    REGISTRATION_DETAIL: (id: string) => `${API_URL}/api/cashier/registrations/${id}`,
    APPROVE: (id: string) => `${API_URL}/api/cashier/registrations/${id}/approve`,
    REJECT: (id: string) => `${API_URL}/api/cashier/registrations/${id}/reject`,
  },
};

