<script setup lang="ts">
import logoEmblem from '~/assets/images/logo-emblem.png'
import { navigation, site } from '~/site'
</script>

<template>
  <a
    href="#contenu"
    class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-default focus:p-3 focus:ring-2 focus:ring-primary"
  >Aller au contenu</a>

  <UHeader to="/">
    <template #title>
      <img :src="logoEmblem" alt="" width="48" height="48" class="size-12 rounded-full bg-cream-50 p-0.5">
      <span class="text-lg font-bold">{{ site.name }}</span>
      <span class="sr-only"> — {{ site.fullName }}, accueil</span>
    </template>

    <UNavigationMenu :items="navigation" aria-label="Menu principal" />

    <template #body>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Menu principal" class="-mx-2.5" />
    </template>
  </UHeader>

  <UMain id="contenu" tabindex="-1">
    <slot />
  </UMain>

  <UFooter>
    <template #left>
      <p class="text-sm text-muted">
        © {{ new Date().getFullYear() }} {{ site.fullName }}
      </p>
    </template>

    <nav aria-label="Liens de pied de page" class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      <ULink to="/mentions-legales">Mentions légales</ULink>
      <ULink to="/accessibilite">Accessibilité : partiellement conforme</ULink>
    </nav>

    <template #right>
      <UButton :to="site.instagram" target="_blank" icon="i-simple-icons-instagram" color="neutral" variant="ghost" aria-label="Instagram d'ANA (nouvel onglet)" />
      <UButton :to="site.facebook" target="_blank" icon="i-simple-icons-facebook" color="neutral" variant="ghost" aria-label="Facebook d'ANA (nouvel onglet)" />
    </template>
  </UFooter>
</template>
