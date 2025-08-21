<script lang="ts" setup>
import type { TPagination } from '@types'

const route = useRoute()
const props = defineProps<Partial<TPagination>>()

const pagination = reactive<TPagination>({
  page: props.page || 1,
  limit: props.limit || 10,
  total: props.total || 0,
  totalPages: props.totalPages || 1,
})

const goToPage = (newPage: number) => {
  navigateTo({ query: { ...route.query, page: newPage } })
}
</script>

<template>
  <u-pagination
    v-if="(props?.totalPages ?? 0) > 1"
    v-model:page="pagination.page"
    :total="pagination.total"
    :per-page="pagination.limit"
    @update:page="goToPage"
  ></u-pagination>
</template>
