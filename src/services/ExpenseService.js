import { normalizeExpense, validateExpense, summarizeExpenses } from '../domain/expense.js'
export class ExpenseService {
  constructor(repository) { this.repository = repository }
  async getExpenses() { return (await this.repository.list()).sort((a,b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)) }
  async createExpense(input) {
    const errors = validateExpense(input)
    if (Object.keys(errors).length) throw Object.assign(new Error('Please correct the highlighted fields.'), { validationErrors: errors })
    return this.repository.save(normalizeExpense(input))
  }
  async updateExpense(id, input) {
    const errors = validateExpense(input)
    if (Object.keys(errors).length) throw Object.assign(new Error('Please correct the highlighted fields.'), { validationErrors: errors })
    return this.repository.save(normalizeExpense({ ...input, id }))
  }
  async deleteExpense(id) { return this.repository.remove(id) }
  async getMonthlySummary(month) { return summarizeExpenses(await this.repository.list(), month) }
  async moveAllTo(targetRepository) {
    const records = await this.repository.list()
    for (const record of records) await targetRepository.save(record)
    return records.length
  }
}