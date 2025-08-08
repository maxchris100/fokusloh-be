import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

export class PaginationList {
  @ApiProperty({
    description: 'Page number',
    minimum: 1,
    default: 1,
    required: false,
  })
  @IsOptional()
  page?: string;

  @ApiProperty({
    description: 'Limit number',
    minimum: 1,
    maximum: 100,
    default: 10,
    required: false,
  })
  @IsOptional()
  limit?: string;
}

export class DataCreatedDTO {
  @ApiProperty({
    description: 'Created ID',
    example: '220149ad-d7c6-490c-9a0b-bd3c8652992b',
  })
  id: string;
}

export class MetaDTO {
  @ApiProperty({ description: 'Total number of items', example: 10 })
  total: number;

  @ApiProperty({ description: 'Current page number', example: 1 })
  page: number;

  @ApiProperty({ description: 'Number of items per page', example: 10 })
  pageSize: number;

  @ApiProperty({ description: 'Total number of pages', example: 2 })
  pageTotal: number;
}

export class BaseListResponseDTO<T> {
  @ApiProperty({ description: 'Response message', example: 'Success' })
  message: string;

  @ApiProperty({
    description: 'Array of items',
    type: 'array',
    items: { type: 'object' },
  })
  data: T;

  @ApiProperty({ description: 'Pagination metadata', type: () => MetaDTO })
  meta?: MetaDTO;
}

export class BaseResponseDTO<T> {
  @ApiProperty()
  message: string;

  @ApiProperty()
  data?: T;
}

export class BaseResponseErrorDTO {
  @ApiProperty({
    description: 'Error message',
    example: 'Bad Request',
  })
  message: string;

  @ApiProperty({
    description: 'Detailed error description',
    example: {
      name: ['Name is required'],
    },
  })
  error?: any;
}

export class BaseResponseFormErrorDTO {
  @ApiProperty({
    description: 'Error message',
    example: 'Bad Request',
  })
  message: string;

  @ApiProperty({
    description: 'Detailed error description',
    example: ['Validation failed (uuid is expected)'],
  })
  error?: string[];
}

export class ActionResponseDTO {
  @ApiProperty({
    description: 'Data ID',
  })
  id: string;

}
