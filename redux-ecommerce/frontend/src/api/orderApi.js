import { storageService } from '../services/storageService.js';

export const createOrder = async (orderPayload) => {
  return storageService.createOrder(orderPayload);
};

export const getUserOrders = async () => {
  return storageService.getUserOrders();
};

export const getOrderById = async (orderId) => {
  return storageService.getOrderById(orderId);
};
