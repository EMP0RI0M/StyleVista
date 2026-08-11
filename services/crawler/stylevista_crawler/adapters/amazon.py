from .base import BaseRetailerAdapter
from typing import Dict, Any

class AmazonAdapter(BaseRetailerAdapter):
    def extract_product(self, response) -> Dict[str, Any]:
        """
        Extracts raw Amazon-specific HTML components.
        Does NOT normalize to StyleVista model yet.
        """
        title = response.css('span#productTitle::text').get(default='').strip()
        price = response.css('.a-price .a-offscreen::text').get()
        
        return {
            "source": "amazon",
            "asin": response.url.split('/dp/')[1].split('/')[0] if '/dp/' in response.url else None,
            "raw_title": title,
            "raw_price": price,
            "url": response.url
        }

    def identify_variants(self, response) -> list:
        # Complex logic to parse Amazon twister
        return []
