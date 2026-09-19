import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['ai-ml-automation'];

export const metadata = {
  title: 'AI & ML Development Company India | Intelligent Automation | WebDigiGrow',
  description:
    'WebDigiGrow builds AI-powered automation, machine learning models, intelligent workflows, AI chatbots and data-driven systems for Indian businesses. Practical AI that delivers measurable results.',
  keywords: [
    'AI development company India',
    'machine learning development India',
    'AI automation agency India',
    'AI chatbot development',
    'intelligent automation India',
    'ML model development',
    'OpenAI integration India',
    'business automation India',
    'AI ML company Delhi'
  ],
  alternates: {
    canonical: 'https://webdigigrow.com/ai-ml-automation'
  },
  openGraph: {
    title: 'AI & ML Development Company India | Intelligent Automation | WebDigiGrow',
    description:
      'Practical AI and intelligent automation for Indian businesses — chatbots, ML models, workflow automation and BI dashboards from WebDigiGrow.',
    url: 'https://webdigigrow.com/ai-ml-automation'
  }
};

export default function AiMlAutomationPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}

