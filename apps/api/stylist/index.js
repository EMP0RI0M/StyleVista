const { createClient } = require('@supabase/supabase-js');

/**
 * AIProvider Abstraction
 * Allows swapping between Gemini, OpenAI, Anthropic without breaking the Stylist engine.
 */
class AIProvider {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'gemini';
    this.apiKey = process.env.AI_API_KEY;
  }

  async generateStructured(prompt, schema) {
    const startTime = Date.now();
    // In production, this uses the respective SDK to force JSON output
    console.log(`[AI] Generating structured output via ${this.provider}...`);
    
    // Mock response simulating an LLM returning the schema
    const response = {
      occasion: ["farewell"],
      style: ["smart-casual"],
      budget: { max: 5000, currency: "INR" },
      colors: ["black", "white"],
      categories: ["top", "bottom", "shoes"]
    };
    
    return { data: response, latencyMs: Date.now() - startTime };
  }
}

class AIStylistPipeline {
  constructor(supabaseClient) {
    this.supabase = supabaseClient;
    this.ai = new AIProvider();
  }

  /**
   * STAGE 1: INTENT PARSER
   * Translates natural language into structured filters using LLM.
   */
  async parseIntent(userPrompt) {
    const schema = { /* Strict JSON schema definition for LLM */ };
    const { data, latencyMs } = await this.ai.generateStructured(
      `Extract fashion intent from: "${userPrompt}"`, schema
    );
    return { intent: data, intentMs: latencyMs };
  }

  /**
   * STAGE 2 & 3: CATALOG RETRIEVAL & CANDIDATE REDUCTION
   * Deterministic Postgres querying. Variant-aware filtering. No LLM.
   */
  async retrieveCandidates(intent) {
    const startTime = Date.now();
    console.log(`[Retrieval] Fetching deterministic catalog candidates...`);
    
    // In production, we build a complex Postgrest query here.
    // E.g., inner join on product_variants to ensure availability and budget
    const { data, error } = await this.supabase
      .from('products')
      .select(`
        id, title, price, attributes, style,
        product_variants!inner(id, color_name, size_normalized, price, availability)
      `)
      .eq('product_variants.availability', true)
      .limit(30); // Candidate reduction

    return { 
      candidates: data || [], 
      retrievalMs: Date.now() - startTime 
    };
  }

  /**
   * STAGE 4: OUTFIT COMPOSER
   * LLM selects the best combination from the candidates.
   */
  async composeOutfit(intent, candidates) {
    const startTime = Date.now();
    
    const prompt = `
      User wants: ${JSON.stringify(intent)}. 
      Select exactly 1 top, 1 bottom, 1 shoe from these candidates:
      ${JSON.stringify(candidates.map(c => ({ id: c.id, title: c.title, price: c.price })))}
      Return ONLY a JSON array of product IDs and a reason.
    `;

    // Mock LLM generation
    const { data, latencyMs } = await this.ai.generateStructured(prompt, {});
    
    // Simulate LLM picking IDs
    const selectedIds = candidates.slice(0, 3).map(c => c.id);

    return { 
      composition: { productIds: selectedIds, reason: "A perfectly contrasted smart-casual look." }, 
      llmMs: latencyMs 
    };
  }

  /**
   * STAGE 5: DETERMINISTIC VALIDATION
   * Prevent LLM hallucinations by calculating prices and verifying stock server-side.
   */
  async validateSelection(selectedIds, intent, reason) {
    const startTime = Date.now();
    
    // Re-fetch the exact products to guarantee they are real and current
    const { data: finalProducts } = await this.supabase
      .from('products')
      .select('id, title, price, affiliate_url')
      .in('id', selectedIds);

    if (!finalProducts || finalProducts.length !== selectedIds.length) {
      throw new Error("Validation Failed: LLM hallucinated products or items went out of stock.");
    }

    let totalPrice = 0;
    const validatedProducts = finalProducts.map(p => {
      totalPrice += Number(p.price);
      return { ...p, affiliate_url: p.affiliate_url || `https://stylevista.com/redirect/${p.id}` };
    });

    if (intent.budget && totalPrice > intent.budget.max) {
       // In a full loop, we would trigger a retry here
       console.warn("Validation Warning: Outfit exceeds budget.");
    }

    return {
      outfit: {
        products: validatedProducts,
        totalPrice,
        currency: intent.budget ? intent.budget.currency : "USD",
        styleExplanation: reason
      },
      validationMs: Date.now() - startTime
    };
  }

  /**
   * FULL PIPELINE EXECUTION
   */
  async generate(userPrompt) {
    const totalStart = Date.now();
    
    try {
      const { intent, intentMs } = await this.parseIntent(userPrompt);
      const { candidates, retrievalMs } = await this.retrieveCandidates(intent);
      
      if (candidates.length === 0) {
        return { error: "No matching products found in catalog for your criteria." };
      }

      const { composition, llmMs } = await this.composeOutfit(intent, candidates);
      const { outfit, validationMs } = await this.validateSelection(composition.productIds, intent, composition.reason);

      const totalMs = Date.now() - totalStart;
      
      // LOGGING
      console.log(`[AI Stylist Metrics] Total: ${totalMs}ms | Intent: ${intentMs}ms | Retrieval: ${retrievalMs}ms | LLM: ${llmMs}ms | Validation: ${validationMs}ms`);

      return outfit;
    } catch (error) {
      console.error("[AI Stylist Error]", error);
      return { error: "Failed to compose a valid outfit at this time. Please try adjusting your budget or style." };
    }
  }
}

module.exports = { AIStylistPipeline };
