export type PageId = 'home' | 'services' | 'about' | 'contact';

export interface AuditRequest {
  fullName: string;
  email: string;
  website: string;
  drupalVersion: 'drupal-7' | 'drupal-8' | 'drupal-9' | 'drupal-10' | 'drupal-11' | 'unknown';
  hostingProvider: string;
  primaryIssue: string;
}

export interface SupportTicket {
  name: string;
  email: string;
  domain: string;
  severity: 'p1' | 'p2' | 'p3';
  description: string;
}

export interface QuoteRequest {
  fullName: string;
  workEmail: string;
  companyWebsite: string;
  serviceNeeded: string;
  projectDetails: string;
  timestamp: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  industry: string;
  drupalVersion: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
}
