import { Component, inject, input, signal } from '@angular/core';
import { ChoreType, Task } from '../task.model';
import { TaskService } from '../task.service';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskForm } from '../task-form/task-form.component';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [ReactiveFormsModule, TaskForm],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  task = input.required<Task>();
  private taskService = inject(TaskService);

  editing = signal(false);

  toggleCompleted() {
    this.taskService.toggleComplete(this.task().taskId);
  }

  deleteTask() {
    const confirmed = confirm('Are you sure you want to delete this task?');
    if (confirmed) {
      this.taskService.removeTask(this.task().taskId);
    }
  }

  editTask() {
    console.log(this.task().dueDate);
    this.editing.set(true);
  }

  cancelEdit() {
    this.editing.set(false);
  }
}
