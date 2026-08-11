import scrapy
from ..adapters.amazon import AmazonAdapter
from ..normalizers.product import StyleVistaNormalizer
from ..storage.catalog import CatalogRepository

class TestAmazonSpider(scrapy.Spider):
    name = "test_amazon"
    allowed_domains = ["amazon.com"]
    start_urls = ["https://www.amazon.com/dp/B08F2VFRKJ"] # Mock starting point

    def __init__(self, *args, **kwargs):
        super(TestAmazonSpider, self).__init__(*args, **kwargs)
        self.adapter = AmazonAdapter()
        self.normalizer = StyleVistaNormalizer()
        self.repository = CatalogRepository()

    def parse(self, response):
        # 1. Adapter extracts raw data
        raw_product = self.adapter.extract_product(response)
        
        # 2. Normalizer cleans and maps to Domain schema
        normalized_product = self.normalizer.normalize(raw_product)
        
        # 3. Pipeline / Repository saves it
        self.repository.upsert_product(normalized_product)
        
        yield normalized_product
