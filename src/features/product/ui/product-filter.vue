<script setup lang="ts">
import { ref, watch, defineEmits } from 'vue'

export type PriceRange = {
  min: number
  max: number
}

export type Filters = {
  search?: string
  categoryId?: number
  minPrice?: number
  maxPrice?: number
  onlyDiscounted?: boolean
}

export type ProductFilterProps = Filters & {
  priceRange?: PriceRange
  categories?: number[]
  hasDiscounted?: boolean
}

const props = defineProps<ProductFilterProps>()
const route = useRoute()
const page = computed(() => Number(route.query.page) || 1)

// Состояние фильтров
const filters = ref<Filters>({
  search: props?.search || '',
  categoryId: props?.categoryId,
  minPrice: props?.minPrice || props.priceRange?.min,
  maxPrice: props?.maxPrice || props.priceRange?.max,
  onlyDiscounted: props?.onlyDiscounted || false,
})

// Категории
const categoryOptions = [
  { id: 1, name: 'Серьги' },
  { id: 2, name: 'Кольца' },
  { id: 3, name: 'Ожерелья' },
  { id: 4, name: 'Браслеты' },
]

// Слайдер цены
const priceSlider = ref([
  filters.value.minPrice || props.priceRange?.min || 0,
  filters.value.maxPrice || props.priceRange?.max || 1000,
])

// Следим за изменением слайдера и обновляем фильтры
watch(priceSlider, newValue => {
  filters.value.minPrice = newValue[0]
  filters.value.maxPrice = newValue[1]
})

// События
const emit = defineEmits(['update:filters', 'apply'])

// Отслеживаем изменения фильтров
watch(
  filters,
  newFilters => {
    emit('update:filters', { ...newFilters })
  },
  { deep: true }
)

// Применение фильтров
function applyFilters() {
  emit('apply', { ...filters.value })

  // if (page.value !== 1) {
  // }
  navigateTo({
    query: {
      ...route.query,
      ...filters.value,
      onlyDiscounted: filters.value.onlyDiscounted?.toString(),
      page: 1,
    },
  })
}

// Сброс фильтров
function resetFilters() {
  filters.value = {
    search: '',
    categoryId: undefined,
    minPrice: props.priceRange?.min,
    maxPrice: props.priceRange?.max,
    onlyDiscounted: false,
  }

  priceSlider.value = [props.priceRange?.min || 0, props.priceRange?.max || 1000]
  navigateTo({ query: { page: page.value } })
  emit('apply', { ...filters.value })
}
</script>

<template>
  <aside class="md:col-span-1">
    <div class="sticky top-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 class="mb-4 text-xl font-medium">Фильтры</h2>
      <!-- Поисковая строка -->
      <u-input
        v-model="filters.search"
        icon="i-lucide-search"
        size="md"
        variant="outline"
        placeholder="Поиск..."
        class="mb-6 w-full"
      ></u-input>

      <!-- Категория -->
      <div class="mb-6">
        <select
          v-model="filters.categoryId"
          class="w-full rounded-md border border-gray-300 p-2 text-gray-700"
        >
          <option :value="undefined">Категория</option>
          <option v-for="category in categoryOptions" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </div>

      <!-- Ценовой диапазон -->
      <div class="mb-6">
        <div class="mb-2 flex items-center text-sm font-medium text-gray-600">
          Цена: $
          <u-input
            v-model="filters.minPrice"
            size="sm"
            variant="outline"
            class="w-20"
            placeholder="Цена от"
          ></u-input>
          –
          <u-input
            v-model="filters.maxPrice"
            size="sm"
            variant="outline"
            class="w-20"
            placeholder="Цена до"
          ></u-input>
        </div>

        <div class="relative h-2 w-full rounded-md bg-gray-200">
          <!-- Реализация слайдера (в реальном проекте можно использовать UI компоненты Nuxt) -->
          <u-slider
            v-model="priceSlider"
            :min="props.priceRange?.min || 0"
            :max="props.priceRange?.max || 1000"
          ></u-slider>
        </div>
      </div>

      <u-switch v-model="filters.onlyDiscounted" label="Со скидкой" class="mb-6"></u-switch>

      <footer class="mt-8 flex justify-between">
        <u-button color="primary" variant="outline" @click="resetFilters">Сбросить</u-button>
        <u-button color="primary" @click="applyFilters">Применить</u-button>
      </footer>
    </div>
  </aside>
</template>
