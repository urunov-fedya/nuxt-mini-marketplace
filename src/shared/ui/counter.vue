<script lang="ts" setup>
export type CounterProps = {
  modelValue?: number
  min?: number
  max?: number
  className?: string
  disabled?: boolean
  label?: string
}

const props = withDefaults(defineProps<CounterProps>(), {
  modelValue: 1,
  min: 1,
  max: 99,
  disabled: false,
  className: '',
  label: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
}>()

const count = computed({
  get: () => props.modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

function increment() {
  if (props.disabled) return
  if (count.value < props.max) {
    count.value++
  }
}

function decrement() {
  if (props.disabled) return
  if (count.value > props.min) {
    count.value--
  }
}
</script>

<template>
  <div :class="['flex items-center rounded-lg bg-gray-100', className]">
    <u-button
      class="size-14 justify-center hover:bg-transparent"
      color="neutral"
      variant="ghost"
      :disabled="count <= min || disabled"
      @click.stop.prevent="decrement"
    >
      <span class="text-2xl font-medium">-</span>
    </u-button>

    <div class="flex-1 text-center text-2xl font-medium text-gray-700">
      {{ count }}
    </div>

    <u-button
      class="size-14 justify-center hover:bg-transparent"
      color="neutral"
      variant="ghost"
      :disabled="count >= max || disabled"
      @click.stop.prevent="increment"
    >
      <span class="text-2xl font-medium">+</span>
    </u-button>
  </div>
</template>
