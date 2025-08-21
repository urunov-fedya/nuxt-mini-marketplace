<script lang="ts" setup>
import HeaderNavigation from './header-navigation.vue'
</script>

<template>
  <header class="border-muted container mx-auto flex items-center justify-between border-b py-5">
    <nuxt-link to="/">
      <img src="/logo.svg" alt="Logo" />
    </nuxt-link>
    <header-navigation />
  </header>
</template>
