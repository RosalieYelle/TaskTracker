// taskListApi.ts
import api from './api';
import type { TaskList, Goal } from './types';

// Create a new list
export async function createList(name: string): Promise<TaskList> {
  const response = await api.post<TaskList>('/lists', name, {
    headers: { 'Content-Type': 'text/plain' },
  });
  return response.data;
}

// Get all lists
export async function getAllLists(): Promise<TaskList[]> {
  const response = await api.get<TaskList[]>('/lists');
  return response.data;
}

// Add a goal to a list
export async function addGoalToList(listId: number, description: string): Promise<Goal> {
  const response = await api.post<Goal>(`/lists/${listId}/goals`, description, {
    headers: { 'Content-Type': 'text/plain' },
  });
  return response.data;
}
