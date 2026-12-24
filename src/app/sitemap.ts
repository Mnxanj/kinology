import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const last = '2026-01-01';
  return [
    { url: BASE_URL, lastModified: last, changeFrequency: 'monthly', priority: 1 },
    { url: BASE_URL + '/programs/kinology', lastModified: last, changeFrequency: 'monthly', priority: 0.9 },
    { url: BASE_URL + '/programs/service-kinology', lastModified: last, changeFrequency: 'monthly', priority: 0.9 },
    { url: BASE_URL + '/about', lastModified: last, changeFrequency: 'monthly', priority: 0.7 },
    { url: BASE_URL + '/contacts', lastModified: last, changeFrequency: 'monthly', priority: 0.7 },
    { url: BASE_URL + '/faq', lastModified: last, changeFrequency: 'monthly', priority: 0.6 },
    { url: BASE_URL + '/privacy', lastModified: last, changeFrequency: 'yearly', priority: 0.3 },
    { url: BASE_URL + '/offer', lastModified: last, changeFrequency: 'yearly', priority: 0.3 },
  ];
}