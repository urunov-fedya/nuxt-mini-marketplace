import { SitemapUrlInput } from '@nuxtjs/sitemap'
import { products } from '../db'

defineSitemapEventHandler(() => {
  return products.map(product => ({
    loc: `/products/${product.id}`,
    changefreq: 'daily',
    priority: 0.7,
  })) satisfies SitemapUrlInput[]
})
