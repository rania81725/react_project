// src/api/projectsApi.js
import axios from 'axios';

const API_URL = 'http://localhost:4000';

export async function getProjects() {
  const response = await axios.get(`${API_URL}/projects`);
  return response.data;
}

export async function getProjectById(id) {
  const response = await axios.get(`${API_URL}/projects/${id}`);
  return response.data;
}

export async function createProject(projectData) {
  const response = await axios.post(`${API_URL}/projects`, projectData);
  return response.data;
}

export async function updateProject(id, projectData) {
  const response = await axios.put(`${API_URL}/projects/${id}`, projectData);
  return response.data;
}

export async function deleteProject(id) {
  await axios.delete(`${API_URL}/projects/${id}`);
}