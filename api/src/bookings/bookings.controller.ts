import { Controller, Post, Get, Patch, Body, Param, Req } from '@nestjs/common'
import { BookingsService } from './bookings.service'
import { CreateBookingDto } from './dto/create-booking.dto'
import { BookingStatus } from '@prisma/client'

@Controller('bookings')
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Post()
  create(@Body() dto: CreateBookingDto, @Req() req: any) {
    const userId = req.user?.id ?? req.user?.userId ?? dto.userId ?? 1
    return this.service.create(dto, Number(userId))
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Patch(':id')
  updateStatus(@Param('id') id: string, @Body() body: { status: BookingStatus }) {
    return this.service.updateStatus(Number(id), body.status)
  }
}
