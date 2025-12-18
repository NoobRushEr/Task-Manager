const BASE_URL = "http://localhost:8000/api";

export const getTasks = async () =>
  fetch(`${BASE_URL}/tasks`).then(res => res.json());

export const addTask = async (title) =>
  fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  }).then(res => res.json());

export const toggleTask = async (id) =>
  fetch(`${BASE_URL}/tasks/${id}`, { method: "PATCH" });

export const deleteTask = async (id) =>
  fetch(`${BASE_URL}/tasks/${id}`, { method: "DELETE" });
