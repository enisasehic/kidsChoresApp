export interface Task {
  taskId: string;
  title: string;
  details: string;
  createdDate: Date;
  completed: boolean;
  choreType: ChoreType;
}

export interface NewTask {
  title: string;
  details: string;
  choreType: ChoreType;
}

export enum ChoreType {
  HomeCare = 'home-care',
  StudyTasks = 'study-tasks',
  SelfCare = 'self-care',
  MealPreparation = 'meal-prep',
  Other = 'other',
}

export const ChoreTypeLabels: Record<ChoreType, string> = {
  [ChoreType.HomeCare]: 'Home Care',
  [ChoreType.StudyTasks]: 'Study Tasks',
  [ChoreType.SelfCare]: 'Self Care',
  [ChoreType.MealPreparation]: 'Meal Preparation',
  [ChoreType.Other]: 'Other',
};