<script setup lang="ts">
import { type TCarouselItem, CarouselProduct } from '@entities'

const { data: carousel } = await useFetch<TCarouselItem[]>('/api/carousel')

const images = computed(() => {
  return carousel.value?.map(item => item.image) || []
})
</script>

<template>
  <section class="container mx-auto mb-12">
    <carousel-product :items="images" :products="carousel!" />
  </section>
</template>
