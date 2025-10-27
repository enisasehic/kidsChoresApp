import { Component, computed, inject, signal } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { TaskService } from './task.service';
import { ChoreType, Task, ChoreTypeLabels } from './task.model';
import { NewTaskComponent } from './new-task/new-task.component';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent, TitleCasePipe],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  private taskService = inject(TaskService);
  tasks = this.taskService.tasks;
  choreTypeLabels = ChoreTypeLabels;

  ngOnInit() {
    console.log(this.tasks);
  }

  // Grupisanje taskova po choreType
  choreGroups = computed(() => {
  const map = new Map<ChoreType, Task[]>();

  // inicijaliziraj sve tipove praznim nizom
  Object.values(ChoreType).forEach((type) => {
    map.set(type, []);
  });

  // popuni sa stvarnim taskovima
  for (const task of this.tasks()) {
    const type = task.choreType ?? ChoreType.Other;
    map.get(type)!.push(task);
  }

  // vrati niz objekata za html
  return Array.from(map, ([type, tasks]) => ({ type, tasks }));
});

// Inicijaliziraj sve choreType-ove na false
readonly expanded = signal<Record<ChoreType, boolean>>(
  Object.values(ChoreType).reduce((acc, type) => {
    acc[type] = false;
    return acc;
  }, {} as Record<ChoreType, boolean>)
);

expandToAddNewTask(type: ChoreType) {
this.expanded.set(
    Object.values(ChoreType).reduce((acc, t) => {
      acc[t] = t === type; // samo kliknuti type je true, svi ostali false
      return acc;
    }, {} as Record<ChoreType, boolean>)
  );
}

collapseAddingNewTask(type: ChoreType) {
  this.expanded.update(exp => ({
    ...exp,
    [type]: false
  }));
}
}
