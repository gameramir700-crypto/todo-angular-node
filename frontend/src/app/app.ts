import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskService } from './task.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly taskService = inject(TaskService);

  protected readonly tasks = signal<Task[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected newTitle = '';

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading.set(true);
    this.error.set(null);
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de contacter le serveur backend (http://localhost:3000).');
        this.loading.set(false);
      },
    });
  }

  addTask(): void {
    const title = this.newTitle.trim();
    if (!title) return;

    this.error.set(null);
    this.taskService.createTask(title).subscribe({
      next: (created) => {
        this.tasks.update((list) => [created, ...list]);
        this.newTitle = '';
      },
      error: () => {
        this.error.set("Erreur lors de l'ajout de la tâche.");
      },
    });
  }

  toggleTask(task: Task): void {
    this.error.set(null);
    this.taskService.updateTask(task.id, { completed: !task.completed }).subscribe({
      next: (updated) => {
        this.tasks.update((list) =>
          list.map((item) => (item.id === updated.id ? updated : item))
        );
      },
      error: () => {
        this.error.set('Erreur lors de la mise à jour de la tâche.');
      },
    });
  }

  deleteTask(id: number): void {
    this.error.set(null);
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks.update((list) => list.filter((item) => item.id !== id));
      },
      error: () => {
        this.error.set('Erreur lors de la suppression de la tâche.');
      },
    });
  }
}
