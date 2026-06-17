const SHOPIFY_API_VERSION = "2024-10";

function shopifyFetch(path: string, options?: RequestInit) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_ADMIN_API_TOKEN;

  if (!domain || !token) {
    throw new Error("Shopify credentials are not configured.");
  }

  const url = `https://${domain}/admin/api/${SHOPIFY_API_VERSION}${path}`;
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": token,
      ...options?.headers,
    },
  });
}

export function isShopifyConfigured(): boolean {
  return !!(
    process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_ADMIN_API_TOKEN
  );
}

export async function getProduct(productId: string) {
  const res = await shopifyFetch(`/products/${productId}.json`);
  if (!res.ok) throw new Error(`Shopify product fetch failed: ${res.status}`);
  const data = await res.json();
  return data.product as ShopifyProduct;
}

export async function updateProduct(
  productId: string,
  updates: Partial<ShopifyProductUpdate>
) {
  const res = await shopifyFetch(`/products/${productId}.json`, {
    method: "PUT",
    body: JSON.stringify({ product: updates }),
  });
  if (!res.ok) throw new Error(`Shopify product update failed: ${res.status}`);
  const data = await res.json();
  return data.product as ShopifyProduct;
}

export async function getOrder(orderId: string) {
  const res = await shopifyFetch(`/orders/${orderId}.json`);
  if (!res.ok) throw new Error(`Shopify order fetch failed: ${res.status}`);
  const data = await res.json();
  return data.order as ShopifyOrder;
}

export type ShopifyProduct = {
  id: number;
  title: string;
  body_html: string;
  vendor: string;
  product_type: string;
  tags: string;
  variants: Array<{ price: string; sku: string }>;
  images: Array<{ src: string }>;
};

export type ShopifyProductUpdate = {
  title: string;
  body_html: string;
  tags: string;
};

export type ShopifyOrder = {
  id: number;
  name: string;
  email: string;
  financial_status: string;
  fulfillment_status: string | null;
  line_items: Array<{ title: string; quantity: number; price: string }>;
  shipping_address?: { first_name: string; city: string; country: string };
  created_at: string;
  total_price: string;
  currency: string;
};
