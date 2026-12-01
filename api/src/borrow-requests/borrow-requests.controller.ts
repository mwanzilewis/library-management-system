import { Controller, Post, Get, Patch, Body, Param, Req, UseGuards } from '@nestjs/common'
import { BorrowRequestsService } from './borrow-requests.service'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto'
import { BorrowStatus } from '@prisma/client'

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Body() dto: CreateBorrowRequestDto, @Req() req: any) {
    const userId = req.user?.id ?? req.user?.userId ?? dto.userId ?? 1
    return this.service.create(dto, Number(userId))
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id))
  }

  @Patch(':id')
  updateStatus(@Param('id') id: string, @Body() body: { status: BorrowStatus; returnDate?: string }) {
    return this.service.updateStatus(Number(id), body.status, body.returnDate)
  }
}
