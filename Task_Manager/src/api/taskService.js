import axiosInstance from "./axiosInstance";


export const getTasks = async () => {

  const response = await axiosInstance.get("/todos");

  return response.data;

};

export const createTask = async (task) => {

  const response = await axiosInstance.post("/todos", task);

  return response.data;

};


export const updateTaskAPI = async (id, task) => {

  const response = await axiosInstance.put(`/todos/${id}`, task);

  return response.data;

};


export const deleteTaskAPI = async (id) => {

  await axiosInstance.delete(`/todos/${id}`);

};