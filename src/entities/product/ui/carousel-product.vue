<script lang="ts" setup>
import type { CarouselProps } from '@nuxt/ui'
import type { TCarouselItem } from '@entities'

interface ExtendedCarouselProps extends /* @vue-ignore */ CarouselProps {
  products?: TCarouselItem[]
}

const props = defineProps<ExtendedCarouselProps>()

const slots = useSlots()
</script>

<template>
  <UCarousel v-slot="{ item, index }" v-bind="props" dots class="w-full">
    <template v-if="slots.default">
      <slot :item="item" />
    </template>
    <template v-else>
      <div class="relative h-[85dvh] w-full">
        <img
          :src="item?.toString()"
          class="absolute inset-0 size-full rounded-lg object-cover object-center"
        />
        <div class="absolute flex h-full flex-col items-start justify-center p-12">
          <h2 class="mb-4">{{ props.products?.[index].name }}</h2>
          <p class="mb-12">{{ formatCurrency(props.products?.[index].price) }}</p>
          <nuxt-link
            :to="`/products/${props.products?.[index].id}`"
            class="border-gold flex w-auto flex-col self-baseline rounded-2xl border p-4 transition hover:border hover:shadow"
          >
            Подробнее
          </nuxt-link>
        </div>
      </div>
    </template>
  </UCarousel>
</template>
