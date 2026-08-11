from abc import ABC, abstractmethod
from typing import Dict, Any

class BaseRetailerAdapter(ABC):
    @abstractmethod
    def extract_product(self, response) -> Dict[str, Any]:
        """Extracts raw retailer data from the HTTP response."""
        pass

    @abstractmethod
    def identify_variants(self, response) -> list:
        """Identifies child variant URLs or structures."""
        pass
