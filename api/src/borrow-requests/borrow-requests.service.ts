import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { BorrowStatus } from '@prisma/client'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto'
import { calculateFine } from './fine-calculator'

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBorrowRequestDto, userId: number) {
    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() + 14)
    return this.prisma.borrowRequest.create({
      data: {
        bookId: dto.bookId,
        userId: dto.userId ?? userId,
        status: 'PENDING',
        dueDate,
        fineAmount: 0,
      },
      include: { book: true },
    })
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({ include: { book: true, user: true }, orderBy: { createdAt: 'desc' } })
  }

  findOne(id: number) {
    return this.prisma.borrowRequest.findUnique({ where: { id }, include: { book: true, user: true } })
  }

  async updateStatus(id: number, status: BorrowStatus, returnDate?: string) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException('Borrow request not found')

    let fineAmount = existing.fineAmount
    let returnDateValue: Date | null = existing.returnDate

    if (status === 'RETURNED') {
      returnDateValue = returnDate ? new Date(returnDate) : new Date()
      fineAmount = calculateFine(existing.dueDate, returnDateValue, 100)
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status, returnDate: returnDateValue, fineAmount },
      include: { book: true },
    })
  }
}
