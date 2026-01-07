import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskService } from './tasks/task.service';
import { HeaderComponent } from './header/header.component';
import { HttpTasksService } from './tasks/http-tasks.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // private taskService = inject(TaskService);
  private httpTaskService = inject(HttpTasksService);
  tasks = this.httpTaskService.filteredTasks;

  applyFilter(f: 'all' | 'unfinished') {
   this.httpTaskService.filter.set(f);
  }
    applyDateFilter(f: 'all' | 'today' | 'tomorrow') {
    this.httpTaskService.dateFilter.set(f);
  }

  get dateFilter() {
  return this.httpTaskService.dateFilter();
}

  get filter() {
    return this.httpTaskService.filter();
  }
}
  // protected readonly title = signal('chores-app');
  // readonly expanded = signal(false);

  // expandToAddNewTask() {
  //   this.expanded.set(true);
  // }

  // collapseAddingNewTask() {
  //   this.expanded.set(false);
  // }

