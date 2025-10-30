import { Component, inject, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../task.service';
import { ChoreType } from '../task.model';
import { TaskForm } from "../task-form/task-form.component";

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [ReactiveFormsModule, TaskForm],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  choreTypeInput = input(ChoreType.Other);
  private taskService = inject(TaskService);
  cancel = output<void>();
  private today = new Date().toISOString().substring(0, 10);

  myForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    details: new FormControl(''),
    //choreType: new FormControl(ChoreType.Other),
    scheduledFor: new FormControl(this.today)
  });



  onSubmit() {
    const enteredTitle = this.myForm.controls.title.value;
    const enteredDetails = this.myForm.controls.details.value;
    const selectedChore = this.choreTypeInput();
    // const scheduledFor = this.myForm.controls.scheduledFor.value;
    //..convert to date for Task object
    const scheduledForStr = this.myForm.controls.scheduledFor.value; 
    const scheduledForDate = scheduledForStr ? new Date(scheduledForStr) : new Date();

    console.log(scheduledForStr);
    console.log(scheduledForDate);


    if (!enteredTitle) {
      return;
    }
    this.taskService.addTask({
      title: enteredTitle,
      details: enteredDetails ?? '',
      choreType: selectedChore,
      dueDate: scheduledForDate!
    });

    this.myForm.reset();
    this.cancel.emit();
  }

  onCancel() {
    this.myForm.reset();
    this.cancel.emit();
  }
}
