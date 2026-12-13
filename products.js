import { CONFIG } from "./config.js";

// =====================================================
// SHOPZONE - DAY 13
// PRODUCT DATA GENERATOR
// 5,000 PRODUCTS
// =====================================================

const productData = [

    {
        name: "Smart Watch",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Wireless Headphones",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Bluetooth Speaker",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Laptop Backpack",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Running Shoes",
        category: "Sports",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Cotton T-Shirt",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Coffee Maker",
        category: "Home",
        image: "https://images.unsplash.com/photo-1517668808823-f9e8e8c0f1c5?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Desk Lamp",
        category: "Home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Programming Book",
        category: "Books",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Yoga Mat",
        category: "Sports",
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Gaming Mouse",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Mechanical Keyboard",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Phone Stand",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Water Bottle",
        category: "Sports",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Smartphone Case",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "LED Monitor",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Travel Bag",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Fitness Tracker",
        category: "Sports",
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Digital Camera",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Wireless Charger",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1591290619762-c588f8e3e9e5?auto=format&fit=crop&w=600&q=80"
    }

];


// =====================================================
// CREATE ONE PRODUCT
// =====================================================

function createProduct(id) {

    const item = productData[(id - 1) % productData.length];

    const price =
        299 + ((id * 137) % 4700);

    const rating =
        Number((3.5 + ((id * 7) % 15) / 10).toFixed(1));

    return {

        id: id,

        name: `${item.name} ${id}`,

        category: item.category,

        price: price,

        rating: rating,

        image: item.image

    };
}


// =====================================================
// GENERATE EXACTLY 5,000 PRODUCTS
// =====================================================

export const products = Array.from(
    { length: CONFIG.TOTAL_PRODUCTS },
    (_, index) => createProduct(index + 1)
);