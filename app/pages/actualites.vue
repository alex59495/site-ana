<script setup lang="ts">
import posts from '#build/instagram-feed.mjs'
import { site } from '~/site'

useSeoMeta({ title: 'Actualités', description: 'Les dernières publications Instagram d\'ANA.' })

const base = useRuntimeConfig().app.baseURL
const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' })
</script>

<template>
  <UContainer class="py-10">
    <h1 class="text-3xl font-bold mb-4">Actualités</h1>
    <p class="mb-4">
      ANA partage ses actions et ses Ateliers sur Instagram.
    </p>
    <p class="mb-8">
      <ULink :to="site.instagram" target="_blank" class="font-semibold underline">
        Voir toutes les publications sur le compte Instagram @asso.ana59
      </ULink>
    </p>

    <ul v-if="posts.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="post in posts" :key="post.id" class="flex flex-col rounded-lg bg-elevated overflow-hidden">
        <img
          :src="base + post.src"
          :alt="post.alt"
          :width="post.width"
          :height="post.height"
          loading="lazy"
          class="aspect-square w-full object-cover"
        >
        <div class="flex flex-1 flex-col gap-3 p-4">
          <p v-if="post.caption" class="line-clamp-4 whitespace-pre-line">{{ post.caption }}</p>
          <ULink :to="post.permalink" target="_blank" class="mt-auto font-semibold underline">
            Voir la publication du <time :datetime="post.timestamp">{{ dateFormat.format(new Date(post.timestamp)) }}</time> sur Instagram
          </ULink>
        </div>
      </li>
    </ul>
    <p v-else class="text-muted">Les dernières publications seront bientôt affichées ici.</p>
  </UContainer>
</template>
