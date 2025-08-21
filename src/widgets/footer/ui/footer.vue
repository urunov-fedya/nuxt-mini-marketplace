<template>
  <footer class="border-muted container mx-auto border-t py-8">
    <div class="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
      <div class="flex flex-col items-start justify-between gap-8">
        <div>
          <nuxt-link to="#" class="text-sm text-gray-600 hover:text-gray-900"> CONTACT </nuxt-link>
          <nuxt-link to="#" class="text-sm text-gray-600 hover:text-gray-900">
            TERMS OF SERVICES
          </nuxt-link>
          <nuxt-link to="#" class="text-sm text-gray-600 hover:text-gray-900">
            SHIPPING AND RETURNS
          </nuxt-link>
        </div>
        <div
          class="flex w-full flex-col items-start justify-between gap-4 md:w-auto md:flex-row md:items-center"
        >
          <div class="text-sm text-gray-600">
            © {{ currentYear }} Shelly.
            <nuxt-link to="#" class="hover:text-gray-900">Terms of use</nuxt-link> and
            <nuxt-link to="#" class="hover:text-gray-900">privacy policy</nuxt-link>.
          </div>
        </div>
      </div>

      <div class="max-w-md flex-1">
        <div class="relative mb-5 flex items-center">
          <u-input
            v-model="email"
            variant="none"
            type="email"
            placeholder="Give an email, get the newsletter."
            class="w-full border-b border-gray-300 pr-10 pb-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          <u-button
            class="absolute top-0 right-0 p-1"
            @click="subscribeToNewsletter"
            variant="ghost"
            :disabled="isSubscribing"
          >
            <u-icon name="heroicons:arrow-right" class="h-5 w-5" />
          </u-button>
        </div>
        <div class="flex justify-end gap-4">
          <nuxt-link href="#" class="hover:text-gold text-gray-500" aria-label="LinkedIn">
            <u-icon name="uil:linkedin" class="h-5 w-5" />
          </nuxt-link>
          <nuxt-link href="#" class="hover:text-gold text-gray-500" aria-label="Facebook">
            <u-icon name="uil:facebook-f" class="h-5 w-5" />
          </nuxt-link>
          <nuxt-link href="#" class="hover:text-gold text-gray-500" aria-label="Instagram">
            <u-icon name="uil:instagram" class="h-5 w-5" />
          </nuxt-link>
          <nuxt-link href="#" class="hover:text-gold text-gray-500" aria-label="Twitter">
            <u-icon name="uil:twitter" class="h-5 w-5" />
          </nuxt-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const email = ref('')
const isSubscribing = ref(false)
const currentYear = computed(() => new Date().getFullYear())

async function subscribeToNewsletter() {
  if (!email.value || !email.value.includes('@')) {
    return
  }

  try {
    isSubscribing.value = true
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    // Here you would typically make an actual API call to subscribe

    // Reset form and show success
    email.value = ''
    // Show success notification if you have a notification system
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    // Show error notification if you have a notification system
  } finally {
    isSubscribing.value = false
  }
}
</script>
