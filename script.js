// =====================================================
// SHOPZONE - DAY 16 TASK 2
// WEB ACCESSIBILITY AUDIT
// STATE PERSISTENCE - LOCAL STORAGE
// 20,000 RECORDS
// =====================================================

import { CONFIG } from "@config";

import {
    fetchAllCharacters,
    normalizeCharacter,
    createStressDataset,
    getSafeSearchValue
} from "@api";


// =====================================================
// STORAGE KEYS
// =====================================================

const STORAGE_KEYS = {
    FILTERS: "shopzone_filters_v1",
    BOOKMARKS: "shopzone_bookmarks_v1",
    PAGE: "shopzone_page_v1"
};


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
    renderDuration: 0,
    bookmarks: new Set()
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

const loadingOverlay =
    document.getElementById("loadingOverlay");

const loadingProgress =
    document.getElementById("loadingProgress");

const toastContainer =
    document.getElementById("toastContainer");


// =====================================================
// PERFORMANCE TIMER
// =====================================================

function getTime(startTime) {
    return Number(
        (performance.now() - startTime).toFixed(2)
    );
}


// =====================================================
// STORAGE HELPERS
// =====================================================

function loadStorage(key, fallback) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        return JSON.parse(value);

    } catch (error) {

        console.warn(
            `Unable to read storage key: ${key}`,
            error
        );

        return fallback;
    }
}


function saveStorage(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {

        console.warn(
            `Unable to save storage key: ${key}`,
            error
        );

        return false;
    }
}


// =====================================================
// LOAD PERSISTED STATE
// =====================================================

function loadPersistedState() {

    const savedFilters =
        loadStorage(
            STORAGE_KEYS.FILTERS,
            {}
        );

    const savedBookmarks =
        loadStorage(
            STORAGE_KEYS.BOOKMARKS,
            []
        );

    const savedPage =
        loadStorage(
            STORAGE_KEYS.PAGE,
            1
        );


    if (
        typeof savedFilters.search ===
        "string"
    ) {

        searchInput.value =
            savedFilters.search.slice(
                0,
                CONFIG.MAX_SEARCH_LENGTH
            );
    }


    if (
        typeof savedFilters.status ===
        "string"
    ) {

        statusFilter.value =
            savedFilters.status;
    }


    if (
        typeof savedFilters.species ===
        "string"
    ) {

        state.savedSpecies =
            savedFilters.species;
    }


    if (
        typeof savedFilters.sort ===
        "string"
    ) {

        sortSelect.value =
            savedFilters.sort;
    }


    if (
        Array.isArray(savedBookmarks)
    ) {

        state.bookmarks =
            new Set(
                savedBookmarks.filter(
                    id =>
                        Number.isInteger(id) &&
                        id > 0
                )
            );
    }


    if (
        Number.isInteger(savedPage) &&
        savedPage > 0
    ) {

        state.currentPage =
            savedPage;
    }
}


// =====================================================
// SAVE FILTER STATE
// =====================================================

function saveFilterState() {

    saveStorage(
        STORAGE_KEYS.FILTERS,
        {
            search:
                getSafeSearchValue(
                    searchInput.value
                ),

            status:
                statusFilter.value,

            species:
                speciesFilter.value,

            sort:
                sortSelect.value
        }
    );
}


// =====================================================
// SAVE BOOKMARKS
// =====================================================

function saveBookmarks() {

    saveStorage(
        STORAGE_KEYS.BOOKMARKS,
        [...state.bookmarks]
    );
}


// =====================================================
// SAVE CURRENT PAGE
// =====================================================

function saveCurrentPage() {

    saveStorage(
        STORAGE_KEYS.PAGE,
        state.currentPage
    );
}


// =====================================================
// RESTORE SPECIES FILTER
// =====================================================

function restoreSpeciesFilter() {

    if (!state.savedSpecies) {
        return;
    }


    const exists =
        [...speciesFilter.options]
            .some(
                option =>
                    option.value ===
                    state.savedSpecies
            );


    if (exists) {

        speciesFilter.value =
            state.savedSpecies;
    }
}


// =====================================================
// STATUS MESSAGE
// =====================================================

function showStatus(
    message,
    type = "info"
) {

    statusMessage.textContent =
        message;

    statusMessage.className =
        `status-message ${type}`;
}


// =====================================================
// LOADING OVERLAY
// =====================================================

