import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { ErrorService } from '../../error.service';
import { NewTask, Task } from './task.model';
import { catchError, map, tap, throwError } from 'rxjs';
import { isToday, isTomorrow } from '../helpers/date-helper';
import { environment } from '../../environments/environment'

@Injectable({
  providedIn: 'root',
})
export class HttpTasksService {
  private httpClient = inject(HttpClient);
  private errorService = inject(ErrorService);
  private _tasks = signal<Task[]>([]);

  tasks = this._tasks.asReadonly();

  loadUserTasks() {
    // return this.fetchTasks("http://localhost:3000/tasks", "Something went wrong while fetching the data. Please try again later.");
    return this.fetchTasks(
      `${environment.apiUrl}/tasks`,
      'Something went wrong while fetching the data. Please try again later.'
    ).pipe(
      tap({
        next: (tasks) => this._tasks.set(tasks),
      })
    );
  }

  private fetchTasks(url: string, message: string) {
    return this.httpClient.get<{ tasks: Task[] }>(url).pipe(
      map((responseData) => responseData.tasks),
      catchError((error) => {
        return throwError(() => new Error(message));
      })
    );
  }

  // saveTask(newTask: NewTask, taskId = '') {
  //   console.log('pozivam put');
  //   const isNew = !taskId;
  //   const task: Task = {
  //     ...newTask,
  //     taskId: isNew?   new Date().getTime().toString() : taskId,
  //     createdDate: new Date(),
  //     completed: false,
  //   };
  //   console.log(task);
  //   let updatedTasks: Task[];
  //   return this.httpClient
  //     .put<{ success: boolean; task: Task }>('http://localhost:3000/tasks', task)
  //     .pipe(
  //       map((response) => {
  //         if (response.success) {
  //           const currentTasks = this._tasks();
  //           const index = currentTasks.findIndex((t) => t.taskId === task.taskId);

  //           if (index !== -1) {
  //              updatedTasks = currentTasks.map((t, i) =>
  //             i === index ? response.task : t
  //           );
  //           } else {
  //             updatedTasks = [...currentTasks, response.task];
  //           }

  //           this._tasks.set(updatedTasks);
  //         }
  //         return response.task;
  //       }),
  //       catchError((error) => throwError(() => new Error('Failed to save task')))
  //     );
  // }

  addNewTask(newTask: NewTask) {
    //console.log('pozivam put');
 
    const task: Task = {
      ...newTask,
      taskId: new Date().getTime().toString(),
      createdDate: new Date(),
      completed: false,
    };
    //console.log(task);
    let updatedTasks: Task[];
    return this.httpClient
      .put<{ success: boolean; task: Task }>(`${environment.apiUrl}/tasks`, task)
      .pipe(
        map((response) => {
          if (response.success) {
            const currentTasks = this._tasks();
            // const index = currentTasks.findIndex((t) => t.taskId === task.taskId);
              updatedTasks = [...currentTasks, response.task];
            this._tasks.set(updatedTasks);
          }
          return response.task;
        }),
        catchError((error) => throwError(() => new Error('Failed to add new task')))
      );
  }

    updateExistingTask(newTask: Task) {
    //console.log('pozivam put');
    const task: Task = {
      ...newTask,
      // completed: false,
    };
    //console.log(task);
    let updatedTasks: Task[];
    return this.httpClient
      .put<{ success: boolean; task: Task }>(`${environment.apiUrl}/tasks`, task)
      .pipe(
        map((response) => {
          if (response.success) {
            const currentTasks = this._tasks();
            const index = currentTasks.findIndex((t) => t.taskId === task.taskId);

            if (index !== -1) {
               updatedTasks = currentTasks.map((t, i) =>
              i === index ? response.task : t
            );
             }
            this._tasks.set(updatedTasks);
          }
          return response.task;
        }),
        catchError((error) => throwError(() => new Error('Failed to update task')))
      );
  }

  deleteTask(taskId: string) {
  //console.log('pozivam delete za taskId:', taskId);
  let updatedTasks: Task[];

  return this.httpClient
    .delete<{ success: boolean; task: Task }>(`${environment.apiUrl}/tasks/${taskId}`)
    .pipe(
      map((response) => {
        if (response.success) {
          const currentTasks = this._tasks();
          // filtriramo obrisani task
          updatedTasks = currentTasks.filter(t => t.taskId !== taskId);
          this._tasks.set(updatedTasks);
        }
        return response.task;
      }),
      catchError((error) => throwError(() => new Error('Failed to delete task')))
    );
}

//filtering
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

}
