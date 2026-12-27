import { configureStore } from "@reduxjs/toolkit"
import baseApi from "./api/baseApi"
import userApi from "./api/userApi" // Intentional side-effect import to register the endpoints with baseApi
import chatApi from "./api/chatApi" // Intentional side-effect import
import connectionsApi from "./api/connectionsApi" // Intentional side-effect import
import requestsApi from "./api/requestsApi" // Intentional side-effect import
import journalApi from "./api/journalApi" // Intentional side-effect import
import commentApi from "./api/commentApi" // Intentional side-effect import
import libraryApi from "./api/libraryApi" // Intentional side-effect import
import notificationApi from "./api/notificationApi" // Intentional side-effect import
import presenceReducer from "./presenceSlice"
import journalReducer from "./journalSlice"
import sessionReducer from "./sessionSlice"

const appStore = configureStore({
    reducer: {
        presence: presenceReducer,
        journal: journalReducer,
        session: sessionReducer,
        [baseApi.reducerPath]: baseApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware)
})

export default appStore