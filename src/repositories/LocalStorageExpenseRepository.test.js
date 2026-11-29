import { beforeEach, describe, expect, it } from 'vitest'
import { LocalStorageExpenseRepository } from './LocalStorageExpenseRepository.js'
describe('LocalStorageExpenseRepository', () => {
  let repo
  beforeEach(()=>{localStorage.clear();repo=new LocalStorageExpenseRepository()})
  it('creates, reads, updates and deletes records', async()=>{
    const item={id:'1',title:'Lunch',amount:12}
    await repo.save(item);expect(await repo.list()).toEqual([item])
    await repo.save({...item,amount:15});expect((await repo.list())[0].amount).toBe(15)
    await repo.remove('1');expect(await repo.list()).toEqual([])
  })
})