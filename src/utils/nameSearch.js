// The length limits of a name search, the same as the API's
export const SEARCH_MIN = 2
export const SEARCH_MAX = 50

// The search text as it is sent and shown: single spaces, none at the ends
export const normalizeSearch = (text) => text.trim().replace(/\s+/g, " ").slice(0, SEARCH_MAX).trim()
