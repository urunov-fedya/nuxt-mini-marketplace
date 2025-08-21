export type TProduct = {
  id: number
  name: string
  price: number
  shortDescription: string
  longDescription: string
  sku: string
  stock?: number
  maxQty: number
  discount: number
  images: string[]
  categoryId: number
  createdAt: Date | number | string
  updatedAt: Date | number | string
}

export type TProductCategory = {
  id: number
  name: string
  alias: string
}

export type TCarouselItem = {
  id: number
  name: string
  price: number
  href: string
  image: string
}
