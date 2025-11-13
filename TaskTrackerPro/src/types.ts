//types.ts
export interface Goal {
  id: number;
  description: string;
  completed: boolean;
}

export interface TaskList {
  id: number;
  name: string;
  goals: Goal[];
}