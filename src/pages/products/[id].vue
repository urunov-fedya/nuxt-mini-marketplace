<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { type TProduct, CardCarouselProduct, useProductStore } from '@entities'
import { Counter } from '@ui'

const route = useRoute()
const id = Number(route.params.id)
const quantity = ref(1)

const { data: product } = await useFetch<TProduct>(`/api/products/${id}`)
useSeoMeta({
  title: product.value?.name,
  description: product.value?.shortDescription,
})
const store = useProductStore()

const hasBasketProduct = computed(() => store.hasBasketProduct(product.value!.id))

function toggleBasketProduct() {
  store.toggleBasketProduct({ ...product.value!, stock: quantity.value })
}
</script>

<template>
  <section class="container mx-auto my-20">
    <main class="flex flex-col gap-10 md:flex-row">
      <aside class="md:w-1/2">
        <card-carousel-product :items="product?.images || []" />
      </aside>
      <div class="flex flex-col md:w-1/2">
        <h2 class="mb-6 text-2xl font-medium">{{ product?.name }}</h2>
        <p class="text-gold mb-8 text-xl">{{ formatCurrency(product?.price) }}</p>
        <p class="mb-10">{{ product?.longDescription }}</p>

        <div class="flex items-center gap-5">
          <counter v-model="quantity" :min="1" :max="product?.maxQty" />
          <u-button
            color="primary"
            :variant="hasBasketProduct ? 'outline' : 'solid'"
            class="h-full flex-1"
            size="xl"
            block
            @click="toggleBasketProduct"
          >
            {{ hasBasketProduct ? 'Удалить из корзины' : 'Добавить в корзину' }}
          </u-button>
        </div>
      </div>
    </main>
  </section>
</template>
