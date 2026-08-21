import { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fintech-migration',
    title: 'Global Financial Index: Drupal 7 to 10 Enterprise Migration',
    clientType: 'Fortune 500 Fintech',
    industry: 'Financial Services',
    drupalVersion: 'Drupal 10.2 (from D7)',
    summary: 'Migrated 450,000+ complex financial records, high-traffic decoupled React frontends, and custom compliance modules with zero downtime.',
    challenge: 'Legacy custom SQL structures from 2012, stringent SOC2 & SEC compliance requirements, and peak traffic exceeding 85,000 req/min during market open.',
    solution: 'Designed an incremental ETL pipeline with custom Migrate Plus plugins, automated data validation suites, and Redis cluster caching integration.',
    impact: [
      'Zero downtime during cutover weekend',
      '3.4x improvement in page load response time (<180ms TTFB)',
      '100% test coverage on critical regulatory reporting endpoints'
    ]
  },
  {
    id: 'healthcare-sdc',
    title: 'Biomedical Network: Single Directory Component Design System',
    clientType: 'Healthcare Conglomerate',
    industry: 'Life Sciences',
    drupalVersion: 'Drupal 10',
    summary: 'Unified 18 disparate hospital portal themes into a single, accessible, tokenized SDC design system integrated with Drupal Canvas.',
    challenge: 'Fragmented codebase across multiple agencies, WCAG 2.1 AA accessibility non-compliance, and sluggish editorial authoring workflows.',
    solution: 'Implemented modern Single Directory Components (SDC) with Twig, JSON schema validation, Storybook bridge, and Gutenberg/Canvas layout blocks.',
    impact: [
      '68% reduction in CSS payload across multisite network',
      'WCAG 2.1 AA certified with 0 accessibility violations',
      'Content team deployment velocity increased from 4 days to 35 minutes'
    ]
  },
  {
    id: 'media-high-traffic',
    title: 'B2B Publishing Group: High-Concurrency Cloud Architecture',
    clientType: 'Digital Media Network',
    industry: 'Media & Publishing',
    drupalVersion: 'Drupal 11 Ready',
    summary: 'Resolved chronic database lockups and configured edge-caching purging strategies on Acquia Cloud for 12 million monthly readers.',
    challenge: 'Sub-minute cache invalidation delays, editorial preview bottlenecks, and unoptimized MySQL queries stalling during breaking news events.',
    solution: 'Engineered custom Cache Tags headers, Varnish Purge daemon, MySQL slow-query refactoring, and asynchronous queue worker pipelines.',
    impact: [
      '99.995% uptime throughout major industry election cycles',
      '94% edge cache hit ratio sustained at 12M monthly pageviews',
      'Editorial save times cut from 12 seconds to 420 milliseconds'
    ]
  }
];
