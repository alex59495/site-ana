// Fetches ANA's latest Instagram posts at build time from a Behold JSON feed
// (https://behold.so/docs/json-feeds) and copies their images into the site,
// so visitors never contact a third party (ADR 0003).
// INSTAGRAM_FEED_URL unset → no posts; the Actualités page then shows only the profile link.
// Set but unreachable → the build fails, so a scheduled deploy keeps the last good site.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { addTemplate, addTypeTemplate, defineNuxtModule } from 'nuxt/kit'

export interface InstagramPost {
  id: string
  permalink: string
  timestamp: string
  caption: string
  /** Instagram alt text; empty when the post has none. */
  alt: string
  /** Path under the site's base URL, e.g. "instagram/123.webp". */
  src: string
  width: number
  height: number
}

interface BeholdSize { mediaUrl: string, width: number, height: number }
interface BeholdPost {
  id: string
  permalink: string
  timestamp: string
  prunedCaption?: string
  altText?: string
  sizes?: { medium?: BeholdSize }
}

// file: URLs let the tests use a local fixture instead of the network.
async function load(url: URL): Promise<Buffer> {
  if (url.protocol === 'file:') return readFile(fileURLToPath(url))
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url.origin}${url.pathname} answered ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

export default defineNuxtModule({
  meta: { name: 'instagram' },
  async setup(_, nuxt) {
    const feedUrl = process.env.INSTAGRAM_FEED_URL
    const dir = join(nuxt.options.rootDir, '.data/instagram')
    await rm(dir, { recursive: true, force: true })
    await mkdir(dir, { recursive: true })

    const posts: InstagramPost[] = []
    if (feedUrl) {
      const feed = JSON.parse((await load(new URL(feedUrl))).toString()) as { posts: BeholdPost[] }
      for (const post of feed.posts) {
        const image = post.sizes?.medium
        if (!image) continue
        const imageUrl = new URL(image.mediaUrl, feedUrl)
        const file = `${post.id}${extname(imageUrl.pathname) || '.webp'}`
        await writeFile(join(dir, file), await load(imageUrl))
        posts.push({
          id: post.id,
          permalink: post.permalink,
          // Behold sends "+0000" offsets, which not every browser parses: normalise to ISO.
          timestamp: new Date(post.timestamp).toISOString(),
          caption: post.prunedCaption?.trim() ?? '',
          alt: post.altText?.trim() ?? '',
          src: `instagram/${file}`,
          width: image.width,
          height: image.height,
        })
      }
    }

    nuxt.options.nitro.publicAssets ||= []
    nuxt.options.nitro.publicAssets.push({ dir, baseURL: '/instagram', maxAge: 0 })

    addTemplate({
      filename: 'instagram-feed.mjs',
      getContents: () => `export default ${JSON.stringify(posts)}`,
    })
    addTypeTemplate({
      filename: 'types/instagram-feed.d.ts',
      getContents: () => `declare module '#build/instagram-feed.mjs' {
  const posts: import('${join(nuxt.options.rootDir, 'modules/instagram')}').InstagramPost[]
  export default posts
}`,
    })
  },
})
