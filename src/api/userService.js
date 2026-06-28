import axios from 'axios';
import { API_URL } from '../utils/constants.js';

const userClient = axios.create({
  baseURL: API_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getUsers = () => userClient.get('');

export const createUser = (user) => userClient.post('', user);

export const updateUser = (id, user) => userClient.put(`/${id}`, user);

export const deleteUser = (id) => userClient.delete(`/${id}`);
