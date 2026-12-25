import { notFound } from 'next/navigation';
import { ServiceDetailTemplate } from '@/components/ServiceDetailTemplate';
import { getServiceBySlug } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

const SLUG = 'website-web-application-development';
const service = getServiceBySlug(SLUG)!;

export const metadata = buildMetadata({
  title: service.seoTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function Page() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
