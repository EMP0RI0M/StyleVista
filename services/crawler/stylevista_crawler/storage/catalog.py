from typing import Dict, Any

class CatalogRepository:
    """
    Abstracts the Supabase storage mechanism from the Crawler.
    """
    def upsert_product(self, product: Dict[str, Any]):
        # Mock implementation for Phase 3 scaffolding
        print(f"DEBUG: Upserting product into Catalog Storage: {product['title']}")
        # In the future, this makes a Supabase Python Client call to 'products'
        pass
    
    def mark_product_seen(self, external_id: str):
        pass
