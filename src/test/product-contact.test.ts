import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { productWhatsappUrl, legal } from "@/lib/salon";
import { looks, barbershop } from "@/lib/gallery";

describe("Product enquiries and supplied business data", () => {
  it.each(products)("asks about $name without an order or quantities", product => {
    const url = new URL(productWhatsappUrl(product.name));
    expect(url.pathname).toBe("/393296356935");
    expect(url.searchParams.get("text")).toBe(`Ciao Hairshow! Vorrei informazioni su ${product.name}.`);
  });
  it("keeps the supplied business VAT", () => {
    expect(legal.vat).toBe("06037490726");
    expect(legal.name).toBe("Hair Show di Marco Campanela");
  });
  it("does not repeat the same photo across work and barber selections", () => {
    const urls = [...looks, ...barbershop].map(work => work.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
