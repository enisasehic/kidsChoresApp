import { Injectable, signal } from '@angular/core';
import { ChoreType, NewTask, Task } from './task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks = signal<Task[]>([
    {
      taskId: 't1',
      title: 'Homework',
      details: 'Math',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.StudyTasks
    },
    {
      taskId: 't2',
      title: 'Cleaning',
      details: 'Clean your room',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.HomeCare
    },
  ]);

  constructor() {
    try {
      const tasksFromStorage = localStorage.getItem('tasks');

      if (tasksFromStorage) {
        this.tasks.set(JSON.parse(tasksFromStorage));
      }
    } catch (error) {
      console.warn('Error parsing tasks from localStorage:', error);
      // Ako je error, samo ostavljamo default tasks signal
    }
  }

  addTask(taskData: NewTask) {
    const newTask: Task = {
      ...taskData,
      taskId: new Date().getTime().toString(),
      createdDate: new Date(),
      completed: false,
    };
    this.tasks.update((ts) => [...ts, newTask]);
    this.saveTasksToLocalStorage();
  }

  removeTask(taskId: string) {
    this.tasks.update((ts) => ts.filter((t) => t.taskId !== taskId));
    this.saveTasksToLocalStorage();
  }

  updateTask(editedTask: Task) {
    this.tasks.update((ts) =>
      ts.map((task) => (task.taskId == editedTask.taskId ? { ...task, ...editedTask } : task))
    );
    this.saveTasksToLocalStorage();
  }

  toggleComplete(taskId: string) {
    this.tasks.update((ts) =>
      ts.map((t) => (t.taskId === taskId ? { ...t, completed: !t.completed } : t))
    );
    this.saveTasksToLocalStorage();
  }

  private saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }
}
