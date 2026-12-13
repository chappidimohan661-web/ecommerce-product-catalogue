import { CONFIG } from "./config.js";
import { products } from "./products.js";

// =====================================================
// SHOPZONE - DAY 13 TASK 2
// DYNAMIC E-COMMERCE PRODUCT CATALOGUE
// =====================================================

"use strict";


// =====================================================
// APPLICATION STATE
// =====================================================

let currentPage = 1;
let filteredProducts = [...products];
let cartCount = 0;


// =====================================================
// DOM ELEMENTS
// =====================================================

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const loadTime = document.getElementById("loadTime");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

const statusMessage = document.getElementById("statusMessage");
const emptyState = document.getElementById("emptyState");
const pagination = document.getElementById("pagination");

const cartButton = document.getElementById("cartButton");
const cartCountElement = document.getElementById("cartCount");

// Dashboard elements
const dashboardTotal =
    document.getElementById("dashboardTotal");

const dashboardFiltered =
    document.getElementById("dashboardFiltered");

const dashboardAveragePrice =
    document.getElementById("dashboardAveragePrice");

const dashboardAverageRating =
    document.getElementById("dashboardAverageRating");

const filterTime =
    document.getElementById("filterTime");


// =====================================================
// PERFORMANCE MEASUREMENT
// =====================================================

const performanceStart = performance.now();


// =====================================================
// INPUT VALIDATION
// =====================================================

function getSafeSearchValue(value) {

    return value
        .trim()
        .slice(0, CONFIG.MAX_SEARCH_LENGTH)
        .toLowerCase();

}


// =====================================================
// POPULATE CATEGORIES
// =====================================================

function populateCategories() {

    const uniqueCategories = [
        ...new Set(
            products.map(product => product.category)
        )
    ];

    uniqueCategories.forEach(category => {

        const option =
            document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);

    });

}


// =====================================================
// PRODUCT CARD
// =====================================================

function createProductCard(product) {

    const article =
        document.createElement("article");

    article.className = "product-card";


    // Product Image
    const image =
        document.createElement("img");

    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.addEventListener("error", () => {

        image.removeAttribute("src");

        image.alt =
            "Product image unavailable";

        image.classList.add("image-error");

    });


    // Product Content
    const content =
        document.createElement("div");

    content.className = "product-content";


    // Category
    const category =
        document.createElement("span");

    category.className =
        "product-category";

    category.textContent =
        product.category;


    // Product Name
    const name =
        document.createElement("h3");

    name.textContent =
        product.name;


    // Rating
    const rating =
        document.createElement("p");

    rating.className =
        "product-rating";

    rating.textContent =
        `★ ${product.rating}`;


    // Price
    const price =
        document.createElement("p");

    price.className =
        "product-price";

    price.textContent =
        `₹${product.price.toLocaleString("en-IN")}`;


    // Cart Button
    const button =
        document.createElement("button");

    button.type = "button";

    button.className =
        "add-cart-button";

    button.textContent =
        "Add to Cart";

    button.addEventListener("click", () => {

        addToCart(product);

    });


    content.append(
        category,
        name,
        rating,
        price,
        button
    );

    article.append(
        image,
        content
    );

    return article;

}


// =====================================================
// DASHBOARD UPDATE
// =====================================================

function updateDashboard() {

    if (!dashboardTotal ||
        !dashboardFiltered ||
        !dashboardAveragePrice ||
        !dashboardAverageRating) {

        return;
    }


    // Total products
    dashboardTotal.textContent =
        products.length.toLocaleString();


    // Filtered products
    dashboardFiltered.textContent =
        filteredProducts.length.toLocaleString();


    // No products
    if (filteredProducts.length === 0) {

        dashboardAveragePrice.textContent =
            "₹0";

        dashboardAverageRating.textContent =
            "0.0";

        return;

    }


    // Average price
    const totalPrice =
        filteredProducts.reduce(
            (sum, product) =>
                sum + product.price,
            0
        );

    const averagePrice =
        totalPrice /
        filteredProducts.length;


    dashboardAveragePrice.textContent =
        `₹${Math.round(averagePrice).toLocaleString("en-IN")}`;


    // Average rating
    const totalRating =
        filteredProducts.reduce(
            (sum, product) =>
                sum + product.rating,
            0
        );

    const averageRating =
        totalRating /
        filteredProducts.length;


    dashboardAverageRating.textContent =
        averageRating.toFixed(1);

}


