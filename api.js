// =====================================================
// SHOPZONE - DAY 15 TASK 2
// API FETCH + 15,000 RECORD DATASET
// Rate-limit safe version
// =====================================================

import { CONFIG } from "@config";

// -----------------------------------------------------
// Single API request
// -----------------------------------------------------

export async function fetchApiPage(url, signal) {
    const response = await fetch(url, {
        method: "GET",
        headers: {
            Accept: "application/json"
        },
        signal
    });

    if (!response.ok) {
        const error = new Error(
            `API request failed: ${response.status} ${response.statusText}`
        );

        error.status = response.status;

        throw error;
    }

    const data = await response.json();

    if (!data || !Array.isArray(data.results) || !data.info) {
        throw new Error("Invalid API response received.");
    }

    return data;
}

// -----------------------------------------------------
// Fetch API records
// Only one page is requested to avoid rate limiting.
// -----------------------------------------------------

export async function fetchAllCharacters() {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 30000);

    try {
        const firstPage = await fetchApiPage(
            `${CONFIG.API_BASE_URL}/character`,
            controller.signal
        );

        return firstPage.results;
    } finally {
        clearTimeout(timeout);
    }
}

// -----------------------------------------------------
// Normalize API character
// -----------------------------------------------------

export function normalizeCharacter(character, index) {
    return {
        id: index + 1,
        apiId: character.id,
        name: character.name || "Unknown",
        status: character.status || "unknown",
        species: character.species || "Unknown",
        gender: character.gender || "Unknown",
        location: character.location?.name || "Unknown",
        image: character.image || "",
        apiUrl: character.url || ""
    };
}

// -----------------------------------------------------
// Create 15,000 record stress dataset
// -----------------------------------------------------

export function createStressDataset(
    records,
    targetCount = CONFIG.TARGET_RECORDS
) {
    if (!Array.isArray(records) || records.length === 0) {
        throw new Error(
            "Cannot create dataset from empty API records."
        );
    }

    const target = Math.max(
        1,
        Math.floor(targetCount)
    );

    const dataset = new Array(target);

    for (let index = 0; index < target; index++) {
        const source =
            records[index % records.length];

        const copyNumber = Math.floor(
            index / records.length
        );

        dataset[index] = {
            ...source,

            id: index + 1,

            displayName:
                copyNumber === 0
                    ? source.name
                    : `${source.name} #${copyNumber + 1}`,

            sourceRecordId: source.id
        };
    }

    return dataset;
}

// -----------------------------------------------------
// Safe search input
// -----------------------------------------------------

export function getSafeSearchValue(
    value,
    maxLength = CONFIG.MAX_SEARCH_LENGTH
) {
    if (typeof value !== "string") {
        return "";
    }

    return value
        .trim()
        .slice(0, maxLength)
        .toLowerCase();
}