<script setup lang="ts">
defineProps<{ items: string[] }>()

const carousel = useTemplateRef('carousel')
const activeIndex = ref(0)

function onClickPrev() {
  activeIndex.value--
}
function onClickNext() {
  activeIndex.value++
}
function onSelect(index: number) {
  activeIndex.value = index
}

function select(index: number) {
  activeIndex.value = index

  carousel.value?.emblaApi?.scrollTo(index)
}
</script>

<template>
  <div class="flex w-full flex-1 flex-row-reverse items-start justify-end gap-4">
    <UCarousel
      ref="carousel"
      v-slot="{ item }"
      orientation="vertical"
      :items="items"
      :ui="{ container: 'h-[336px]' }"
      :prev="{ onClick: onClickPrev }"
      :next="{ onClick: onClickNext }"
      class="max-w-xs"
      @select="onSelect"
    >
      <img :src="item" class="size-full rounded-lg object-contain" />
    </UCarousel>

    <div class="flex flex-col gap-4">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="size-11 cursor-pointer opacity-40 transition-opacity hover:opacity-100"
        :class="{
          'border-gold overflow-hidden rounded-xl border opacity-100': activeIndex === index,
        }"
        @click="select(index)"
      >
        <img :src="item" width="44" height="44" class="rounded-lg" />
      </div>
    </div>
  </div>
</template>
