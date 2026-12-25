import type { ServiceSlug } from './services';

export type ProjectTypeLabel = 'Client Project' | 'Internal Product' | 'Demonstration Project';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  type: ProjectTypeLabel;
  summary: string;
  services: ServiceSlug[];
  technologies: string[];
  overview: string;
  challenge: string;
  solution: string;
  outcomes?: string[];
  imageSrc?: string;
  imageAlt?: string;
  published: boolean;
}

/**
 * Intentionally empty until BloomStack supplies genuine, authorized projects.
 * Never add placeholder, fictional, or invented case studies here.
 */
export const PROJECTS: ProjectCaseStudy[] = [];

export function getPublishedProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.published);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}
