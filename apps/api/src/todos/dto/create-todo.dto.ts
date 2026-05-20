import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({
    example: 'Demo Codex code generation',
    maxLength: 120,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'title must contain at least one non-space character',
  })
  @MaxLength(120)
  title!: string;

  @ApiPropertyOptional({
    example: 'Create a tiny feature, review it, and open a PR.',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}
