import { calculateFine } from './fine-calculator'

describe('calculateFine', () => {
  it('returns 0 when returned on time', () => {
    expect(calculateFine('2026-01-10', '2026-01-10', 100)).toBe(0)
  })
  it('returns 0 when returned early', () => {
    expect(calculateFine('2026-01-10', '2026-01-08', 100)).toBe(0)
  })
  it('calculates fine for late return', () => {
    // 3 days late * 100 = 300
    expect(calculateFine('2026-01-10', '2026-01-13', 100)).toBe(300)
  })
  it('rounds up partial days', () => {
    const due = new Date('2026-01-10T10:00:00Z')
    const ret = new Date('2026-01-11T11:00:00Z')
    expect(calculateFine(due, ret, 50)).toBe(100)
  })
})
