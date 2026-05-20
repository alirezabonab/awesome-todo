import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { BulkCompleteTodosDto } from './dto/bulk-complete-todos.dto';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './todo.entity';
import { TodosService } from './todos.service';

@ApiTags('todos')
@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  @ApiOperation({ summary: 'List todos' })
  @ApiOkResponse({ type: Todo, isArray: true })
  findAll(): Todo[] {
    return this.todosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a todo' })
  @ApiOkResponse({ type: Todo })
  @ApiNotFoundResponse({ description: 'Todo not found' })
  findOne(@Param('id') id: string): Todo {
    return this.todosService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a todo' })
  @ApiCreatedResponse({ type: Todo })
  create(@Body() dto: CreateTodoDto): Todo {
    return this.todosService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a todo' })
  @ApiOkResponse({ type: Todo })
  @ApiNotFoundResponse({ description: 'Todo not found' })
  update(@Param('id') id: string, @Body() dto: UpdateTodoDto): Todo {
    return this.todosService.update(id, dto);
  }

  @Post('bulk-complete')
  @ApiOperation({ summary: 'Bulk update todo completion' })
  @ApiOkResponse({ type: Todo, isArray: true })
  bulkComplete(@Body() dto: BulkCompleteTodosDto): Todo[] {
    return this.todosService.bulkComplete(dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete a todo' })
  @ApiNoContentResponse({ description: 'Todo deleted' })
  @ApiNotFoundResponse({ description: 'Todo not found' })
  remove(@Param('id') id: string): void {
    this.todosService.remove(id);
  }
}
