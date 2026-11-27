import axios from 'axios';

// En production (frontend servi par le backend) : URL relative.
// En dev : proxy Vite vers le backend. Surcharge possible via VITE_API_URL
// (ex: https://mon-backend.onrender.com/Api_B2B si front et back sont séparés).
export const API_BASE = import.meta.env.VITE_API_URL || '/Api_B2B';

const API = axios.create({ baseURL: API_BASE });

// Ajoute le token JWT à chaque requête
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Session expirée / token invalide -> retour au login
API.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || '';
    if (err.response?.status === 401 && !url.includes('/auth/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default API;
