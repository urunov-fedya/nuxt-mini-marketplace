<script setup lang="ts">
import { Counter } from '@ui'
import type { TProduct } from '../model/types'

const props = defineProps<{
  product: TProduct
}>()

const count = defineModel<number>('count', {
  default: 1,
})

const emit = defineEmits<{
  remove: [product: TProduct]
}>()

const discountedPrice = computed(() => {
  if (props.product.discount) {
    return props.product.price * (1 - props.product.discount / 100)
  }
  return props.product.price
})

function updateCount(value: number) {
  if (value >= 1 && value <= props.product.maxQty) {
    count.value = value
  }
}

function onRemove() {
  emit('remove', props.product)
}
</script>

<template>
  <nuxt-link :to="`/products/${props.product.id}`" class="flex items-start gap-4 border-b py-4">
    <img :src="product.images[0]" :alt="product.name" class="h-24 w-24 object-cover" />
    <div class="flex flex-1 flex-col gap-1">
      <header class="flex items-start justify-between">
        <aside>
          <h3 class="text-lg font-medium">{{ product.name }}</h3>
          <div class="text-gold">
            <span v-if="product.discount" class="mr-2 text-sm text-gray-400 line-through">
              {{ formatCurrency(product.price) }}
            </span>
            <span class="text-lg">{{ formatCurrency(discountedPrice) }}</span>
          </div>
        </aside>
        <aside class="flex items-start gap-2">
          <counter
            v-model="count"
            :min="1"
            :max="product.maxQty"
            @update:modelValue="updateCount"
          ></counter>
          <u-button @click.stop="onRemove" variant="ghost" class="text-old-neutral-950">
            <u-icon name="heroicons:x-mark" />
          </u-button>
        </aside>
      </header>
    </div>
  </nuxt-link>
</template>
