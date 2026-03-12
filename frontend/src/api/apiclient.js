import axios from 'axios';

const apiClient = axios.create({
  // The '/api' prefix will be handled by the Vite proxy in development
  baseURL: '/api/v1', 
  headers: {
    'Content-Type': 'application/json',
  },
});

/*
  INTERCEPTORS (Advanced but good to know)

  We can add interceptors here to automatically handle things like:
  - Adding the auth token to every request
  - Refreshing the auth token if it expires
  - Centralized error logging

  We will add these in the Authentication phase.
*/

export default apiClient;
