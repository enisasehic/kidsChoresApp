import { Routes } from '@angular/router';
import { TasksComponent } from './tasks/tasks.component';

export const routes: Routes = [  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
    {
    path: 'dashboard',
    component: TasksComponent,
    title: 'Task board',
  }
];
