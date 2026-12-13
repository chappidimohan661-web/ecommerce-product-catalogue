// =====================================================
// SHOPZONE - DAY 14
// ASYNCHRONOUS API CATALOGUE
// =====================================================

import { CONFIG } from "./config.js";

import {
    fetchAllCharacters,
    normalizeCharacter,
    createStressDataset,
    getSafeSearchValue
} from "./api.js";


// =====================================================
// APPLICATION STATE
// =====================================================

const state = {
    allRecords: [],
    filteredRecords: [],
    currentPage: 1,
    isLoading: false,
    apiRecordCount: 0,
    fetchDuration: 0,
    renderDuration: 0
};


// =====================================================
// DOM ELEMENTS
// =====================================================

const apiRecordCountElement =
    document.getElementById("apiRecordCount");

const processedRecordCountElement =
    document.getElementById("processedRecordCount");

const fetchTimeElement =
    document.getElementById("fetchTime");

const renderTimeElement =
    document.getElementById("renderTime");

const productCountElement =
    document.getElementById("productCount");

const loadTimeElement =
    document.getElementById("loadTime");

const searchInput =
    document.getElementById("searchInput");

const statusFilter =
    document.getElementById("statusFilter");

const speciesFilter =
    document.getElementById("speciesFilter");

const sortSelect =
    document.getElementById("sortSelect");

const statusMessage =
    document.getElementById("statusMessage");

const productGrid =
    document.getElementById("productGrid");

const emptyState =
    document.getElementById("emptyState");

const pagination =
    document.getElementById("pagination");


// =====================================================
// PERFORMANCE TIMER
// =====================================================

function getTime(startTime) {

    return Number(
        (performance.now() - startTime).toFixed(2)
    );
}


// =====================================================
// STATUS MESSAGE
// =====================================================

function showStatus(message, type = "info") {

    statusMessage.textContent = message;

    statusMessage.className =
        `status-message ${type}`;
}


// =====================================================
// LOADING STATE
// =====================================================

function showLoading() {

    showStatus(
        "Loading API data. Please wait...",
        "loading"
    );

    productGrid.innerHTML = "";

    emptyState.hidden = true;

    pagination.innerHTML = "";
}


// =====================================================
// ERROR STATE
// =====================================================

function showError(error) {

    console.error("ShopZone API Error:", error);

    productGrid.innerHTML = "";

    emptyState.hidden = true;

    pagination.innerHTML = "";

    showStatus(
        "Unable to load API data. Please refresh and try again.",
        "error"
    );
}


// =====================================================
// SAFE IMAGE CHECK
// =====================================================

function getSafeImageUrl(url) {

    try {

        const parsedUrl = new URL(url);

        if (parsedUrl.protocol !== "https:") {
            return "";
        }

        return parsedUrl.href;

    } catch {

        return "";
    }
}


// =====================================================
// CREATE API CARD
// =====================================================

function createApiCard(record) {

    const card =
        document.createElement("article");

    card.className = "product-card";


    // -------------------------------------------------
    // Image
    // -------------------------------------------------

    const imageContainer =
        document.createElement("div");

    imageContainer.className =
        "product-image";


    const imageUrl =
        getSafeImageUrl(record.image);


    if (imageUrl) {

        const image =
            document.createElement("img");

        image.src = imageUrl;

        image.alt =
            `${record.name} character image`;

        image.loading = "lazy";

        image.decoding = "async";

        image.addEventListener(
            "error",
            () => {
                image.remove();
                imageContainer.textContent =
                    "🖼️ Image unavailable";
            },
            { once: true }
        );

        imageContainer.appendChild(image);

    } else {

        imageContainer.textContent =
            "🖼️ Image unavailable";
    }


    // -------------------------------------------------
    // Content
    // -------------------------------------------------

    const content =
        document.createElement("div");

    content.className =
        "product-content";


    const title =
        document.createElement("h3");

    title.textContent =
        record.displayName;


    const apiId =
        document.createElement("p");

    apiId.className =
        "product-description";

    apiId.textContent =
        `API ID: ${record.apiId}`;


    const details =
        document.createElement("div");

    details.className =
        "product-details";


    const status =
        document.createElement("span");

    status.textContent =
        `Status: ${record.status}`;


    const species =
        document.createElement("span");

    species.textContent =
        `Species: ${record.species}`;


    const location =
        document.createElement("span");

    location.textContent =
        `Location: ${record.location}`;


    details.appendChild(status);

    details.appendChild(species);

    details.appendChild(location);


    // -------------------------------------------------
    // Source
    // -------------------------------------------------

    const source =
        document.createElement("small");

    source.className =
        "product-source";

    source.textContent =
        "Source: Rick and Morty API";


    content.appendChild(title);

    content.appendChild(apiId);

    content.appendChild(details);

    content.appendChild(source);


    card.appendChild(imageContainer);

    card.appendChild(content);


    return card;
}


