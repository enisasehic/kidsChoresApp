import { Component, inject, input, output, effect } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../task.service';
import { ChoreType, Task } from '../task.model';
import { formatDate } from '../../helpers/date-helper';
import { HttpTasksService } from '../http-tasks.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskForm {
  choreType = input(ChoreType.Other);
  private taskService = inject(TaskService);
  cancel = output<void>();
  private today = formatDate(new Date());
  mode = input<'add' | 'edit'>('add');
  task = input<Task>();
  private httpTaskService = inject(HttpTasksService);

  form = new FormGroup({
    title: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    details: new FormControl<string>('', { nonNullable: true }),
    scheduledFor: new FormControl<string>(this.today, { nonNullable: true }),
  });

  private patchFormEffect = effect(() => {
    if (this.mode() === 'edit' && this.task()) {
      this.form.setValue({
        title: this.task()!.title,
        details: this.task()!.details,
        scheduledFor: formatDate(new Date(this.task()!.dueDate)),
      });
    } else if (this.mode() === 'add') {
      this.form.reset({
        title: '',
        details: '',
        scheduledFor: this.today,
      });
    }
  });

  onSubmit() {
    if (!this.form.valid) return;

    // Sigurno tipizirano, nema null/undefined
    const title: string = this.form.controls.title.value;
    const details: string = this.form.controls.details.value;
    const scheduledFor: string = this.form.controls.scheduledFor.value;
    const dueDate = new Date(scheduledFor);
    const choreType = this.choreType();

    if (this.mode() === 'add') {
      // this.taskService.addTask({ title, details, choreType, dueDate });
      this.httpTaskService
        .addNewTask({
          title: title,
          details: details ?? '',
          choreType: choreType,
          dueDate: dueDate,
        })
        .subscribe({
          //next: (task) => console.log('Task saved:', task),
          error: (err) => console.error('Error saving task:', err),
        });
    } else if (this.mode() === 'edit' && this.task()) {
      const currTask = this.task();
      if (!currTask) return;
      const updatedTask: Task = { ...currTask, title, details, dueDate };
      // this.taskService.updateTask(updatedTask);
      this.httpTaskService.updateExistingTask(updatedTask).subscribe({
       // next: (task) => console.log('Task saved:', task),
        error: (err) => console.error('Error saving task:', err),
      });
    }

    this.cancel.emit();
  }

  onCancel() {
    this.form.reset({
      title: '',
      details: '',
      scheduledFor: this.today,
    });
    this.cancel.emit();
  }
}