function showLoading(
    message =
        "Preparing 20,000 records..."
) {

    showStatus(
        "Loading API data. Please wait...",
        "loading"
    );

    productGrid.innerHTML = "";

    emptyState.hidden = true;

    pagination.innerHTML = "";


    if (loadingProgress) {

        loadingProgress.textContent =
            message;
    }


    if (loadingOverlay) {

        loadingOverlay.classList.add(
            "active"
        );

        loadingOverlay.setAttribute(
            "aria-hidden",
            "false"
        );
    }
}


function updateLoadingMessage(message) {

    if (loadingProgress) {

        loadingProgress.textContent =
            message;
    }
}


function hideLoading() {

    if (!loadingOverlay) {
        return;
    }


    loadingOverlay.classList.remove(
        "active"
    );

    loadingOverlay.setAttribute(
        "aria-hidden",
        "true"
    );
}


// =====================================================
// SKELETON LOADING
// =====================================================

function showSkeletonCards(count = 8) {

    productGrid.innerHTML = "";

    emptyState.hidden = true;

    pagination.innerHTML = "";


    const fragment =
        document.createDocumentFragment();


    for (
        let index = 0;
        index < count;
        index++
    ) {

        const card =
            document.createElement(
                "article"
            );

        card.className =
            "product-card skeleton-card";

        card.setAttribute(
            "aria-hidden",
            "true"
        );


        const image =
            document.createElement(
                "div"
            );

        image.className =
            "skeleton-image";


        const content =
            document.createElement(
                "div"
            );

        content.className =
            "skeleton-content";


        const title =
            document.createElement(
                "div"
            );

        title.className =
            "skeleton-line skeleton-title";


        const lineOne =
            document.createElement(
                "div"
            );

        lineOne.className =
            "skeleton-line";


        const lineTwo =
            document.createElement(
                "div"
            );

        lineTwo.className =
            "skeleton-line";


        const lineThree =
            document.createElement(
                "div"
            );

        lineThree.className =
            "skeleton-line skeleton-short";


        content.appendChild(title);
        content.appendChild(lineOne);
        content.appendChild(lineTwo);
        content.appendChild(lineThree);

        card.appendChild(image);
        card.appendChild(content);

        fragment.appendChild(card);
    }


    productGrid.appendChild(
        fragment
    );
}


// =====================================================
// TOAST NOTIFICATION
// =====================================================

function showToast(
    message,
    type = "info",
    duration = 3000
) {

    if (!toastContainer) {
        return;
    }


    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        `toast toast-${type}`;

    toast.setAttribute(
        "role",
        "status"
    );

    toast.setAttribute(
        "aria-live",
        "polite"
    );


    const icon =
        document.createElement(
            "span"
        );

    icon.className =
        "toast-icon";

    icon.setAttribute(
        "aria-hidden",
        "true"
    );


    if (type === "success") {

        icon.textContent = "✓";

    } else if (type === "error") {

        icon.textContent = "!";

    } else if (type === "warning") {

        icon.textContent = "⚠";

    } else {

        icon.textContent = "i";
    }


    const messageElement =
        document.createElement(
            "span"
        );

    messageElement.className =
        "toast-message";

    messageElement.textContent =
        message;


    const closeButton =
        document.createElement(
            "button"
        );

    closeButton.type = "button";

    closeButton.className =
        "toast-close";

    closeButton.textContent = "×";

    closeButton.setAttribute(
        "aria-label",
        "Close notification"
    );


    closeButton.addEventListener(
        "click",
        () => removeToast(toast)
    );


    toast.appendChild(icon);
    toast.appendChild(messageElement);
    toast.appendChild(closeButton);

    toastContainer.appendChild(toast);


    requestAnimationFrame(() => {

        toast.classList.add("show");

    });


    const timeoutId =
        setTimeout(
            () => removeToast(toast),
            duration
        );


    toast.addEventListener(
        "mouseenter",
        () => clearTimeout(timeoutId),
        {
            once: true
        }
    );
}


function removeToast(toast) {

    if (!toast) {
        return;
    }


    toast.classList.remove(
        "show"
    );

    toast.classList.add(
        "hide"
    );


    setTimeout(
        () => toast.remove(),
        250
    );
}


// =====================================================
// ERROR STATE
// =====================================================

function showError(error) {

    console.error(
        "ShopZone API Error:",
        error
    );


    productGrid.innerHTML = "";

    emptyState.hidden = true;

    pagination.innerHTML = "";


    showStatus(
        "Unable to load API data. Please refresh and try again.",
        "error"
    );


    showToast(
        "Unable to load catalogue data.",
        "error",
        4000
    );
}


// =====================================================
// SAFE IMAGE CHECK
// =====================================================

