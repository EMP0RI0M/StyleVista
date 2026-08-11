use serde_json::{Value, json};

pub struct ProductNormalizer;

impl ProductNormalizer {
    pub fn normalize(raw: Value) -> Value {
        // Here we extract source data and derive StyleVista schemas
        // separating raw_data from derived attributes
        
        let title = raw["raw_title"].as_str().unwrap_or("");
        
        // Placeholder for AI/Pattern enrichment logic
        // E.g., if title contains "Navy", enrich colorFamily = blue
        let (color_name, color_family) = Self::derive_color(title);
        
        json!({
            "source": raw["source"],
            "externalId": raw["asin"],
            "title": title,
            "price": raw["raw_price"], // Cleansed internally
            "colors": [{
                "name": color_name,
                "normalizedName": color_name.to_lowercase(),
                "colorFamily": color_family,
                "confidence": 0.85
            }],
            "attributes": {
                "category": "Clothing", // Derived
                "fit": if title.to_lowercase().contains("slim") { "Slim" } else { "Regular" }
            },
            "style": {
                "styleTags": ["classic"] // Sample classification
            },
            "isDerived": true,
            "rawData": raw, // Original preserved
            "metadata": {
                "dataCompleteness": 0.85,
                "crawlStatus": "success"
            }
        })
    }

    fn derive_color(text: &str) -> (&'static str, &'static str) {
        let t = text.to_lowercase();
        if t.contains("navy") { return ("Navy", "blue"); }
        if t.contains("black") { return ("Black", "black"); }
        ("Unknown", "unknown")
    }
}
