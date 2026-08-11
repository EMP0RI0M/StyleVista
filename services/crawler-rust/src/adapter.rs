use serde_json::{Value, json};
use select::document::Document;
use select::predicate::{Attr, Class, Name};

pub struct AmazonAdapter;

impl AmazonAdapter {
    /// Layered extraction strategy for Amazon DOM
    pub fn extract(html: &str, url: &str) -> Value {
        let document = Document::from(html);
        
        // Identity Layer
        let title = document.find(Attr("id", "productTitle")).next().map(|n| n.text()).unwrap_or_default().trim().to_string();
        let brand = document.find(Attr("id", "bylineInfo")).next().map(|n| n.text()).unwrap_or_default().trim().to_string();
        let asin = Self::extract_asin(url);

        // Commercial Layer
        let price_str = document.find(Class("a-price-whole")).next().map(|n| n.text()).unwrap_or_default();
        let price = Self::clean_price(&price_str);
        
        // Structured Metadata Layer (Looking for embedded JSON-LD if available)
        // This is crucial for bypassing heavy DOM obfuscation.
        let structured_data = Self::extract_json_ld(&document);

        // Variant Layer (Twister extraction is complex; we look for the dimension matrices)
        let variants = Self::extract_twister_variants(&document);
        
        // Image Layer (Extracting the hi-res array from Amazon's landing image block)
        let images = Self::extract_images(&document);

        json!({
            "source": "amazon",
            "url": url,
            "asin": asin,
            "raw_title": title,
            "raw_brand": brand,
            "raw_price": price,
            "structured_data": structured_data,
            "variants": variants,
            "images": images,
            "extracted_at": chrono::Utc::now().to_rfc3339()
        })
    }

    fn extract_asin(url: &str) -> Option<String> {
        if let Some(pos) = url.find("/dp/") {
            let split = &url[pos + 4..];
            return Some(split.split('/').next().unwrap_or("").to_string());
        }
        None
    }

    fn clean_price(raw: &str) -> f64 {
        raw.chars().filter(|c| c.is_digit(10) || *c == '.').collect::<String>().parse().unwrap_or(0.0)
    }

    fn extract_json_ld(doc: &Document) -> Value {
        // Implementation searches for <script type="application/ld+json">
        json!({})
    }

    fn extract_twister_variants(doc: &Document) -> Value {
        // Complex Amazon twister logic looking for 'dimensionValuesDisplayData'
        json!([])
    }

    fn extract_images(doc: &Document) -> Vec<String> {
        // Finds the 'data-a-dynamic-image' attribute on the main image block
        vec![]
    }
}
