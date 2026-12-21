// Message of a failed RTK Query call (err.data.message from the API) or of a thrown Error
export const apiErrorMessage = (err, fallback = "Something went wrong") =>
    err?.data?.message ?? (err instanceof Error ? err.message : fallback);

// The API answers 404 for a journal or entry this reader may not see, and 400 for a malformed id
export const isNotFound = (err) => err?.status === 404 || err?.status === 400;
