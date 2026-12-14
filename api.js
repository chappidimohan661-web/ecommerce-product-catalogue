// =====================================================
// SHOPZONE - DAY 15
// ASYNC API FUNCTIONS
// =====================================================

import { CONFIG } from "@config";


// =====================================================
// FETCH ONE API PAGE
// =====================================================

export async function fetchApiPage(url, signal) {

    const response = await fetch(url, {
        method: "GET",

        headers: {
            Accept: "application/json"
        },

        signal
    });


    if (!response.ok) {

        throw new Error(
            `API request failed: ${response.status} ${response.statusText}`
        );
    }


    const data = await response.json();


    if (
        !data ||
        !Array.isArray(data.results) ||
        !data.info
    ) {

        throw new Error(
            "Invalid API response received."
        );
    }


    return data;
}


// =====================================================
// FETCH ALL API CHARACTERS
// =====================================================

export async function fetchAllCharacters() {

    const controller =
        new AbortController();


    const timeout =
        setTimeout(() => {

            controller.abort();

        }, 30000);


    try {

        const firstPage =
            await fetchApiPage(
                `${CONFIG.API_BASE_URL}/character`,
                controller.signal
            );


        const allCharacters = [
            ...firstPage.results
        ];


        let nextUrl =
            firstPage.info.next;


        while (nextUrl) {

            const page =
                await fetchApiPage(
                    nextUrl,
                    controller.signal
                );


            allCharacters.push(
                ...page.results
            );


            nextUrl =
                page.info.next;
        }


        return allCharacters;

    } finally {

        clearTimeout(timeout);
    }
}


// =====================================================
// NORMALIZE API CHARACTER
// =====================================================

export function normalizeCharacter(
    character,
    index
) {

    return {

        id: index + 1,

        apiId: character.id,

        name:
            character.name ||
            "Unknown",

        status:
            character.status ||
            "unknown",

        species:
            character.species ||
            "Unknown",

        gender:
            character.gender ||
            "Unknown",

        location:
            character.location?.name ||
            "Unknown",

        image:
            character.image ||
            "",

        apiUrl:
            character.url ||
            ""

    };
}


// =====================================================
// CREATE LARGE DATASET
// DAY 15 - 15,000 RECORDS
// =====================================================

export function createStressDataset(
    records,
    targetCount = CONFIG.TARGET_RECORDS
) {

    if (
        !Array.isArray(records) ||
        records.length === 0
    ) {

        throw new Error(
            "Cannot create dataset from empty API records."
        );
    }


    const target =
        Math.max(
            1,
            Math.floor(targetCount)
        );


    const dataset =
        new Array(target);


    for (
        let index = 0;
        index < target;
        index++
    ) {

        const source =
            records[
                index % records.length
            ];


        const copyNumber =
            Math.floor(
                index / records.length
            );


        dataset[index] = {

            ...source,

            id:
                index + 1,

            displayName:
                copyNumber === 0
                    ? source.name
                    : `${source.name} #${copyNumber + 1}`,

            sourceRecordId:
                source.id

        };
    }


    return dataset;
}


// =====================================================
// SAFE SEARCH INPUT
// =====================================================

export function getSafeSearchValue(
    value,
    maxLength = CONFIG.MAX_SEARCH_LENGTH
) {

    if (
        typeof value !== "string"
    ) {

        return "";
    }


    return value
        .trim()
        .slice(0, maxLength)
        .toLowerCase();
}