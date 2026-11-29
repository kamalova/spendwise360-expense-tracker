/**
 * Repository port. Concrete adapters must implement list, save, remove and clear.
 * The service layer depends on this contract, never on browser storage APIs.
 */
export class ExpenseRepository {
  async list() { throw new Error('list() must be implemented') }
  async save(_expense) { throw new Error('save() must be implemented') }
  async remove(_id) { throw new Error('remove() must be implemented') }
  async clear() { throw new Error('clear() must be implemented') }
}