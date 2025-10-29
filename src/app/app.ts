import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskService } from './tasks/task.service';
import { HeaderComponent } from './header/header.component';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, TasksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private taskService = inject(TaskService);
  // tasks = this.taskService.filteredTasks;

  applyFilter(f: 'all' | 'unfinished') {
   this.taskService.filter.set(f);
  }
    applyDateFilter(f: 'all' | 'today' | 'tomorrow') {
    this.taskService.dateFilter.set(f);
  }

  get dateFilter() {
  return this.taskService.dateFilter();
}

  get filter() {
    return this.taskService.filter();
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

