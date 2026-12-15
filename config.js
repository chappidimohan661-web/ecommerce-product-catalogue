// =====================================================
// SHOPZONE - DAY 15
// APPLICATION CONFIGURATION
// =====================================================

const targetRecords = Number(
    import.meta.env.VITE_TARGET_RECORDS
);

const recordsPerPage = Number(
    import.meta.env.VITE_RECORDS_PER_PAGE
);

const maxSearchLength = Number(
    import.meta.env.VITE_MAX_SEARCH_LENGTH
);

export const CONFIG = {
    API_BASE_URL:
        import.meta.env.VITE_API_BASE_URL ||
        "https://rickandmortyapi.com/api",

    TARGET_RECORDS:
        Number.isFinite(targetRecords) &&
        targetRecords > 0
            ? targetRecords
            : 20000,

    RECORDS_PER_PAGE:
        Number.isFinite(recordsPerPage) &&
        recordsPerPage > 0
            ? recordsPerPage
            : 12,

    MAX_SEARCH_LENGTH:
        Number.isFinite(maxSearchLength) &&
        maxSearchLength > 0
            ? maxSearchLength
            : 100,

    APP_NAME: "ShopZone",

    TASK: "Day 15 - Vite Configuration Environments"
};