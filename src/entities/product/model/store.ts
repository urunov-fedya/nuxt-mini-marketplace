import { defineStore } from 'pinia'
import type { TProduct } from './types'

export type TProductStore = {
  products: TProduct[]
  basketProducts: TProduct[]
}

export const useProductStore = defineStore(
  'product',
  () => {
    const state = reactive<TProductStore>({
      products: [],
      basketProducts: [],
    })

    const hasBasketProduct = (id: number) => {
      return state.basketProducts.some(p => p.id === id)
    }
    const addBasketProduct = (product: TProduct) => {
      state.basketProducts.push(product)
    }
    const removeBasketProduct = (product: TProduct) => {
      state.basketProducts = state.basketProducts.filter(p => p.id !== product.id)
    }
    const toggleBasketProduct = (product: TProduct) => {
      if (hasBasketProduct(product.id)) {
        removeBasketProduct(product)
      } else {
        addBasketProduct(product)
      }
    }

    return {
      state,
      hasBasketProduct,
      addBasketProduct,
      removeBasketProduct,
      toggleBasketProduct,
    }
  },
  {
    persist: true,
  }
)
