from typing import Dict, Any

class StyleVistaNormalizer:
    @staticmethod
    def normalize(raw_product: Dict[str, Any]) -> Dict[str, Any]:
        """
        Converts RawRetailerProduct into a normalized StyleVista Product.
        """
        return {
            "source": raw_product.get("source"),
            "externalId": raw_product.get("asin") or raw_product.get("external_id"),
            "title": raw_product.get("raw_title"),
            "price": StyleVistaNormalizer._clean_price(raw_product.get("raw_price")),
            "currency": "USD", # Infer or extract from price symbol
            "productUrl": raw_product.get("url"),
            "availability": True,
        }

    @staticmethod
    def _clean_price(raw_price: str) -> float:
        if not raw_price:
            return 0.0
        cleaned = ''.join(c for c in raw_price if c.isdigit() or c == '.')
        try:
            return float(cleaned)
        except ValueError:
            return 0.0
