import organizationData from '../content/organization.json';
import pageHome from '../content/page-home.json';
import pageAbout from '../content/page-about.json';
import pageStays from '../content/page-stays.json';

const org = organizationData as { logo?: string };
const home = pageHome as { heroImage?: string; contextImage?: string };
const about = pageAbout as { storyImage?: string };
const stays = pageStays as { bannerImage?: string };

export const SITE_IMAGES = {
  logo: org.logo || '/images/logo.svg',
  homeHero: home.heroImage || '/images/hero-home.jpg',
  homeContext: home.contextImage || '/images/home-context.jpg',
  aboutStory: about.storyImage || '/images/about-team.jpg',
  staysBanner: stays.bannerImage || '/images/stays-banner.jpg',
} as const;
