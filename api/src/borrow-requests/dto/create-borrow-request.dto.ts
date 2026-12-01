import { IsInt, IsOptional } from 'class-validator'

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number

  @IsInt()
  @IsOptional()
  userId?: number
}
