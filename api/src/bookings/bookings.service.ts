import { Injectable, ConflictException, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateBookingDto } from './dto/create-booking.dto'
import { BookingStatus } from '@prisma/client'

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBookingDto, userId: number) {
    if (dto.endTime <= dto.startTime) {
      throw new ConflictException('End time must be after start time')
    }

    // Conflict check: same space, same date, overlapping time
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: dto.date,
        status: { not: 'CANCELLED' },
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    })

    if (conflict) {
      throw new ConflictException('This space is already booked for the selected time')
    }

    return this.prisma.booking.create({
      data: {
        spaceId: dto.spaceId,
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        userId: dto.userId ?? userId,
        status: 'PENDING',
      },
      include: { space: true },
    })
  }

  findAll() {
    return this.prisma.booking.findMany({ include: { space: true, user: true }, orderBy: { createdAt: 'desc' } })
  }

  async updateStatus(id: number, status: BookingStatus) {
    const existing = await this.prisma.booking.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException('Booking not found')
    return this.prisma.booking.update({ where: { id }, data: { status } })
  }
}
