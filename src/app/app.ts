import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NewTaskComponent } from './tasks/new-task/new-task.component';
import { HeaderComponent } from './header/header.component';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NewTaskComponent, HeaderComponent, TasksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  // protected readonly title = signal('chores-app');
  // readonly expanded = signal(false);

  // expandToAddNewTask() {
  //   this.expanded.set(true);
  // }

  // collapseAddingNewTask() {
  //   this.expanded.set(false);
  // }
}
