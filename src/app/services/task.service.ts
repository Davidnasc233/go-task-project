import { Injectable } from "@angular/core";
import { BehaviorSubject, map } from "rxjs";
import { ITask } from "../interfaces/task.interface";
import { ITaskFormControls } from "../interfaces/task-form-controls.interface";
import { TaskStatusEnum } from "../enums/task-status.enum";
import { generateUniqueIdWithTimestamp } from "../utils/generate-unique-id-with-timestamp";

@Injectable({
  providedIn: 'root'
})

export class TaskService {
  loadTasks() {
    throw new Error('Method not implemented.');
  }
  //tarefas em a fazer
  private todoTasks$ = new BehaviorSubject<ITask[]>([]);
  readonly todoTasks = this.todoTasks$
  .asObservable()
  .pipe(map((tasks) => structuredClone(tasks)));


  //tarefas em fazendo
  private doingTasks$ = new BehaviorSubject<ITask[]>([]);
  readonly doingTasks = this.doingTasks$
  .asObservable()
  .pipe(map((tasks) => structuredClone(tasks)));


  //tarefas em concluido
  private doneTasks$ = new BehaviorSubject<ITask[]>([]);
  readonly doneTasks = this.doneTasks$
  .asObservable()
  .pipe(map((tasks) => structuredClone(tasks)));

  addTask(taskInfos: ITaskFormControls) {
    const newTask: ITask = {
      ...taskInfos,
      status: TaskStatusEnum.TODO,
      id: generateUniqueIdWithTimestamp(),
      comments: []
    }

    const currentList = this.todoTasks$.value;

    this.todoTasks$.next([...currentList, newTask]);
  }

  updateTaskStatus(taskId: string, taskCurrentStatus: TaskStatusEnum, taskNextStatus: TaskStatusEnum) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const nextTaskList = this.getTaskListByStatus(taskNextStatus);
    const currentTask = currentTaskList.value.find((task) => task.id === taskId);

    if (currentTask) {
      //atualiza o status da tarefa
      currentTask.status = taskNextStatus;
      //remove a tarefa da lista atual
      const currentTaskListWithoutTask = currentTaskList.value.filter((task) => task.id !== taskId);
      currentTaskList.next([...currentTaskListWithoutTask]);
      //adiciona a tarefa na proxima lista
      nextTaskList.next([...nextTaskList.value, currentTask]);
    }
  }

  getTaskListByStatus(taskStatus: TaskStatusEnum) {
    const taskListObj = {
      [TaskStatusEnum.TODO]: this.todoTasks$,
      [TaskStatusEnum.DOING]: this.doingTasks$,
      [TaskStatusEnum.DONE]: this.doneTasks$, 
    }

    return taskListObj[taskStatus];
  }
}