<template>
  <section class="container mx-auto my-20">
    <h2 class="mb-6 text-2xl font-bold">Корзина</h2>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <cart-product-list />
      </div>
      <div class="lg:col-span-1">
        <cart-product-form :total-amount="totalAmount" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useProductStore } from '@entities'
import { CartProductList, CartProductForm } from '@features'

const productStore = useProductStore()

const totalAmount = computed(() => {
  return productStore.state.basketProducts.reduce((total: number, item: any) => {
    const price = item.discount ? item.price * (1 - item.discount / 100) : item.price
    return total + price * item.stock
  }, 0)
})
</script>
