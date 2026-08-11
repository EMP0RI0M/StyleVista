const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const { AIStylistPipeline } = require('./stylist/index.js');
require('dotenv').config({ path: '../../.env.local' });

const app = express();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.use(cors());
app.use(express.json());

const richMockProduct = {
  id: "uuid-1234",
  source: "amazon",
  externalId: "B08F2VFRKJ",
  title: "Levi's Men's Classic Slim Fit Cotton Shirt",
  brand: "Levi's",
  description: "A comfortable, everyday slim fit cotton shirt perfect for casual outings or semi-formal office wear.",
  price: 35.99,
  currency: "USD",
  availability: true,
  seller: "Amazon.com Services LLC",
  rating: 4.4,
  reviewCount: 1250,
  images: [
    "https://via.placeholder.com/500x700?text=Front",
    "https://via.placeholder.com/500x700?text=Back",
    "https://via.placeholder.com/500x700?text=Detail"
  ],
  primaryImage: "https://via.placeholder.com/500x700?text=Front",
  productUrl: "https://amazon.com/dp/B08F2VFRKJ",
  colors: [
    {
      name: "Navy",
      normalizedName: "navy",
      colorFamily: "blue",
      confidence: 0.98
    }
  ],
  sizes: [
    { label: "Medium", normalizedSize: "M", availability: true },
    { label: "Large", normalizedSize: "L", availability: false }
  ],
  variants: [
    {
      id: "var-1",
      externalId: "B08F2VFRK_M",
      color: { name: "Navy", normalizedName: "navy", colorFamily: "blue" },
      sizes: [{ label: "Medium", normalizedSize: "M", availability: true }],
      price: 35.99,
      availability: true,
      images: ["https://via.placeholder.com/500x700?text=Front_Navy"]
    }
  ],
  attributes: {
    category: "Clothing",
    subcategory: "Shirts",
    garmentType: "Button-Down",
    gender: "Men",
    fit: "Slim",
    material: ["cotton"],
    pattern: "Solid",
    sleeveType: "Long Sleeve",
    neckline: "Collared",
    closure: "Button"
  },
  style: {
    styleTags: ["classic", "smart-casual", "minimal"],
    aestheticTags: ["timeless"],
    occasions: ["office", "casual", "date"],
    seasons: ["spring", "autumn", "winter"],
    weatherCompatibility: ["mild", "cool"]
  },
  isDerived: true,
  rawData: {
    "amazon_breadcrumbs": ["Clothing", "Men", "Shirts"],
    "raw_material_string": "100% Cotton"
  },
  metadata: {
    dataCompleteness: 0.92,
    extractionConfidence: 0.99,
    fashionEnrichmentConfidence: 0.85,
    firstSeenAt: new Date().toISOString(),
    lastSeenAt: new Date().toISOString(),
    lastCrawledAt: new Date().toISOString(),
    crawlStatus: "success"
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

app.get('/health', (req, res) => res.json({ status: "ok" }));
app.get('/v1/products/search', (req, res) => res.json([richMockProduct]));
const stylist = new AIStylistPipeline(supabase);

app.post('/v1/stylist', async (req, res) => {
  try {
    const userPrompt = req.body.prompt || "Build me a casual outfit";
    const outfit = await stylist.generate(userPrompt);
    res.json([outfit]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate outfit" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`StyleVista API listening on port ${PORT}`));