// =====================================================
// FILTER PERFORMANCE
// =====================================================

function updateFilterPerformance(startTime) {

    const endTime =
        performance.now();

    const duration =
        (endTime - startTime).toFixed(2);

    if (filterTime) {

        filterTime.textContent =
            `${duration} ms`;

    }

}


// =====================================================
// RENDER PRODUCTS
// =====================================================

function renderProducts() {

    const startIndex =
        (currentPage - 1) *
        CONFIG.PRODUCTS_PER_PAGE;

    const endIndex =
        startIndex +
        CONFIG.PRODUCTS_PER_PAGE;

    const visibleProducts =
        filteredProducts.slice(
            startIndex,
            endIndex
        );


    productGrid.replaceChildren();


    visibleProducts.forEach(product => {

        productGrid.appendChild(
            createProductCard(product)
        );

    });


    productCount.textContent =
        filteredProducts.length.toLocaleString();


    if (visibleProducts.length === 0) {

        emptyState.hidden = false;

        productGrid.hidden = true;

    } else {

        emptyState.hidden = true;

        productGrid.hidden = false;

    }


    updateStatus();

    renderPagination();

    updateDashboard();

}


// =====================================================
// STATUS MESSAGE
// =====================================================

function updateStatus() {

    if (filteredProducts.length === 0) {

        statusMessage.textContent =
            "No products match your search.";

        return;

    }


    const totalPages =
        Math.ceil(
            filteredProducts.length /
            CONFIG.PRODUCTS_PER_PAGE
        );


    statusMessage.textContent =
        `Showing page ${currentPage} of ${totalPages}`;

}


// =====================================================
// PAGINATION
// =====================================================

function renderPagination() {

    pagination.replaceChildren();


    const totalPages =
        Math.ceil(
            filteredProducts.length /
            CONFIG.PRODUCTS_PER_PAGE
        );


    if (totalPages <= 1) {

        return;

    }


    // Previous button
    const previousButton =
        createPageButton(
            "← Previous",
            currentPage - 1
        );

    previousButton.disabled =
        currentPage === 1;

    pagination.appendChild(
        previousButton
    );


    // Page numbers
    const maxVisiblePages = 5;

    let startPage =
        Math.max(
            1,
            currentPage - 2
        );

    let endPage =
        Math.min(
            totalPages,
            startPage + maxVisiblePages - 1
        );


    if (
        endPage - startPage <
        maxVisiblePages - 1
    ) {

        startPage =
            Math.max(
                1,
                endPage - maxVisiblePages + 1
            );

    }


    for (
        let page = startPage;
        page <= endPage;
        page++
    ) {

        const button =
            createPageButton(
                page,
                page
            );


        if (page === currentPage) {

            button.classList.add("active");

            button.setAttribute(
                "aria-current",
                "page"
            );

        }


        pagination.appendChild(
            button
        );

    }


    // Next button
    const nextButton =
        createPageButton(
            "Next →",
            currentPage + 1
        );

    nextButton.disabled =
        currentPage === totalPages;

    pagination.appendChild(
        nextButton
    );

}


// =====================================================
// CREATE PAGE BUTTON
// =====================================================

