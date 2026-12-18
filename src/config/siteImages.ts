import siteImages from '../content/site-images.json';

export const SITE_IMAGES = {
  logo: siteImages.logo || '/images/logo.svg',
  homeHero: siteImages.homeHero || '/images/hero-saint-louis.jpg',
  homeContext: siteImages.homeContext || '/images/education-community.jpg',
  aboutStory: siteImages.aboutStory || '/images/health-care.jpg',
  staysBanner: siteImages.staysBanner || '/images/stays-culture.jpg',
} as const;
