import { products } from '~/server/db'

export default defineEventHandler(event => {
  const id = Number(event.context.params?.id)
  return products.find(p => p.id === id) || { error: 'Not found' }
})
