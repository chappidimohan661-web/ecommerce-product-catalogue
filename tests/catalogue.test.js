import { describe, test, expect } from "vitest";

describe("ShopZone Product Catalogue", () => {

    test("should contain exactly 5,000 products", async () => {
        const module = await import("../products.js");

        expect(module.products).toHaveLength(5000);
    });

    test("every product should have required fields", async () => {
        const module = await import("../products.js");

        module.products.forEach(product => {
            expect(product).toHaveProperty("id");
            expect(product).toHaveProperty("name");
            expect(product).toHaveProperty("category");
            expect(product).toHaveProperty("price");
            expect(product).toHaveProperty("rating");
            expect(product).toHaveProperty("image");
        });
    });

    test("product price should be positive", async () => {
        const module = await import("../products.js");

        module.products.forEach(product => {
            expect(product.price).toBeGreaterThan(0);
        });
    });

    test("product rating should be valid", async () => {
        const module = await import("../products.js");

        module.products.forEach(product => {
            expect(product.rating).toBeGreaterThanOrEqual(3.5);
            expect(product.rating).toBeLessThanOrEqual(5);
        });
    });

    test("product images should have valid URLs", async () => {
        const module = await import("../products.js");

        module.products.forEach(product => {
            expect(product.image).toMatch(/^https:\/\//);
        });
    });

});