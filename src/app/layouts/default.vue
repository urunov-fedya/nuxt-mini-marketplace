<script setup>
import { Header, Footer } from '@widgets'
</script>

<template>
  <Header />
  <main class="py-10">
    <slot />
  </main>
  <Footer />
</template>
