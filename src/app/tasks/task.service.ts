import { computed, Injectable, signal } from '@angular/core';
import { ChoreType, NewTask, Task } from './task.model';
import { getTomorrowDate, isToday, isTomorrow } from '../helpers/date-helper';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly _tasks = signal<Task[]>([
    {
      taskId: 't1',
      title: 'Do Homework',
      details: 'Math exercises',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.StudyTasks,
      dueDate: getTomorrowDate(),
    },
    {
      taskId: 't2',
      title: 'Clean Room',
      details: 'Pick up toys and clothes',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.HomeCare,
      dueDate: new Date(),
    },
    {
      taskId: 't3',
      title: 'Brush Teeth',
      details: 'Morning and night',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.SelfCare,
      dueDate: new Date(),
    },
    {
      taskId: 't4',
      title: 'Make Bed',
      details: 'Straighten sheets and pillows',
      createdDate: new Date(),
      completed: true,
      choreType: ChoreType.HomeCare,
      dueDate: new Date(),
    },
    {
      taskId: 't5',
      title: 'Wash Hands',
      details: 'Before meals',
      createdDate: new Date(),
      completed: true,
      choreType: ChoreType.SelfCare,
      dueDate: new Date(),
    },
    {
      taskId: 't6',
      title: 'Set Table',
      details: 'For breakfast or dinner',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.MealPreparation,
      dueDate: new Date(),
    },
    {
      taskId: 't7',
      title: 'Feed Pet',
      details: 'Give food to cat or dog',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.HomeCare,
      dueDate: new Date(),
    },
    {
      taskId: 't8',
      title: 'Water Plants',
      details: 'Water the flowers',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.HomeCare,
      dueDate: getTomorrowDate(),
    },
    {
      taskId: 't9',
      title: 'Read Book',
      details: 'Read 10 pages',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.StudyTasks,
      dueDate: getTomorrowDate(),
    },
    {
      taskId: 't10',
      title: 'Snack Time',
      details: 'Prepare your own snack',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.MealPreparation,
      dueDate: new Date(),
    },
    {
      taskId: 't11',
      title: 'Draw a Picture',
      details: 'Use crayons or markers',
      createdDate: new Date(),
      completed: false,
      choreType: ChoreType.Other,
      dueDate: new Date(),
    },
  ]);

  readonly tasks = this._tasks.asReadonly();

  constructor() {
    try {
      const tasksFromStorage = localStorage.getItem('tasks');

      if (tasksFromStorage) {
        this._tasks.set(JSON.parse(tasksFromStorage));
      }
    } catch (error) {
      console.warn('Error parsing tasks from localStorage:', error);
      // Ako je error, samo ostavljamo default tasks signal
    }
  }

  // addTask(taskData: NewTask) {
  //   const newTask: Task = {
  //     ...taskData,
  //     taskId: new Date().getTime().toString(),
  //     createdDate: new Date(),
  //     completed: false,
  //   };
  //   this._tasks.update((ts) => [...ts, newTask]);
  //   this.saveTasksToLocalStorage();
  // }

  // removeTask(taskId: string) {
  //   this._tasks.update((ts) => ts.filter((t) => t.taskId !== taskId));
  //   this.saveTasksToLocalStorage();
  // }

  // updateTask(editedTask: Task) {
  //   this._tasks.update((ts) =>
  //     ts.map((task) => (task.taskId == editedTask.taskId ? { ...task, ...editedTask } : task))
  //   );
  //   this.saveTasksToLocalStorage();
  // }

  // toggleComplete(taskId: string) {
  //   this._tasks.update((ts) =>
  //     ts.map((t) => (t.taskId === taskId ? { ...t, completed: !t.completed } : t))
  //   );
  //   this.saveTasksToLocalStorage();
  // }

  filter = signal<'all' | 'unfinished'>('all');
  dateFilter = signal<'all' | 'today' | 'tomorrow'>('all');

  filteredTasks = computed(() => {
    const tasks = this._tasks();
    const statusFilter = this.filter();
    const dateFilter = this.dateFilter();

    let filtered = tasks;

    if (statusFilter === 'unfinished') {
      filtered = filtered.filter((t) => !t.completed);
    }

    if (dateFilter === 'today') {
      filtered = filtered.filter((t) => isToday(t.dueDate));
    } else if (dateFilter === 'tomorrow') {
      filtered = filtered.filter((t) => isTomorrow(t.dueDate));
    }

    return filtered;
  });

  // private saveTasksToLocalStorage() {
  //   localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  // }
}
