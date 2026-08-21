export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  capabilities: string[];
  deliverables: string[];
  standardTimeline: string;
}

export const DETAILED_SERVICES: ServiceDetail[] = [
  {
    id: 'support-security',
    title: 'Ongoing Support & Security',
    shortDesc: 'Proactive maintenance, critical security patching, and 24/7 incident response. We ensure your Drupal platform remains stable, performant, and secure against evolving threats.',
    fullDesc: 'Enterprise Drupal sites require relentless maintenance and proactive security management. We monitor security advisories 24/7, perform zero-downtime security patch deployments, manage PHP and MySQL upgrades, and provide guaranteed response SLAs for critical incidents.',
    iconName: 'security',
    capabilities: [
      '24/7 Security Advisory (SA) emergency response',
      'Automated nightly vulnerability scanning & static code analysis',
      'Continuous uptime and synthetic transaction monitoring',
      'PHP 8.2 / 8.3 and MySQL compatibility upgrades',
      'Database health indexing and automated backup verification'
    ],
    deliverables: [
      'Monthly Security & Health Executive Reports',
      'Staging environment automated regression test runs',
      'Dedicated Slack/Teams communication channel with Senior Architects',
      'Custom Disaster Recovery Runbook'
    ],
    standardTimeline: 'Ongoing Contract / 15-minute emergency SLA'
  },
  {
    id: 'migrations',
    title: 'Version Migrations (7/8/9 to 10/11)',
    shortDesc: 'Seamless transitions from legacy Drupal versions. Data integrity guaranteed through rigorous ETL processes and automated testing.',
    fullDesc: 'Upgrading from Drupal 7, 8, or 9 to Drupal 10 or 11 is not a simple click of a button—it requires re-architecting deprecated hooks, migrating complex paragraphs and field collections, and ensuring continuous SEO rank preservation.',
    iconName: 'moving',
    capabilities: [
      'Automated ETL pipelines via custom Drupal Migrate API plugins',
      'Taxonomy, entity reference, and media library deduplication',
      'Paragraphs to Block Content / Single Directory Component mapping',
      'Custom module modernization to Symfony 6/7 object-oriented patterns',
      '301 redirect map generation for 100% SEO preservation'
    ],
    deliverables: [
      'Migration Audit & Feasibility Matrix',
      'Source-to-Destination Entity Mapping Document',
      'Automated Data Discrepancy Verification Reports',
      'Production Cutover Runbook with zero-loss rollback strategy'
    ],
    standardTimeline: '4 to 12 weeks depending on database volume'
  },
  {
    id: 'custom-modules',
    title: 'Custom Module Development',
    shortDesc: 'Bespoke backend functionality engineered to your exact business rules. Adherence to strict Drupal coding standards and API integrations.',
    fullDesc: 'When off-the-shelf contributed modules fall short, our architects build robust, decoupled, and maintainable custom modules following modern PHP 8 attributes, PSR-12, and Drupal core architectural principles.',
    iconName: 'code_blocks',
    capabilities: [
      'Enterprise API integrations (Salesforce, HubSpot, SAP, Marketo)',
      'Custom Entity Types, Bundles, and Plugin architectures',
      'Asynchronous queue processing with RabbitMQ / Redis',
      'Custom REST, JSON:API, and GraphQL endpoints',
      'Event subscriber and middleware pattern implementations'
    ],
    deliverables: [
      'Full OpenAPI / Swagger specification documentation',
      '100% PHPUnit and Kernel test coverage',
      'Composer-managed private package repository delivery',
      'Architectural diagrams and hook documentation'
    ],
    standardTimeline: '2 to 6 weeks per module scope'
  },
  {
    id: 'theme-development',
    title: 'Theme Development (Canvas + SDC)',
    shortDesc: 'Modern frontend implementation utilizing Single Directory Components (SDC). We build robust, accessible design systems that integrate perfectly with Drupal\'s rendering engine.',
    fullDesc: 'Drupal\'s frontend has entered a new golden age with Single Directory Components (SDC) and Experience Builder / Canvas. We craft component-driven frontends that bridge Figma design tokens seamlessly into Twig, CSS, and interactive JavaScript without bloated jQuery dependencies.',
    iconName: 'brush',
    capabilities: [
      'Single Directory Component (SDC) architecture with schema.json validation',
      'Drupal Canvas / Gutenberg / Layout Builder integration',
      'WCAG 2.1 Level AA accessibility certification',
      'Tailwind CSS & PostCSS optimized asset compilation pipeline',
      'Storybook design system synchronization'
    ],
    deliverables: [
      'Complete modular SDC component library',
      'Lighthouse 95+ performance baseline guarantee',
      'Cross-browser and assistive tech verification reports',
      'Twig template override hierarchy documentation'
    ],
    standardTimeline: '3 to 8 weeks'
  },
  {
    id: 'content-management',
    title: 'Content Management & Editorial Workflows',
    shortDesc: 'Structured content modeling, workflow configuration, and editorial experience optimization for complex publishing ecosystems.',
    fullDesc: 'A powerful backend is useless if your editorial team struggles to publish. We streamline content authoring, configure multi-state moderation workflows with fine-grained role permissions, and integrate media asset managers.',
    iconName: 'article',
    capabilities: [
      'Workflows & Content Moderation with custom transition rules',
      'Decoupled media library with automated focal point cropping',
      'Multi-language translation pipelines (Lingotek, Smartling API)',
      'Custom WYSIWYG/CKEditor 5 plugin configurations',
      'Editorial role-based access control (RBAC) hardening'
    ],
    deliverables: [
      'Content Model Entity-Relationship Diagram (ERD)',
      'Editorial User Training Manual & Video Guides',
      'Workflow State Transition Matrix',
      'Granular Permission Audit Matrix'
    ],
    standardTimeline: '2 to 4 weeks'
  }
];
