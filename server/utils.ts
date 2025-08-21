import { TProduct } from '~/src/entities'
import { H3Event } from 'h3'

function filterProducts<T extends H3Event['context'], K extends TProduct>(query: T, products: K[]) {
  const categoryId = query.categoryId ? Number(query.categoryId) : undefined
  const searchQuery = query.search as string | undefined
  const minPrice = query.minPrice ? Number(query.minPrice) : undefined
  const maxPrice = query.maxPrice ? Number(query.maxPrice) : undefined
  const onlyDiscounted = query.onlyDiscounted === 'true'

  let filteredProducts = [...products]

  if (categoryId) {
    filteredProducts = filteredProducts.filter(product => product.categoryId === categoryId)
  }

  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase()
    filteredProducts = filteredProducts.filter(
      product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.shortDescription.toLowerCase().includes(lowerQuery)
    )
  }

  if (minPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product => product.price >= minPrice)
  }
  if (maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product => product.price <= maxPrice)
  }

  if (onlyDiscounted) {
    filteredProducts = filteredProducts.filter(product => product.discount > 0)
  }
  const allPrices = products.map(p => p.price)
  const priceRange = {
    min: Math.min(...allPrices),
    max: Math.max(...allPrices),
  }

  const categories = [...new Set(products.map(p => p.categoryId))]

  return {
    filteredProducts,
    filters: {
      priceRange,
      categories,
      hasDiscounted: products.some(p => p.discount > 0),
    },
  }
}

function paginateProducts<T extends H3Event['context'], K extends TProduct>(
  query: T,
  filteredProducts: K[]
) {
  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 10

  const startIndex = (page - 1) * limit
  const endIndex = page * limit
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  return {
    items: paginatedProducts,
    pagination: {
      page,
      limit,
      total: filteredProducts.length,
      totalPages: Math.ceil(filteredProducts.length / limit),
    },
  }
}

export { filterProducts, paginateProducts }
