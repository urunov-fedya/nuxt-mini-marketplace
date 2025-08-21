<script setup lang="ts">
import { type TProduct, CardBasketProduct, useProductStore } from '@entities'

const productStore = useProductStore()
const basketItems = computed(() => productStore.state.basketProducts)

const totalPrice = computed(() => {
  return basketItems.value.reduce((total: number, item: TProduct) => {
    const price = item.discount ? item.price * (1 - item.discount / 100) : item.price
    return total + price * (item.stock ?? 1)
  }, 0)
})

function removeItem(product: any) {
  productStore.removeBasketProduct(product)
}
</script>

<template>
  <div class="flex flex-col">
    <h3 class="mb-4 text-xl font-semibold">Товары в корзине</h3>

    <div v-if="basketItems.length > 0" class="flex flex-col">
      <card-basket-product
        v-for="item in basketItems"
        :key="item.id"
        :product="item"
        v-model:count="item.stock"
        @remove="removeItem(item)"
      />

      <div class="mt-6 flex items-center justify-between pt-4">
        <span class="text-lg font-medium">Итого:</span>
        <span class="text-xl font-bold">{{ formatCurrency(totalPrice) }}</span>
      </div>
    </div>

    <div v-else class="flex flex-col items-center justify-center py-10">
      <p class="text-lg text-gray-500">Ваша корзина пуста</p>
    </div>
  </div>
</template>
