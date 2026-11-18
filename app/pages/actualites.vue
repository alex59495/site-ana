<script setup lang="ts">
import { site } from '~/site'

useSeoMeta({ title: 'Actualités', description: 'Les dernières publications Instagram d\'ANA.' })

const { lightwidgetId } = useRuntimeConfig().public

// The layout keeps tarteaucitron alive across client-side navigation,
// so ask it to (re)fill the feed placeholder each time this page mounts.
onMounted(() => window.tarteaucitron?.dynamicJobPush?.('lightwidget'))
</script>

<template>
  <UContainer class="py-10 max-w-3xl">
    <h1 class="text-3xl font-bold mb-4">Actualités</h1>
    <p class="mb-4">
      ANA partage ses actions et ses Ateliers sur Instagram.
    </p>
    <p class="mb-8">
      <ULink :to="site.instagram" target="_blank" class="font-semibold underline">
        Voir toutes les publications sur le compte Instagram @asso.ana59 (nouvel onglet)
      </ULink>
    </p>

    <div v-if="lightwidgetId" class="lightwidget_feed" :data-widget-id="lightwidgetId" />
    <p v-else class="text-muted">Le fil d'actualités sera bientôt disponible ici.</p>
  </UContainer>
</template>
