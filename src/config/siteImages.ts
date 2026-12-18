import organizationData from '../content/organization.json';
import pageHome from '../content/page-home.json';
import pageAbout from '../content/page-about.json';
import pageStays from '../content/page-stays.json';

export const SITE_IMAGES = {
  logo: organizationData.logo || '/images/logo.svg',
  homeHero: pageHome.heroImage || '/images/hero-saint-louis.jpg',
  homeContext: pageHome.contextImage || '/images/education-community.jpg',
  aboutStory: pageAbout.storyImage || '/images/health-care.jpg',
  staysBanner: pageStays.bannerImage || '/images/stays-culture.jpg',
} as const;
