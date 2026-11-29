import { describe, expect, it } from 'vitest'
import { summarizeExpenses, validateExpense } from './expense.js'
describe('expense domain logic', () => {
  it('rejects missing title and non-positive amounts', () => {
    expect(validateExpense({title:'',amount:0,category:'Food',date:'2026-11-01'})).toMatchObject({title:'Add a description.',amount:'Enter an amount greater than zero.'})
  })
  it('summarizes only expenses in the selected month', () => {
    const rows=[{date:'2026-11-02',amount:12,category:'Food'},{date:'2026-11-03',amount:8,category:'Food'},{date:'2026-10-30',amount:50,category:'Travel'}]
    expect(summarizeExpenses(rows,'2026-11')).toEqual({total:20,count:2,byCategory:[{category:'Food',amount:20}]})
  })
})