function getSafeImageUrl(url) {

    try {

        const parsedUrl =
            new URL(url);


        if (
            parsedUrl.protocol !==
            "https:"
        ) {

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
        document.createElement(
            "article"
        );

    card.className =
        "product-card";


    // -------------------------------------------------
    // IMAGE
    // -------------------------------------------------

    const imageContainer =
        document.createElement(
            "div"
        );

    imageContainer.className =
        "product-image";


    const imageUrl =
        getSafeImageUrl(
            record.image
        );


    if (imageUrl) {

        const image =
            document.createElement(
                "img"
            );


        image.src =
            imageUrl;


        image.alt =
            `${record.name} character image`;


        image.loading =
            "lazy";


        image.decoding =
            "async";


        image.addEventListener(
            "error",
            () => {

                image.remove();

                imageContainer.textContent =
                    "Image unavailable";

                imageContainer.setAttribute(
                    "aria-label",
                    "Character image unavailable"
                );

            },
            {
                once: true
            }
        );


        imageContainer.appendChild(
            image
        );

    } else {

        imageContainer.textContent =
            "Image unavailable";

        imageContainer.setAttribute(
            "aria-label",
            "Character image unavailable"
        );
    }


    // -------------------------------------------------
    // CONTENT
    // -------------------------------------------------

    const content =
        document.createElement(
            "div"
        );

    content.className =
        "product-content";


    // -------------------------------------------------
    // TITLE + BOOKMARK
    // -------------------------------------------------

    const titleRow =
        document.createElement(
            "div"
        );

    titleRow.className =
        "product-title-row";


    const title =
        document.createElement(
            "h3"
        );

    title.textContent =
        record.displayName;


    const bookmarkButton =
        document.createElement(
            "button"
        );

    bookmarkButton.type =
        "button";

    bookmarkButton.className =
        "bookmark-button";


    const updateBookmarkButton =
        () => {

            const bookmarked =
                state.bookmarks.has(
                    record.id
                );


            bookmarkButton.textContent =
                bookmarked
                    ? "★"
                    : "☆";


            bookmarkButton.classList.toggle(
                "bookmarked",
                bookmarked
            );


            bookmarkButton.setAttribute(
                "aria-pressed",
                String(bookmarked)
            );


            bookmarkButton.setAttribute(
                "aria-label",
                bookmarked
                    ? `Remove bookmark for ${record.displayName}`
                    : `Add bookmark for ${record.displayName}`
            );


            bookmarkButton.title =
                bookmarked
                    ? "Remove bookmark"
                    : "Add bookmark";
        };


    updateBookmarkButton();


    bookmarkButton.addEventListener(
        "click",
        () => {

            if (
                state.bookmarks.has(
                    record.id
                )
            ) {

                state.bookmarks.delete(
                    record.id
                );


                showToast(
                    "Bookmark removed.",
                    "info",
                    1800
                );

            } else {

                state.bookmarks.add(
                    record.id
                );


                showToast(
                    "Bookmark saved.",
                    "success",
                    1800
                );
            }


            saveBookmarks();

            updateBookmarkButton();
        }
    );


    titleRow.appendChild(
        title
    );

    titleRow.appendChild(
        bookmarkButton
    );


    // -------------------------------------------------
    // API ID
    // -------------------------------------------------

    const apiId =
        document.createElement(
            "p"
        );

    apiId.className =
        "product-description";

    apiId.textContent =
        `API ID: ${record.apiId}`;


    // -------------------------------------------------
    // DETAILS
    // -------------------------------------------------

    const details =
        document.createElement(
            "div"
        );

    details.className =
        "product-details";


    const status =
        document.createElement(
            "span"
        );

    status.textContent =
        `Status: ${record.status}`;


    const species =
        document.createElement(
            "span"
        );

    species.textContent =
        `Species: ${record.species}`;


    const location =
        document.createElement(
            "span"
        );

    location.textContent =
        `Location: ${record.location}`;


    details.appendChild(
        status
    );

    details.appendChild(
        species
    );

    details.appendChild(
        location
    );


    // -------------------------------------------------
    // SOURCE
    // -------------------------------------------------

    const source =
        document.createElement(
            "small"
        );

    source.className =
        "product-source";

    source.textContent =
        "Source: Rick and Morty API";


    content.appendChild(
        titleRow
    );

    content.appendChild(
        apiId
    );

    content.appendChild(
        details
    );

    content.appendChild(
        source
    );


    card.appendChild(
        imageContainer
    );

    card.appendChild(
        content
    );


    return card;
}


// =====================================================
// POPULATE SPECIES FILTER
// =====================================================

function populateSpeciesFilter(
    records
) {

    const speciesSet =
        new Set();


    records.forEach(
        record => {

            if (record.species) {

                speciesSet.add(
                    record.species
                );
            }
        }
    );


    const speciesList =
        [...speciesSet].sort(
            (a, b) =>
                a.localeCompare(b)
        );


    speciesFilter.innerHTML =
        "";


    const allOption =
        document.createElement(
            "option"
        );

    allOption.value =
        "all";

    allOption.textContent =
        "All Species";


    speciesFilter.appendChild(
        allOption
    );


    speciesList.forEach(
        species => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                species;

            option.textContent =
                species;

            speciesFilter.appendChild(
                option
            );
        }
    );


    restoreSpeciesFilter();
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
        state.allRecords.filter(
            record => {

                const matchesSearch =
                    !searchValue ||
                    record.name
                        .toLowerCase()
                        .includes(
                            searchValue
                        );


                const matchesStatus =
                    selectedStatus ===
                        "all" ||
                    record.status ===
                        selectedStatus;


                const matchesSpecies =
                    selectedSpecies ===
                        "all" ||
                    record.species ===
                        selectedSpecies;


                return (
                    matchesSearch &&
                    matchesStatus &&
                    matchesSpecies
                );
            }
        );


    const sortValue =
        sortSelect.value;


    if (
        sortValue ===
        "name-asc"
    ) {

        results.sort(
            (a, b) =>
                a.name.localeCompare(
                    b.name
                )
        );

    } else if (
        sortValue ===
        "name-desc"
    ) {

        results.sort(
            (a, b) =>
                b.name.localeCompare(
                    a.name
                )
        );

    } else if (
        sortValue ===
        "status"
    ) {

        results.sort(
            (a, b) =>
                a.status.localeCompare(
                    b.status
                )
        );

    } else if (
        sortValue ===
        "species"
    ) {

        results.sort(
            (a, b) =>
                a.species.localeCompare(
                    b.species
                )
        );
    }


    state.filteredRecords =
        results;


    state.currentPage =
        1;


    saveCurrentPage();

    saveFilterState();


    const filterDuration =
        getTime(startTime);


    renderCatalogue();


    if (
        results.length ===
        0
    ) {

        showStatus(
            `No records found • Filter completed in ${filterDuration} ms`,
            "error"
        );


        showToast(
            "No matching records found.",
            "warning"
        );

    } else {

        showStatus(
            `${results.length.toLocaleString()} records found • Filter completed in ${filterDuration} ms`,
            "success"
        );
    }
}


// =====================================================
// RENDER CATALOGUE
// =====================================================

function renderCatalogue() {

    const startTime =
        performance.now();


    productGrid.innerHTML =
        "";


    const totalRecords =
        state.filteredRecords.length;


    productCountElement.textContent =
        totalRecords.toLocaleString();


    if (
        totalRecords ===
        0
    ) {

        emptyState.hidden =
            false;

        pagination.innerHTML =
            "";

        state.renderDuration =
            getTime(startTime);

        loadTimeElement.textContent =
            `${state.renderDuration} ms`;

        updatePerformance();

        return;
    }


    emptyState.hidden =
        true;


    const recordsPerPage =
        CONFIG.RECORDS_PER_PAGE;


    const totalPages =
        Math.ceil(
            totalRecords /
                recordsPerPage
        );


    if (
        state.currentPage >
        totalPages
    ) {

        state.currentPage =
            totalPages;

        saveCurrentPage();
    }


    const startIndex =
        (
            state.currentPage -
            1
        ) * recordsPerPage;


    const endIndex =
        startIndex +
        recordsPerPage;


    const pageRecords =
        state.filteredRecords.slice(
            startIndex,
            endIndex
        );


    const fragment =
        document.createDocumentFragment();


    pageRecords.forEach(
        record => {

            fragment.appendChild(
                createApiCard(record)
            );
        }
    );


    productGrid.appendChild(
        fragment
    );


    state.renderDuration =
        getTime(startTime);


    loadTimeElement.textContent =
        `${state.renderDuration} ms`;


    renderPagination(
        totalPages
    );


    updatePerformance();
}


// =====================================================
// PAGINATION
// =====================================================

function renderPagination(
    totalPages
) {

    pagination.innerHTML =
        "";


    if (
        totalPages <=
        1
    ) {

        return;
    }


    const createButton =
        (
            text,
            page,
            disabled = false,
            label = ""
        ) => {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.textContent =
                text;


            button.disabled =
                disabled;


            button.className =
                "pagination-button";


            button.setAttribute(
                "aria-label",
                label ||
                    `Go to page ${page}`
            );


            if (
                page ===
                state.currentPage
            ) {

                button.classList.add(
                    "active"
                );


                button.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                button.removeAttribute(
                    "aria-current"
                );
            }


            button.addEventListener(
                "click",
                () => {

                    state.currentPage =
                        page;


                    saveCurrentPage();


                    renderCatalogue();


                    showToast(
                        `Page ${page} loaded.`,
                        "info",
                        1800
                    );


                    document
                        .getElementById(
                            "products"
                        )
                        ?.scrollIntoView({
                            behavior:
                                "smooth",
                            block:
                                "start"
                        });
                }
            );


            return button;
        };


    pagination.appendChild(
        createButton(
            "←",
            state.currentPage - 1,
            state.currentPage ===
                1,
            "Go to previous page"
        )
    );


    const maxVisiblePages =
        7;


    let startPage =
        Math.max(
            1,
            state.currentPage -
                Math.floor(
                    maxVisiblePages /
                        2
                )
        );


    let endPage =
        Math.min(
            totalPages,
            startPage +
                maxVisiblePages -
                1
        );


    if (
        endPage -
            startPage +
            1 <
        maxVisiblePages
    ) {

        startPage =
            Math.max(
                1,
                endPage -
                    maxVisiblePages +
                    1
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
                page,
                false,
                `Go to page ${page}`
            )
        );
    }


    pagination.appendChild(
        createButton(
            "→",
            state.currentPage + 1,
            state.currentPage ===
                totalPages,
            "Go to next page"
        )
    );
}