// =====================================================
// POPULATE SPECIES FILTER
// =====================================================

function populateSpeciesFilter(records) {

    const speciesSet =
        new Set();


    records.forEach(record => {

        if (record.species) {
            speciesSet.add(record.species);
        }

    });


    const speciesList =
        [...speciesSet].sort(
            (a, b) => a.localeCompare(b)
        );


    speciesFilter.innerHTML = "";


    const allOption =
        document.createElement("option");

    allOption.value = "all";

    allOption.textContent =
        "All Species";

    speciesFilter.appendChild(allOption);


    speciesList.forEach(species => {

        const option =
            document.createElement("option");

        option.value = species;

        option.textContent = species;

        speciesFilter.appendChild(option);

    });
}


// =====================================================
// APPLY FILTERS
// =====================================================

function applyFilters() {

    const startTime =
        performance.now();


    const searchValue =
        getSafeSearchValue(
            searchInput.value
        );


    const selectedStatus =
        statusFilter.value;


    const selectedSpecies =
        speciesFilter.value;


    let results =
        state.allRecords.filter(record => {

            const matchesSearch =
                !searchValue ||
                record.name
                    .toLowerCase()
                    .includes(searchValue);


            const matchesStatus =
                selectedStatus === "all" ||
                record.status === selectedStatus;


            const matchesSpecies =
                selectedSpecies === "all" ||
                record.species === selectedSpecies;


            return (
                matchesSearch &&
                matchesStatus &&
                matchesSpecies
            );
        });


    const sortValue =
        sortSelect.value;


    if (sortValue === "name-asc") {

        results.sort(
            (a, b) =>
                a.name.localeCompare(b.name)
        );

    } else if (sortValue === "name-desc") {

        results.sort(
            (a, b) =>
                b.name.localeCompare(a.name)
        );

    } else if (sortValue === "status") {

        results.sort(
            (a, b) =>
                a.status.localeCompare(b.status)
        );

    } else if (sortValue === "species") {

        results.sort(
            (a, b) =>
                a.species.localeCompare(b.species)
        );
    }


    state.filteredRecords =
        results;

    state.currentPage = 1;


    const filterDuration =
        getTime(startTime);


    renderCatalogue();


    showStatus(
        `${results.length.toLocaleString()} records found • Filter completed in ${filterDuration} ms`,
        "success"
    );
}


// =====================================================
// RENDER CATALOGUE
// =====================================================

function renderCatalogue() {

    const startTime =
        performance.now();


    productGrid.innerHTML = "";


    const totalRecords =
        state.filteredRecords.length;


    productCountElement.textContent =
        totalRecords.toLocaleString();


    if (totalRecords === 0) {

        emptyState.hidden = false;

        pagination.innerHTML = "";

        state.renderDuration =
            getTime(startTime);

        updatePerformance();

        return;
    }


    emptyState.hidden = true;


    const recordsPerPage =
        CONFIG.RECORDS_PER_PAGE;


    const totalPages =
        Math.ceil(
            totalRecords / recordsPerPage
        );


    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }


    const startIndex =
        (state.currentPage - 1) *
        recordsPerPage;


    const endIndex =
        startIndex + recordsPerPage;


    const pageRecords =
        state.filteredRecords.slice(
            startIndex,
            endIndex
        );


    const fragment =
        document.createDocumentFragment();


    pageRecords.forEach(record => {

        fragment.appendChild(
            createApiCard(record)
        );

    });


    productGrid.appendChild(
        fragment
    );


    state.renderDuration =
        getTime(startTime);


    loadTimeElement.textContent =
        `${state.renderDuration} ms`;


    renderPagination(totalPages);


    updatePerformance();
}


