import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, ElementRef, inject, Inject, Input, input, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ITaskFormModalData } from '../../interfaces/task-form-modal-data.interface';
import { ITask } from '../../interfaces/task.interface';
import { generate } from 'rxjs';
import { generateUniqueIdWithTimestamp } from '../../utils/generate-unique-id-with-timestamp';
import { IComment } from '../../interfaces/comment.interface';

@Component({
  selector: 'app-task-comments-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './task-comments-modal.component.html',
  styleUrl: './task-comments-modal.component.css'
})
export class TaskCommentsModalComponent {
  commentControl = new FormControl('', [Validators.required]);
  taskCommentsChanged = false;

  @ViewChild('commentInput') commentInputRef!: ElementRef<HTMLInputElement>;

  readonly _task: ITask = inject(DIALOG_DATA);
  private readonly _dialogRef = inject(DialogRef);

  isInvalidField(input: boolean): boolean {
    return input;
  }

  closeModal() {
    this._dialogRef.close(this.taskCommentsChanged);
  }

  addComment() {
    //cria um novo comentário
    const newComment: IComment = {
      id: generateUniqueIdWithTimestamp(),
      description: this.commentControl.value ? this.commentControl.value : '',
    };
    //adiciona o novo comentário na lista de comentários temporária
    this._task.comments.unshift(newComment);
    //reset do campo
    this.commentControl.reset();
    //sinaliza que houve alteração nos comentários da tarefa
    this.taskCommentsChanged = true
    //foca novamente no campo de input
    this.commentInputRef.nativeElement.focus();
  }

  removeComment(commentId: string) {
    //filtra a lista de comentários temporária removendo o comentário com o id informado
    this._task.comments = this._task.comments.filter(comment => comment.id !== commentId);
    //sinaliza que houve alteração nos comentários da tarefa
    this.taskCommentsChanged = true;
  }
}
