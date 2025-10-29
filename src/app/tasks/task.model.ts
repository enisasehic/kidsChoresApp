export interface Task {
  taskId: string;
  title: string;
  details: string;
  createdDate: Date;
  completed: boolean;
  choreType: ChoreType;
  dueDate: Date
}

export interface NewTask {
  title: string;
  details: string;
  choreType: ChoreType;
  dueDate: Date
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

export const IconMap: Record<ChoreType, string> = {
  [ChoreType.HomeCare]: 'fa-solid fa-house-chimney',
  [ChoreType.StudyTasks]: 'fa-solid fa-graduation-cap',
  [ChoreType.SelfCare]: 'fa-solid fa-heart',
  [ChoreType.MealPreparation]: 'fa-solid fa-utensils',
  [ChoreType.Other]: 'fa-regular fa-folder'
};
