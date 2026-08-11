-- Phase 5 Relational Schema Refactor
-- Extracts Variants and Images from JSONB into properly normalized relational tables for millions of products.

-- 1. Core Products Table
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    source VARCHAR(50) NOT NULL,
    external_id VARCHAR(255) NOT NULL,
    title TEXT NOT NULL,
    brand VARCHAR(255),
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'USD',
    category VARCHAR(255),
    availability BOOLEAN DEFAULT true,
    product_url TEXT,
    affiliate_url TEXT,
    
    -- Keep volatile/experimental tags in JSONB
    attributes JSONB DEFAULT '{}'::jsonb,
    style JSONB DEFAULT '{}'::jsonb,
    raw_data JSONB DEFAULT '{}'::jsonb,
    metadata JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(source, external_id)
);

-- 2. Product Variants Table
CREATE TABLE IF NOT EXISTS product_variants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    external_id VARCHAR(255) NOT NULL,
    color_name VARCHAR(100),
    color_family VARCHAR(100),
    size_label VARCHAR(50),
    size_normalized VARCHAR(50),
    price DECIMAL(10,2),
    availability BOOLEAN DEFAULT true,
    UNIQUE(product_id, external_id)
);

-- 3. Product Images Table
CREATE TABLE IF NOT EXISTS product_images (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES product_variants(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    type VARCHAR(50), -- 'primary', 'front', 'back', 'detail', 'variant'
    display_order INTEGER DEFAULT 0
);

-- GIN Indexes for high-performance JSONB structured filtering
CREATE INDEX IF NOT EXISTS idx_products_attributes ON products USING GIN (attributes);
CREATE INDEX IF NOT EXISTS idx_products_style ON products USING GIN (style);
