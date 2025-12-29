export interface ClientInfo {
  companyName: string;
  picName: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  selectedPackage: 'starter' | 'professional' | 'business' | 'custom';
  goals: string[];
  notes: string;
  proposalDate: string;
  customPrice?: string;
}

export interface GeneratedContent {
  executiveSummary: string;
  industryAnalysis: string;
  whyCreativism: string;
  customStrategy: string;
}

export interface ProposalData {
  clientInfo: ClientInfo;
  generatedContent: GeneratedContent;
}

export type PackageType = 'starter' | 'professional' | 'business' | 'custom';

export interface Package {
  name: string;
  price: string;
  priceNumeric: number;
  duration: string;
  minMonths: number;
  features: string[];
  color: string;
}
