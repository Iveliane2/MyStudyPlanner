import axios from "axios";

// URL de base de l'API backend

const API_URL = "http://localhost:5000";

// Fonctions d'API pour interagir avec le backend (CRUD des tâches)

export const getTasks = () => axios.get(`${API_URL}/tasks`);
export const addTask = (task) => axios.post(`${API_URL}/tasks`, task);
export const updateTask = (id, task) => axios.put(`${API_URL}/tasks/${id}`, task);
export const deleteTask = (id) => axios.delete(`${API_URL}/tasks/${id}`);
