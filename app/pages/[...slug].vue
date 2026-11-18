<script setup lang="ts">
const route = useRoute()
const { data: page } = await useAsyncData(`page-${route.path}`, () =>
  queryCollection('pages').path(route.path).first(),
)
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
}

useSeoMeta({
  title: route.path === '/' ? undefined : page.value.title,
  description: page.value.description,
})
</script>

<template>
  <UContainer v-if="page" class="py-10 prose-container">
    <ContentRenderer :value="page" class="max-w-3xl" />
  </UContainer>
</template>
