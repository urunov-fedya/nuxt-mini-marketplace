<script setup>
import { ProductList, ProductSlider } from '@features'

useHead({
  title: 'Главная',
})
defineOptions({
  name: 'HomePage',
})
</script>

<template>
  <product-slider />
  <main>
    <product-list />
  </main>
</template>