// =====================================================
// UPDATE PERFORMANCE DASHBOARD
// =====================================================

function updatePerformance() {

    apiRecordCountElement.textContent =
        state.apiRecordCount
            .toLocaleString();


    processedRecordCountElement.textContent =
        state.allRecords.length
            .toLocaleString();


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


    state.isLoading =
        true;


    showLoading(
        "Connecting to Rick and Morty API..."
    );


    showSkeletonCards();


    const startTime =
        performance.now();


    try {

        // ---------------------------------------------
        // FETCH API
        // ---------------------------------------------

        updateLoadingMessage(
            "Fetching character records..."
        );


        const apiCharacters =
            await fetchAllCharacters();


        state.fetchDuration =
            getTime(startTime);


        if (
            !Array.isArray(
                apiCharacters
            ) ||
            apiCharacters.length ===
                0
        ) {

            throw new Error(
                "API returned no character records."
            );
        }


        state.apiRecordCount =
            apiCharacters.length;


        // ---------------------------------------------
        // NORMALIZE DATA
        // ---------------------------------------------

        updateLoadingMessage(
            "Normalizing API records..."
        );


        const normalizedRecords =
            apiCharacters.map(
                (
                    character,
                    index
                ) =>
                    normalizeCharacter(
                        character,
                        index
                    )
            );


        // ---------------------------------------------
        // CREATE 20,000 RECORDS
        // ---------------------------------------------

        updateLoadingMessage(
            `Processing ${CONFIG.TARGET_RECORDS.toLocaleString()} records...`
        );


        state.allRecords =
            createStressDataset(
                normalizedRecords,
                CONFIG.TARGET_RECORDS
            );


        state.filteredRecords =
            [
                ...state.allRecords
            ];


        // ---------------------------------------------
        // POPULATE FILTERS
        // ---------------------------------------------

        updateLoadingMessage(
            "Preparing search and filters..."
        );


        populateSpeciesFilter(
            state.allRecords
        );


        // ---------------------------------------------
        // RESTORE SAVED STATE
        // ---------------------------------------------

        updateLoadingMessage(
            "Restoring saved preferences..."
        );


        applyFilters();


        // ---------------------------------------------
        // SUCCESS
        // ---------------------------------------------

        showStatus(
            `Successfully loaded ${state.apiRecordCount.toLocaleString()} API records and processed ${state.allRecords.length.toLocaleString()} catalogue records.`,
            "success"
        );


        showToast(
            `Loaded ${state.allRecords.length.toLocaleString()} catalogue records successfully.`,
            "success",
            3500
        );


    } catch (error) {

        state.fetchDuration =
            getTime(startTime);

        showError(error);

    } finally {

        state.isLoading =
            false;


        setTimeout(
            () => hideLoading(),
            450
        );
    }
}


// =====================================================
// APPLICATION START
// =====================================================

loadPersistedState();

loadApiData();