function createPageButton(label, page) {

    const button =
        document.createElement("button");

    button.type = "button";

    button.textContent =
        label;


    button.addEventListener(
        "click",
        () => {

            if (page < 1) {
                return;
            }


            const totalPages =
                Math.ceil(
                    filteredProducts.length /
                    CONFIG.PRODUCTS_PER_PAGE
                );


            if (page > totalPages) {
                return;
            }


            currentPage = page;

            renderProducts();


            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );


    return button;

}


// =====================================================
// FILTER PRODUCTS
// =====================================================

function applyFilters() {

    try {

        const filterStart =
            performance.now();


        const searchTerm =
            getSafeSearchValue(
                searchInput.value
            );


        const selectedCategory =
            categoryFilter.value;


        filteredProducts =
            products.filter(product => {

                const matchesSearch =
                    product.name
                        .toLowerCase()
                        .includes(searchTerm);


                const matchesCategory =
                    selectedCategory === "all" ||
                    product.category ===
                    selectedCategory;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            });


        applySorting();


        currentPage = 1;


        renderProducts();


        updateFilterPerformance(
            filterStart
        );


        statusMessage.textContent =
            `${filteredProducts.length.toLocaleString()} product(s) found.`;


    } catch (error) {

        console.error(
            "Filtering error:",
            error
        );


        statusMessage.textContent =
            "Unable to filter products. Please try again.";

    }

}


// =====================================================
// SORTING
// =====================================================

function applySorting() {

    const sortValue =
        sortSelect.value;


    switch (sortValue) {

        case "price-low":

            filteredProducts.sort(
                (a, b) =>
                    a.price - b.price
            );

            break;


        case "price-high":

            filteredProducts.sort(
                (a, b) =>
                    b.price - a.price
            );

            break;


        case "rating":

            filteredProducts.sort(
                (a, b) =>
                    b.rating - a.rating
            );

            break;


        case "name":

            filteredProducts.sort(
                (a, b) =>
                    a.name.localeCompare(
                        b.name
                    )
            );

            break;


        default:

            filteredProducts.sort(
                (a, b) =>
                    a.id - b.id
            );

    }

}


// =====================================================
// CART
// =====================================================

function addToCart(product) {

    cartCount++;


    cartCountElement.textContent =
        cartCount.toString();


    statusMessage.textContent =
        `${product.name} added to cart.`;

}


// =====================================================
// EVENT LISTENERS
// =====================================================

searchInput.addEventListener(
    "input",
    applyFilters
);


categoryFilter.addEventListener(
    "change",
    applyFilters
);


sortSelect.addEventListener(
    "change",
    applyFilters
);


cartButton.addEventListener(
    "click",
    () => {

        statusMessage.textContent =
            `Your cart contains ${cartCount} item(s).`;

    }
);


// =====================================================
// APPLICATION INITIALIZATION
// =====================================================

function initializeApp() {

    try {

        // Check product data
        if (!Array.isArray(products)) {

            throw new Error(
                "Product data is not available."
            );

        }


        // Check expected product count
        if (
            products.length !==
            CONFIG.TOTAL_PRODUCTS
        ) {

            console.warn(
                `Expected ${CONFIG.TOTAL_PRODUCTS} products, ` +
                `but received ${products.length}.`
            );

        }


        // Populate categories
        populateCategories();


        // Initial product data
        filteredProducts =
            [...products];


        // Render catalogue
        renderProducts();


        // Initial dashboard
        updateDashboard();


        // Initial performance
        const performanceEnd =
            performance.now();


        const duration =
            (
                performanceEnd -
                performanceStart
            ).toFixed(2);


        loadTime.textContent =
            `Loaded ${products.length.toLocaleString()} products in ${duration} ms`;


        console.log(
            `Performance: ${products.length} products processed in ${duration} ms`
        );


    } catch (error) {

        console.error(
            "Application initialization failed:",
            error
        );


        statusMessage.textContent =
            "Unable to load the product catalogue.";


        productGrid.replaceChildren();

        emptyState.hidden = false;

    }

}


// =====================================================
// START APPLICATION
// =====================================================

initializeApp();