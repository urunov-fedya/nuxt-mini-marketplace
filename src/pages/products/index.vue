<script setup lang="ts">
import { ProductFilter, ProductList, ProductPagination } from '@features'
</script>

<template>
  <div class="container mx-auto py-10">
    <h1 class="mb-8 text-3xl font-bold">Каталог украшений</h1>
    <product-list>
      <template #header></template>
      <template #filter="filterProps">
        <product-filter
          v-if="filterProps"
          v-bind="filterProps.filters"
          @apply="filterProps.onApply"
        ></product-filter>
      </template>
      <template #pagination="paginationProps">
        <product-pagination v-bind="paginationProps"></product-pagination>
      </template>
    </product-list>
  </div>
</template>
