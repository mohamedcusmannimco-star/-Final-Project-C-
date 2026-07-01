// api.js - Centralized Direct API Service for Halgan Radio Management System using Axios
// Connects directly and exclusively to the live ASP.NET Core RESTful API backend and SQL Server database

import axios from 'axios';

const DEFAULT_API_URL = 'https://localhost:7001';

// Initialize custom C# API Base URL if empty
const initLocalStorage = () => {
  if (!localStorage.getItem('halgan_api_url')) {
    localStorage.setItem('halgan_api_url', DEFAULT_API_URL);
  }
};

initLocalStorage();

// Getters and setters for settings
export const getApiSettings = () => {
  return {
    baseUrl: localStorage.getItem('halgan_api_url') || DEFAULT_API_URL,
    mode: 'live'
  };
};

export const getApiMode = () => {
  return 'live';
};

export const setApiMode = (mode) => {
  // Permanently live
};

export const saveApiSettings = (baseUrl) => {
  localStorage.setItem('halgan_api_url', baseUrl || DEFAULT_API_URL);
  window.dispatchEvent(new Event('halgan_settings_changed'));
};

// Create axios client with dynamic base URL configuration
const getAxiosClient = () => {
  const baseUrl = localStorage.getItem('halgan_api_url') || DEFAULT_API_URL;
  return axios.create({
    baseURL: baseUrl,
    headers: {
      'Content-Type': 'application/json'
    },
    validateStatus: (status) => status >= 200 && status < 300
  });
};

// Check live API status
export const checkApiHealth = async () => {
  try {
    const client = getAxiosClient();
    const response = await client.get('/api/Users', { timeout: 2000 });
    return response.status >= 200 && response.status < 300;
  } catch (e) {
    return false;
  }
};

// ========================== CENTRAL API INTERFACE (DIRECT LIVE ENDPOINTS) ==========================
export const api = {
  // ========================== USERS DIRECT ENDPOINTS ==========================
  Users: {
    getAll: async () => {
      const client = getAxiosClient();
      const response = await client.get('/api/Users');
      return response.data;
    },
    getById: async (id) => {
      const client = getAxiosClient();
      const response = await client.get(`/api/Users/${id}`);
      return response.data;
    },
    create: async (user) => {
      const client = getAxiosClient();
      const { userId, ...cleanUser } = user;
      const response = await client.post('/api/Users', cleanUser);
      return response.data;
    },
    update: async (user) => {
      const client = getAxiosClient();
      const response = await client.put('/api/Users', user);
      return response.data;
    },
    delete: async (id) => {
      const client = getAxiosClient();
      const response = await client.delete(`/api/Users/${id}`);
      return response.data;
    },
    search: async (fullname) => {
      const client = getAxiosClient();
      if (!fullname || fullname.trim() === '') {
        const response = await client.get('/api/Users');
        return response.data;
      }
      const response = await client.get(`/api/Users/Search/${encodeURIComponent(fullname)}`);
      return response.data;
    }
  },

  // ========================== PROGRAMS DIRECT ENDPOINTS ==========================
  Programs: {
    getAll: async () => {
      const client = getAxiosClient();
      const response = await client.get('/api/Programs');
      return response.data;
    },
    getById: async (id) => {
      const client = getAxiosClient();
      const response = await client.get(`/api/Programs/${id}`);
      return response.data;
    },
    create: async (program) => {
      const client = getAxiosClient();
      const { programId, ...cleanProgram } = program;
      const response = await client.post('/api/Programs', cleanProgram);
      return response.data;
    },
    update: async (program) => {
      const client = getAxiosClient();
      const response = await client.put('/api/Programs', program);
      return response.data;
    },
    delete: async (id) => {
      const client = getAxiosClient();
      const response = await client.delete(`/api/Programs/${id}`);
      return response.data;
    },
    search: async (name) => {
      const client = getAxiosClient();
      if (!name || name.trim() === '') {
        const response = await client.get('/api/Programs');
        return response.data;
      }
      const response = await client.get(`/api/Programs/Search/${encodeURIComponent(name)}`);
      return response.data;
    }
  },

  // ========================== BROADCASTS DIRECT ENDPOINTS ==========================
  Broadcasts: {
    getAll: async () => {
      const client = getAxiosClient();
      const response = await client.get('/api/Broadcasts');
      return response.data;
    },
    getById: async (id) => {
      const client = getAxiosClient();
      const response = await client.get(`/api/Broadcasts/${id}`);
      return response.data;
    },
    create: async (broadcast) => {
      const client = getAxiosClient();
      const { broadcastId, ...cleanBroadcast } = broadcast;
      const payload = {
        programId: Number(cleanBroadcast.programId),
        userId: Number(cleanBroadcast.userId),
        broadcastDate: cleanBroadcast.broadcastDate
      };
      const response = await client.post('/api/Broadcasts', payload);
      return response.data;
    },
    update: async (broadcast) => {
      const client = getAxiosClient();
      const payload = {
        broadcastId: Number(broadcast.broadcastId),
        programId: Number(broadcast.programId),
        userId: Number(broadcast.userId),
        broadcastDate: broadcast.broadcastDate
      };
      const response = await client.put('/api/Broadcasts', payload);
      return response.data;
    },
    delete: async (id) => {
      const client = getAxiosClient();
      const response = await client.delete(`/api/Broadcasts/${id}`);
      return response.data;
    },
    search: async (date) => {
      const client = getAxiosClient();
      if (!date || date.trim() === '') {
        const response = await client.get('/api/Broadcasts');
        return response.data;
      }
      const response = await client.get(`/api/Broadcasts/Search/${encodeURIComponent(date)}`);
      return response.data;
    }
  }
};
