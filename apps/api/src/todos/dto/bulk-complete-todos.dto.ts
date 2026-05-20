import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class BulkCompleteTodosDto {
  @ApiProperty({
    example: ['1', '2'],
    type: [String],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  ids!: string[];

  @ApiProperty({
    example: true,
  })
  @IsBoolean()
  completed!: boolean;
}
