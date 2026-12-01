import { IsInt, IsString, IsNotEmpty, IsOptional } from 'class-validator'

export class CreateBookingDto {
  @IsInt()
  spaceId: number

  @IsString()
  @IsNotEmpty()
  date: string

  @IsString()
  @IsNotEmpty()
  startTime: string

  @IsString()
  @IsNotEmpty()
  endTime: string

  @IsInt()
  @IsOptional()
  userId?: number
}
