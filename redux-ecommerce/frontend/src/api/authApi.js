import { storageService } from '../services/storageService.js';

export const register = async (userData) => {
  return storageService.register(userData);
};

export const login = async (credentials) => {
  return storageService.login(credentials);
};

export const logout = async () => {
  return storageService.logout();
};

export const getCurrentUser = async () => {
  return storageService.getCurrentUser();
};
