import { Component, inject, input, signal } from '@angular/core';
import { ChoreType, Task } from '../task.model';
import { TaskService } from '../task.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  task = input.required<Task>();
  private taskService = inject(TaskService);

  editing = signal(false);

  editForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    details: new FormControl(''),
    choreType: new FormControl(ChoreType.Other)
  });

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
    this.editing.set(true);
    this.editForm.setValue({
      title: this.task().title,
      details: this.task().details,
      choreType: this.task().choreType,
    });
  }

  saveTask() {
    if (this.editForm.valid) {
      const updatedTask: Task = {
        ...this.task(),
        title: this.editForm.controls.title.value!,
        details: this.editForm.controls.details.value!,
        choreType: this.editForm.controls.choreType.value!
      };
      console.log(updatedTask.details);
      this.taskService.updateTask(updatedTask);
      this.editing.set(false);
    }
  }

  cancelEdit() {
    this.editing.set(false);
  }
}
