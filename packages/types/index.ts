export interface ColorData {
  name: string;
  normalizedName: string;
  colorFamily: string;
  hex?: string;
  confidence?: number;
}

export interface SizeData {
  label: string;
  normalizedSize: string;
  availability: boolean;
}

export interface ProductVariant {
  id: string;
  externalId: string;
  color?: ColorData;
  sizes: SizeData[];
  price: number;
  availability: boolean;
  images: string[];
}

export interface FashionAttributes {
  category?: string;
  subcategory?: string;
  garmentType?: string;
  gender?: string;
  fit?: string;
  silhouette?: string;
  material?: string[];
  pattern?: string;
  texture?: string;
  length?: string;
  sleeveType?: string;
  neckline?: string;
  rise?: string;
  closure?: string;
  waistStyle?: string;
}

export interface StyleAttributes {
  styleTags: string[];
  aestheticTags: string[];
  occasions: string[];
  seasons: string[];
  weatherCompatibility: string[];
  formalityLevel?: string;
  ageGroup?: string;
}

export interface ProductMetadata {
  dataCompleteness: number;
  extractionConfidence: number;
  fashionEnrichmentConfidence: number;
  firstSeenAt: string;
  lastSeenAt: string;
  lastCrawledAt: string;
  crawlStatus: string;
}

export interface Product {
  id: string;
  source: string;
  externalId: string;
  title: string;
  brand?: string;
  description?: string;
  price: number;
  currency: string;
  availability: boolean;
  seller?: string;
  rating?: number;
  reviewCount?: number;
  images: string[];
  primaryImage?: string;
  productUrl: string;
  affiliateUrl?: string;
  colors: ColorData[];
  sizes: SizeData[];
  variants: ProductVariant[];
  attributes: FashionAttributes;
  style: StyleAttributes;
  isDerived: boolean;
  rawData?: Record<string, any>;
  metadata: ProductMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface Outfit {
  id: string;
  title: string;
  description?: string;
  products: Product[];
  createdAt: string;
}

export interface StyleProfile {
  id: string;
  userId: string;
  preferences: StylePreferences;
}

export interface StylePreferences {
  height?: number;
  weight?: number;
  fit?: string;
}
