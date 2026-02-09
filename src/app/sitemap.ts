import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://pranavzinjad.in',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    }
    // Add more pages here as you build them
  ]
}