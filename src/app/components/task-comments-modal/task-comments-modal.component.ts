import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, Inject, Input, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ITaskFormModalData } from '../../interfaces/task-form-modal-data.interface';
import { ITask } from '../../interfaces/task.interface';

@Component({
  selector: 'app-task-comments-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './task-comments-modal.component.html',
  styleUrl: './task-comments-modal.component.css'
})
export class TaskCommentsModalComponent {
  isInvalid: boolean = true;
  @Input() task!: ITask;
  readonly _dialogRef = inject(DialogRef);
  taskCommentsForm!: FormGroup;

  ngOnInit() {
    this.taskCommentsForm = new FormGroup({
      comment: new FormControl('', [Validators.required, Validators.minLength(5)])
    });
  }

  isInvalidField(input: boolean): boolean {
    return input;
  }

  closeModal() {
    this._dialogRef.close(this.taskCommentsForm.value);
  }
}
