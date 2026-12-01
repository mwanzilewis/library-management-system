export function calculateFine(dueDate: Date | string, returnDate: Date | string, ratePerDay: number): number {
  const due = new Date(dueDate)
  const ret = new Date(returnDate)
  if (ret <= due) return 0
  const msPerDay = 1000 * 60 * 60 * 24
  const daysLate = Math.ceil((ret.getTime() - due.getTime()) / msPerDay)
  return daysLate * ratePerDay
}
