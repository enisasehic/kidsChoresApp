import { Component, inject, input, signal } from '@angular/core';
import { ChoreType, Task } from '../task.model';
import { HttpTasksService } from '../http-tasks.service';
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
  private httpTaskService = inject(HttpTasksService);

  editing = signal(false);

  toggleCompleted() {
    // this.taskService.toggleComplete(this.task().taskId);
    const updatedTask = { ...this.task(), completed: !this.task().completed };
    this.httpTaskService.updateExistingTask(updatedTask).subscribe({
      //next: (task) => console.log('Task completed:', task),
      error: (err) => console.error('Error saving task:', err),
    });
  }

  deleteTask() {
    const confirmed = confirm('Are you sure you want to delete this task?');
    if (confirmed) {
      // this.taskService.removeTask(this.task().taskId);
      this.httpTaskService.deleteTask(this.task().taskId).subscribe({
        //next: (task) => console.log('Task deleted:', task),
        error: (err) => console.error('Error deleting task:', err),
      });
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
