import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateTicketDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  subject!: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(1000)
  body!: string;

  @IsIn(['open', 'pending', 'closed'])
  @IsOptional()
  status?: string;
}
