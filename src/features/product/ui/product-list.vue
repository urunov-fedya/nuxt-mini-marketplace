<script lang="ts" setup>
import type { TPagination, TResponse } from '@types'
import { type TProduct, CardProduct } from '@entities'
import type { Filters, ProductFilterProps } from './product-filter.vue'

const slots = defineSlots<
  Partial<{
    header: () => void
    pagination: (props: Partial<TPagination>) => void
    footer: () => void
    filter: (
      props: Partial<{ filters: ProductFilterProps; onApply: (params: Filters) => void }>
    ) => void
  }>
>()

const route = useRoute()
const page = computed(() => Number(route.query.page) || 1)
const limit = computed(() => Number(route.query.limit) || 10)

const { data, refresh } = await useFetch<TResponse<TProduct[]>>('/api/products', {
  query: computed(() => ({
    page: page.value,
    limit: limit.value,
    search: route.query.search,
    categoryId: route.query.categoryId,
    minPrice: route.query.minPrice,
    maxPrice: route.query.maxPrice,
    onlyDiscounted: route.query.onlyDiscounted,
  })),
})

const products = computed(() => data.value?.items || [])
</script>

<template>
  <section class="container mx-auto">
    <template v-if="slots.header">
      <slot name="header" />
    </template>
    <header v-else class="mb-10 flex items-center justify-between">
      <h2 class="text-2xl font-bold">Последние поступления</h2>
      <nuxt-link to="/products" class="text-gold">Показать все</nuxt-link>
    </header>

    <!-- Список товаров -->
    <section class="flex gap-10">
      <slot name="filter" :filters="route.query" :onApply="params => refresh()" />
      <main class="flex flex-1 flex-col gap-5">
        <div class="grid gap-x-14 gap-y-20 md:grid-cols-3">
          <card-product v-for="product in products" :key="product.id" :data="product" />
        </div>
        <slot name="pagination" v-bind="data?.pagination" />
      </main>
    </section>
  </section>
</template>
