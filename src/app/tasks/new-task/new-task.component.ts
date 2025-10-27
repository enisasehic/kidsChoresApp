import { Component, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../task.service';
import { ChoreType } from '../task.model';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  myForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    details: new FormControl(''),
    choreType: new FormControl(ChoreType.Other)
  });

  private taskService = inject(TaskService);
  cancel = output<void>();
 

  onSubmit() {
     const enteredTitle = this.myForm.controls.title.value;
     const enteredDetails = this.myForm.controls.details.value;
     const selectedChore = this.myForm.controls.choreType.value;

    if (!enteredTitle) {
      return;
    }
    this.taskService.addTask({
      title: enteredTitle,
      details: enteredDetails ?? '',
      choreType: selectedChore!
    });

    this.myForm.reset();
    this.cancel.emit();
  }

  onCancel() {
    this.myForm.reset();
    this.cancel.emit();
  }
}
