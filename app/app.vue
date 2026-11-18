<template>
  <UApp :locale="fr">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { fr } from '@nuxt/ui/locale'

useHead({ titleTemplate: t => (t ? `${t} · ANA` : 'ANA — Association pour une Nouvelle Autonomie') })
</script>
