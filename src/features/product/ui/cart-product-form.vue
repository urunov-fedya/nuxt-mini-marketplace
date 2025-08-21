<script setup lang="ts">
import { useProductStore } from '@entities'

const emit = defineEmits(['order-submitted'])
const productStore = useProductStore()

const props = defineProps({
  totalAmount: {
    type: Number,
    default: 0,
  },
})

const formData = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  comment: '',
})

const toast = useToast()

const isSubmitting = ref(false)

async function submitOrder() {
  if (productStore.state.basketProducts.length === 0) {
    return
  }

  isSubmitting.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const order = {
      customer: { ...formData },
      products: productStore.state.basketProducts,
      total: props.totalAmount,
      date: new Date().toISOString(),
    }

    // Clear basket after successful order
    productStore.state.basketProducts = []

    // Emit event with order data
    emit('order-submitted', order)

    // Show success message
    toast.add({
      title: 'Заказ оформлен',
      description: 'Спасибо за покупку! Мы свяжемся с вами в ближайшее время.',
      color: 'success',
    })

    // Navigate to home
    navigateTo('/')
  } catch (error) {
    toast.add({
      title: 'Ошибка',
      description: 'Не удалось оформить заказ. Пожалуйста, попробуйте позже.',
      color: 'error',
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="container mx-auto my-20">
    <h2 class="mb-6 text-2xl font-bold">Оформление заказа</h2>

    <form @submit.prevent="submitOrder">
      <div class="mb-4">
        <label for="name" class="mb-1 block text-sm font-medium">Имя</label>
        <UInput
          id="name"
          v-model="formData.name"
          placeholder="Введите ваше имя"
          class="w-full"
          required
        />
      </div>

      <div class="mb-4">
        <label for="email" class="mb-1 block text-sm font-medium">Email</label>
        <UInput
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="example@mail.com"
          class="w-full"
          required
        />
      </div>

      <div class="mb-4">
        <label for="phone" class="mb-1 block text-sm font-medium">Телефон</label>
        <UInput
          id="phone"
          type="tel"
          v-model="formData.phone"
          placeholder="+7 (999) 123-45-67"
          class="w-full"
          required
        />
      </div>

      <div class="mb-4">
        <label for="address" class="mb-1 block text-sm font-medium">Адрес доставки</label>
        <UTextarea
          id="address"
          v-model="formData.address"
          placeholder="Укажите полный адрес доставки"
          class="w-full"
          required
        />
      </div>

      <div class="mb-6">
        <label for="comment" class="mb-1 block text-sm font-medium">Комментарий к заказу</label>
        <UTextarea
          id="comment"
          v-model="formData.comment"
          placeholder="Дополнительная информация к заказу (необязательно)"
          class="w-full"
        />
      </div>

      <u-button
        type="submit"
        color="primary"
        class="w-full"
        size="xl"
        :loading="isSubmitting"
        :disabled="isSubmitting || totalAmount <= 0"
      >
        Оплатить {{ formatCurrency(totalAmount) }}
      </u-button>
    </form>
  </section>
</template>
