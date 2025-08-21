<script setup lang="ts">
import { headerFirstNavigationLinks, headerSecondNavigationLinks } from '../model/constants'
</script>

<template>
  <nav class="flex items-center gap-5 divide-x">
    <ul class="flex items-center gap-10 pr-10">
      <li v-for="link in headerFirstNavigationLinks" :key="link.href" class="flex items-center">
        <nuxt-link :to="link.href" class="">{{ link.label }}</nuxt-link>
      </li>
    </ul>
    <ul class="flex items-center gap-10">
      <li v-for="link in headerSecondNavigationLinks" :key="link.href" class="flex items-center">
        <nuxt-link :to="link.href" class="size-6">
          <icon :name="link.icon" size="24"></icon>
        </nuxt-link>
      </li>
    </ul>
  </nav>
</template>
