import organizationData from '../content/organization.json';
import pageHome from '../content/page-home.json';
import pageAbout from '../content/page-about.json';
import pageStays from '../content/page-stays.json';

export const SITE_IMAGES = {
  logo: organizationData.logo || '/images/logo.svg',
  homeHero: pageHome.heroImage || '/images/hero-home.jpg',
  homeContext: pageHome.contextImage || '/images/home-context.jpg',
  aboutStory: pageAbout.storyImage || '/images/about-team.jpg',
  staysBanner: pageStays.bannerImage || '/images/stays-banner.jpg',
} as const;
