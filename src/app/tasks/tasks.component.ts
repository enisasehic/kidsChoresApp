import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { TaskService } from './task.service';
import { ChoreType, Task, ChoreTypeLabels, IconMap } from './task.model';
import { NewTaskComponent } from './new-task/new-task.component';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { HttpTasksService } from './http-tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  private httpTasksService = inject(HttpTasksService);
  tasks = computed(() => this.httpTasksService.filteredTasks());

  choreTypeLabels = ChoreTypeLabels;
  iconMap = IconMap;

  private destroyRef = inject(DestroyRef);

  httpTaskService = inject(HttpTasksService);
  // httpTasks = this.httpTaskService.tasks; //ovdje se gubio filtering
  httpTasks = this.httpTaskService.filteredTasks;
  isFetching = signal(false);
  error = signal('');

  ngOnInit() {
    //api calls to go here

    this.isFetching.set(true);
    const sub = this.httpTaskService.loadUserTasks()
    .subscribe({
      error: (error) => {
        console.log(error.message);
        this.error.set(error.message)
      },
      complete: () => {
        this.isFetching.set(false);
        
    //console.log(this.httpTasks())
      }
    });


    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }

  // Group by choreType
  choreGroups = computed(() => {
    
    //map obj u koji cemo smjestiti taskove kasnije po chore type-u
    const map = new Map<ChoreType, Task[]>();

    // inicijalizacija mape
    Object.values(ChoreType).forEach((type) => {
      map.set(type, []);
    });

    // popuni sa stvarnim taskovima
    for (const task of this.httpTasks()) {
       const type: ChoreType = Object.values(ChoreType).includes(task.choreType as ChoreType)
      ? (task.choreType as ChoreType)
      : ChoreType.Other;
      map.get(type)!.push(task);
    }

    // vrati niz objekata za html
    const result = Array.from(map, ([type, tasks]) => ({ type, tasks:signal(tasks), label: this.choreTypeLabels[type] }));
    //console.log(result);
    //console.log(result[1].tasks());
    return result;
  });

  // Inicijaliziraj sve choreType-ove na false
  private readonly expanded = signal<Record<ChoreType, boolean>>(
    Object.values(ChoreType).reduce((acc, type) => {
      acc[type] = false;
      return acc;
    }, {} as Record<ChoreType, boolean>)
  );

  isExpanded(cType: ChoreType) {
    return this.expanded()[cType];
  }

  expandToAddNewTask(type: ChoreType) {
    this.expanded.set(
      Object.values(ChoreType).reduce((acc, t) => {
        acc[t] = t === type; // samo kliknuti type je true, svi ostali false
        return acc;
      }, {} as Record<ChoreType, boolean>)
    );
  }

  collapseAddingNewTask(type: ChoreType) {
    this.expanded.update((exp) => ({
      ...exp,
      [type]: false,
    }));
  }
}