// =====================================================
// PAGINATION
// =====================================================

function renderPagination(totalPages) {

    pagination.innerHTML = "";


    if (totalPages <= 1) {
        return;
    }


    const createButton =
        (text, page, disabled = false) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.textContent = text;

            button.disabled = disabled;

            button.className =
                "pagination-button";


            if (
                page === state.currentPage
            ) {

                button.classList.add(
                    "active"
                );
            }


            button.addEventListener(
                "click",
                () => {

                    state.currentPage =
                        page;

                    renderCatalogue();

                    document
                        .getElementById("products")
                        ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                }
            );


            return button;
        };


    pagination.appendChild(
        createButton(
            "←",
            state.currentPage - 1,
            state.currentPage === 1
        )
    );


    const maxVisiblePages = 7;

    let startPage =
        Math.max(
            1,
            state.currentPage -
            Math.floor(maxVisiblePages / 2)
        );


    let endPage =
        Math.min(
            totalPages,
            startPage + maxVisiblePages - 1
        );


    if (
        endPage - startPage + 1 <
        maxVisiblePages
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

        pagination.appendChild(
            createButton(
                String(page),
                page
            )
        );
    }


    pagination.appendChild(
        createButton(
            "→",
            state.currentPage + 1,
            state.currentPage === totalPages
        )
    );
}


// =====================================================
// UPDATE PERFORMANCE DASHBOARD
// =====================================================

function updatePerformance() {

    apiRecordCountElement.textContent =
        state.apiRecordCount.toLocaleString();


    processedRecordCountElement.textContent =
        state.allRecords.length.toLocaleString();


    fetchTimeElement.textContent =
        `${state.fetchDuration} ms`;


    renderTimeElement.textContent =
        `${state.renderDuration} ms`;
}


// =====================================================
// EVENT LISTENERS
// =====================================================

searchInput.addEventListener(
    "input",
    applyFilters
);


statusFilter.addEventListener(
    "change",
    applyFilters
);


speciesFilter.addEventListener(
    "change",
    applyFilters
);


sortSelect.addEventListener(
    "change",
    applyFilters
);


// =====================================================
// LOAD API DATA
// =====================================================

async function loadApiData() {

    if (state.isLoading) {
        return;
    }


    state.isLoading = true;


    showLoading();


    const startTime =
        performance.now();


    try {

        // ---------------------------------------------
        // Fetch external API
        // ---------------------------------------------

        const apiCharacters =
            await fetchAllCharacters();


        state.fetchDuration =
            getTime(startTime);


        if (
            !Array.isArray(apiCharacters) ||
            apiCharacters.length === 0
        ) {

            throw new Error(
                "API returned no character records."
            );
        }


        state.apiRecordCount =
            apiCharacters.length;


        // ---------------------------------------------
        // Normalize API records
        // ---------------------------------------------

        const normalizedRecords =
            apiCharacters.map(
                (character, index) =>
                    normalizeCharacter(
                        character,
                        index
                    )
            );


        // ---------------------------------------------
        // Create 10,000-record dataset
        // ---------------------------------------------

        state.allRecords =
            createStressDataset(
                normalizedRecords,
                CONFIG.TARGET_RECORDS
            );


        state.filteredRecords =
            [...state.allRecords];


        // ---------------------------------------------
        // Populate filters
        // ---------------------------------------------

        populateSpeciesFilter(
            state.allRecords
        );


        // ---------------------------------------------
        // Render catalogue
        // ---------------------------------------------

        renderCatalogue();


        showStatus(
            `Successfully loaded ${state.apiRecordCount.toLocaleString()} API records and processed ${state.allRecords.length.toLocaleString()} catalogue records.`,
            "success"
        );


    } catch (error) {

        state.fetchDuration =
            getTime(startTime);

        showError(error);

    } finally {

        state.isLoading = false;
    }
}


// =====================================================
// APPLICATION START
// =====================================================

loadApiData();