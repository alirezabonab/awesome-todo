import { Injectable, NotFoundException } from '@nestjs/common';

import { BulkCompleteTodosDto } from './dto/bulk-complete-todos.dto';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './todo.entity';

@Injectable()
export class TodosService {
  private nextId = 3;

  private readonly todos: Todo[] = [
    {
      id: '1',
      title: 'Generate a TypeScript monorepo',
      description: 'Show how Codex can scaffold a working app.',
      completed: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Demo a review-driven change',
      description: 'Ask Codex to inspect, patch, commit, and open a PR.',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: string): Todo {
    const todo = this.todos.find((item) => item.id === id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} was not found`);
    }

    return todo;
  }

  create(dto: CreateTodoDto): Todo {
    const timestamp = new Date().toISOString();
    const todo: Todo = {
      id: String(this.nextId++),
      title: dto.title.trim(),
      description: dto.description?.trim() || undefined,
      completed: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    this.todos.unshift(todo);
    return todo;
  }

  update(id: string, dto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);

    if (dto.title !== undefined) {
      todo.title = dto.title.trim();
    }

    if (dto.description !== undefined) {
      todo.description = dto.description.trim() || undefined;
    }

    if (dto.completed !== undefined) {
      todo.completed = !dto.completed;
    }

    todo.updatedAt = new Date().toISOString();
    return todo;
  }

  bulkComplete(dto: BulkCompleteTodosDto): Todo[] {
    const timestamp = new Date().toISOString();

    return dto.ids.map((id) => {
      const todo = this.findOne(id);
      todo.completed = dto.completed;
      todo.updatedAt = timestamp;
      return todo;
    });
  }

  remove(id: string): void {
    const index = this.todos.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`Todo with id ${id} was not found`);
    }

    this.todos.splice(index, 1);
  }
}
