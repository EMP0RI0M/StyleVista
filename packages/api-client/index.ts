import { Product, Outfit, StyleProfile } from "@stylevista/types";

const API_URL = process.env.NEXT_PUBLIC_STYLEVISTA_API_URL || "http://localhost:3001/v1";

export const apiClient = {
  products: {
    search: async (query: string): Promise<Product[]> => {
      const res = await fetch(`${API_URL}/products/search?q=${encodeURIComponent(query)}`);
      return res.json();
    },
    get: async (id: string): Promise<Product> => {
      const res = await fetch(`${API_URL}/products/${id}`);
      return res.json();
    }
  },
  stylist: {
    generate: async (request: any): Promise<Outfit[]> => {
      const res = await fetch(`${API_URL}/stylist`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request)
      });
      return res.json();
    }
  },
  profile: {
    get: async (): Promise<StyleProfile> => {
      const res = await fetch(`${API_URL}/profile`);
      return res.json();
    },
    update: async (updates: Partial<StyleProfile>): Promise<StyleProfile> => {
      const res = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates)
      });
      return res.json();
    }
  },
  outfits: {
    list: async (): Promise<Outfit[]> => {
      const res = await fetch(`${API_URL}/outfits`);
      return res.json();
    },
    get: async (id: string): Promise<Outfit> => {
      const res = await fetch(`${API_URL}/outfits/${id}`);
      return res.json();
    },
    save: async (id: string): Promise<{ success: boolean }> => {
      const res = await fetch(`${API_URL}/outfits/${id}/save`, { method: "POST" });
      return res.json();
    },
    unsave: async (id: string): Promise<{ success: boolean }> => {
      const res = await fetch(`${API_URL}/outfits/${id}/unsave`, { method: "POST" });
      return res.json();
    }
  },
  saved: {
    products: async (): Promise<Product[]> => {
      const res = await fetch(`${API_URL}/saved/products`);
      return res.json();
    },
    outfits: async (): Promise<Outfit[]> => {
      const res = await fetch(`${API_URL}/saved/outfits`);
      return res.json();
    }
  },
  affiliate: {
    click: async (productId: string): Promise<{ redirectUrl: string }> => {
      const res = await fetch(`${API_URL}/affiliate/click`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId })
      });
      return res.json();
    }
  }
};
