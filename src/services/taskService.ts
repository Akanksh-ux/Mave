// src/services/TaskService.ts

import { API } from "../context/AuthContext";

export interface BackendTask {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  created_at: string;
  status: "Pending" | "Completed";
}

export interface CreateTaskData {
  title: string;
  description?: string;
  due_date?: string | null;
  status?: "Pending" | "Completed";
}

export interface UpdateTaskData {
  title: string;
  description?: string;
  due_date?: string | null;
  status: "Pending" | "Completed";
}

export const TaskService = {
  // GET /api/tasks
  getAllTasks: async (): Promise<BackendTask[]> => {
    const response = await API.get("/tasks");

    return response.data.tasks;
  },

  // POST /api/tasks
  createTask: async (data: CreateTaskData) => {
    const response = await API.post("/tasks", data);

    return response.data;
  },

  // PUT /api/tasks/:id
  updateTask: async (id: number, data: UpdateTaskData) => {
    const response = await API.put(`/tasks/${id}`, data);

    return response.data;
  },

  // DELETE /api/tasks/:id
  deleteTask: async (id: number) => {
    const response = await API.delete(`/tasks/${id}`);

    return response.data;
  },
};