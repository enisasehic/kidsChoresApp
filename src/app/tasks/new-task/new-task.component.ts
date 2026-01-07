import { Component, inject, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../task.service';
import { ChoreType } from '../task.model';
import { TaskForm } from "../task-form/task-form.component";
import { HttpTasksService } from '../http-tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [ReactiveFormsModule, TaskForm],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  choreTypeInput = input(ChoreType.Other);
  cancel = output<void>();
  private today = new Date().toISOString().substring(0, 10);
  

  // myForm = new FormGroup({
  //   title: new FormControl('', [Validators.required]),
  //   details: new FormControl(''),
  //   //choreType: new FormControl(ChoreType.Other),
  //   scheduledFor: new FormControl(this.today)
  // });

  onCancel() {
    // this.myForm.reset();
    this.cancel.emit();
  }
}
