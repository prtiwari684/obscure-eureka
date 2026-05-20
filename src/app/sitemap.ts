import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/api'
import { SITE_URL } from '@/lib/constants'
export default function sitemap(): MetadataRoute.Sitemap {

  const allPosts = getAllPosts()

  const routes: MetadataRoute.Sitemap = [
    
  ]

  for (const post of allPosts) {
    routes.push({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: new Date(post.date ?? Date.now()),
      changeFrequency: 'weekly',
      priority: 0.7,
    })
  }

  return routes
}