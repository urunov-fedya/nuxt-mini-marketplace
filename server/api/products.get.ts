import { products } from '../db'
import { filterProducts, paginateProducts } from '../utils'

export default defineEventHandler(event => {
  const query = getQuery(event)

  const { filteredProducts, filters } = filterProducts(query, products)
  const { items, pagination } = paginateProducts(query, filteredProducts)

  return { items, pagination, filters }
})
