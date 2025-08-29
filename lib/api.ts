const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Generic API request function
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Employee API functions
export const employeeAPI = {
  // Get all employees
  getAll: async (params?: { page?: number; limit?: number; position?: string; active?: boolean }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, value.toString());
      });
    }
    
    return apiRequest(`/employees${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  },

  // Get single employee
  getById: async (id: string) => {
    return apiRequest(`/employees/${id}`);
  },

  // Create new employee
  create: async (employeeData: any) => {
    return apiRequest('/employees', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    });
  },

  // Update employee
  update: async (id: string, employeeData: any) => {
    return apiRequest(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employeeData),
    });
  },

  // Delete employee
  delete: async (id: string) => {
    return apiRequest(`/employees/${id}`, {
      method: 'DELETE',
    });
  },

  // Assign employee to booking
  assignToBooking: async (employeeId: string, bookingId: string) => {
    return apiRequest(`/employees/${employeeId}/assign-booking`, {
      method: 'POST',
      body: JSON.stringify({ bookingId }),
    });
  },

  // Calculate employee earnings
  calculateEarnings: async (employeeId: string, month: number, year: number) => {
    return apiRequest(`/employees/${employeeId}/calculate-earnings`, {
      method: 'POST',
      body: JSON.stringify({ month, year }),
    });
  },

  // Get employee earnings
  getEarnings: async (employeeId: string, params?: { month?: number; year?: number }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, value.toString());
      });
    }
    
    return apiRequest(`/employees/${employeeId}/earnings${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  },

  // Mark earnings as paid
  markEarningsPaid: async (earningsId: string) => {
    return apiRequest(`/employees/earnings/${earningsId}/pay`, {
      method: 'PUT',
    });
  },
};

// Booking API functions
export const bookingAPI = {
  // Get all bookings
  getAll: async (params?: { page?: number; limit?: number; status?: string; employeeId?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, value.toString());
      });
    }
    
    return apiRequest(`/bookings${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  },

  // Get single booking
  getById: async (id: string) => {
    return apiRequest(`/bookings/${id}`);
  },

  // Update booking
  update: async (id: string, bookingData: any) => {
    return apiRequest(`/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookingData),
    });
  },

  // Delete booking
  delete: async (id: string) => {
    return apiRequest(`/bookings/${id}`, {
      method: 'DELETE',
    });
  },
};

// Service API functions
export const serviceAPI = {
  // Get all services
  getAll: async () => {
    return apiRequest('/services');
  },

  // Get single service
  getById: async (id: string) => {
    return apiRequest(`/services/${id}`);
  },
};

// Contact API functions
export const contactAPI = {
  // Get all contact messages
  getAll: async (params?: { page?: number; limit?: number; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, value.toString());
      });
    }
    
    return apiRequest(`/contacts${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  },

  // Update contact message status
  updateStatus: async (id: string, status: string) => {
    return apiRequest(`/contacts/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Delete contact message
  delete: async (id: string) => {
    return apiRequest(`/contacts/${id}`, {
      method: 'DELETE',
    });
  },
};
