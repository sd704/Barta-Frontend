// Message of a failed RTK Query call (err.data.message from the API) or of a thrown Error
export const apiErrorMessage = (err, fallback = "Something went wrong") =>
    err?.data?.message ?? (err instanceof Error ? err.message : fallback);

// No valid login. Any other failure says nothing about the login
export const isUnauthorized = (err) => err?.status === 401;

// The request got no answer: offline, or the API is down
export const isNoAnswer = (err) => err?.status === "FETCH_ERROR" || err?.status === "TIMEOUT_ERROR";

// The API answers 404 for a journal or entry this reader may not see, and 400 for a malformed id
export const isNotFound = (err) => err?.status === 404 || err?.status === 400;
