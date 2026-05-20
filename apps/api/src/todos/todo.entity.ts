import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Todo {
  @ApiProperty({ example: '1' })
  id!: string;

  @ApiProperty({ example: 'Demo Codex code generation' })
  title!: string;

  @ApiPropertyOptional({ example: 'Build a small full-stack feature.' })
  description?: string;

  @ApiProperty({ example: false })
  completed!: boolean;

  @ApiProperty({ example: '2026-05-20T08:00:00.000Z' })
  createdAt!: string;

  @ApiProperty({ example: '2026-05-20T08:00:00.000Z' })
  updatedAt!: string;
}
