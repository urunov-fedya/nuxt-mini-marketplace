<script lang="ts" setup>
import type { TProduct } from '../model/types'

const props = defineProps<{ data: TProduct }>()
</script>

<template>
  <nuxt-link
    :to="`/products/${props.data.id}`"
    class="hover:border-gold flex w-auto flex-col self-baseline rounded-2xl p-4 transition hover:border hover:shadow"
  >
    <div class="overflow-hidden rounded-2xl">
      <img :src="props.data.images[0]" alt="Product Image" class="size-full object-cover" />
    </div>
    <h3 class="mt-6 mb-4 text-xl">{{ props.data.name }}</h3>
    <p class="text-gold text-xl">{{ formatCurrency(props.data.price) }}</p>
  </nuxt-link>
</template>
