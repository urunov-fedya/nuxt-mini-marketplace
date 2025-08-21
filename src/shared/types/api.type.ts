export type TResponse<T> = {
  items: T
  pagination: TPagination
  filters: TFilter
}

export type TFilter = {
  priceRange: {
    min: number
    max: number
  }
  categories: number[]
  hasDiscounted: boolean
}

export type TPagination = {
  page: number
  limit: number
  total: number
  totalPages: number
}
