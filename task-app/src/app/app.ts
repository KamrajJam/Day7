import { Component, signal } from '@angular/core';

interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class AppComponent {

  title = signal('My Tasks');

  tasks = signal<Task[]>([
    { id: 1, title: 'Learn Angular data binding', done: true },
    { id: 2, title: 'Set up Express server', done: true },
    { id: 3, title: 'Build task list component', done: false }
  ]);

  taskCount = signal(this.tasks().length);

  markDone(taskId: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === taskId
          ? { ...task, done: true }
          : task
      )
    );
  }
}