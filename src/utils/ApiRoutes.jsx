// BASE API
export const BASE_URL = "http://localhost:7000/api"

// AUTH API
export const LOGIN = () => ({ url: `/auth/login`, method: 'POST' })
export const SIGNUP = () => ({ url: `/users`, method: 'POST' })
export const GET_USER = () => ({ url: `/users`, method: 'GET' })
export const UPDATE_USER = () => ({ url: `/users`, method: 'PATCH' })
export const LOGOUT = () => ({ url: `/auth/logout`, method: 'POST' })
export const DELETE_USER = () => ({ url: `/users`, method: 'DELETE' })

// GET CONNECTIONS API -> requestType: GET
export const DISCOVER = () => ({ url: `/connections/feed`, method: 'GET' })
export const RECEIVED = () => ({ url: `/connections/received`, method: 'GET' })
export const PENDING = () => ({ url: `/connections/sent`, method: 'GET' })
export const CONNECTED = () => ({ url: `/connections/accepted`, method: 'GET' })
export const BLOCKED = () => ({ url: `/connections/blocked`, method: 'GET' })
export const CONNECTION_COUNTS = () => ({ url: `/connections/counts`, method: 'GET' })

// SEND REQUESTS API
export const CONNECT = (uid) => ({ url: `/requests/${uid}/interested`, method: 'POST' })
export const IGNORE = (uid) => ({ url: `/requests/${uid}/ignored`, method: 'POST' })
export const ACCEPT = (uid) => ({ url: `/requests/${uid}/accepted`, method: 'PATCH' })
export const REJECT = (uid) => ({ url: `/requests/${uid}/rejected`, method: 'DELETE' })
export const WITHDRAW = (uid) => ({ url: `/requests/${uid}/withdraw`, method: 'DELETE' })
export const REMOVE = (uid) => ({ url: `/requests/${uid}/remove`, method: 'DELETE' })
export const BLOCK = (uid) => ({ url: `/blocks/${uid}`, method: 'POST' })
export const UNBLOCK = (uid) => ({ url: `/blocks/${uid}`, method: 'DELETE' })

// SEARCH
export const SEARCH_PEOPLE = () => ({ url: '/search/username', method: 'GET' })
export const SEARCH_SUGGESTIONS = () => ({ url: '/search/suggestions', method: 'GET' })
export const GET_USER_BY_ID = (uid) => ({ url: `/search/id?id=${uid}`, method: 'GET' })

// CHAT
export const GET_CHATS = (uid) => ({ url: `/chats/${uid}`, method: 'GET' })
export const GET_ALL_CHATS = () => ({ url: `/chats`, method: 'GET' })

// JOURNALS
export const GET_MY_JOURNALS = () => ({ url: `/journals`, method: 'GET' })
export const GET_JOURNAL_COUNTS = () => ({ url: `/journals/counts`, method: 'GET' })
export const CREATE_JOURNAL = () => ({ url: `/journals`, method: 'POST' })
export const GET_JOURNAL = (jid) => ({ url: `/journals/${jid}`, method: 'GET' })
export const UPDATE_JOURNAL = (jid) => ({ url: `/journals/${jid}`, method: 'PATCH' })
export const DELETE_JOURNAL = (jid) => ({ url: `/journals/${jid}`, method: 'DELETE' })
export const DELETE_CHAPTER = (jid, cid) => ({ url: `/journals/${jid}/chapters/${cid}`, method: 'DELETE' })

// ENTRIES
export const CREATE_ENTRY = (jid) => ({ url: `/journals/${jid}/entries`, method: 'POST' })
export const GET_ENTRY = (eid) => ({ url: `/entries/${eid}`, method: 'GET' })
export const UPDATE_ENTRY = (eid) => ({ url: `/entries/${eid}`, method: 'PATCH' })
export const DELETE_ENTRY = (eid) => ({ url: `/entries/${eid}`, method: 'DELETE' })
export const LIKE_ENTRY = (eid) => ({ url: `/entries/${eid}/like`, method: 'POST' })
export const UNLIKE_ENTRY = (eid) => ({ url: `/entries/${eid}/like`, method: 'DELETE' })
export const SAVE_ENTRY = (eid) => ({ url: `/entries/${eid}/save`, method: 'POST' })
export const UNSAVE_ENTRY = (eid) => ({ url: `/entries/${eid}/save`, method: 'DELETE' })

// LIBRARY
export const GET_LIBRARY_JOURNALS = () => ({ url: `/library/journals`, method: 'GET' })
export const GET_LIBRARY_BOOKMARKS = () => ({ url: `/library/bookmarks`, method: 'GET' })
export const GET_LIBRARY_COUNTS = () => ({ url: `/library/counts`, method: 'GET' })

// FOLLOWERS
export const FOLLOW_JOURNAL = (jid) => ({ url: `/journals/${jid}/follow`, method: 'POST' })
export const UNFOLLOW_JOURNAL = (jid) => ({ url: `/journals/${jid}/follow`, method: 'DELETE' })
export const GET_FOLLOWERS = (jid) => ({ url: `/journals/${jid}/followers`, method: 'GET' })
export const REVIEW_FOLLOWER = (jid, uid) => ({ url: `/journals/${jid}/followers/${uid}`, method: 'PATCH' })
export const APPROVE_ALL_FOLLOWERS = (jid) => ({ url: `/journals/${jid}/approveAll`, method: 'PATCH' })

// NOTIFICATIONS
export const GET_NOTIFICATIONS = () => ({ url: `/notifications`, method: 'GET' })
export const GET_NOTIFICATION_COUNTS = () => ({ url: `/notifications/counts`, method: 'GET' })
export const GET_NOTIFICATION_SUMMARY = () => ({ url: `/notifications/summary`, method: 'GET' })
export const MARK_NOTIFICATION_READ = (nid) => ({ url: `/notifications/${nid}/read`, method: 'PATCH' })
export const MARK_ALL_NOTIFICATIONS_READ = () => ({ url: `/notifications/read-all`, method: 'POST' })

// COMMENTS
export const GET_COMMENTS = () => ({ url: `/comments`, method: 'GET' })
export const CREATE_COMMENT = () => ({ url: `/comments`, method: 'POST' })
export const GET_REPLIES = (commentId) => ({ url: `/comments/${commentId}/replies`, method: 'GET' })
export const CREATE_REPLY = (commentId) => ({ url: `/comments/${commentId}/replies`, method: 'POST' })
export const UPDATE_COMMENT = (commentId) => ({ url: `/comments/${commentId}`, method: 'PATCH' })
export const HIDE_COMMENT = (commentId) => ({ url: `/comments/hide/${commentId}`, method: 'PATCH' })
export const DELETE_COMMENT = (commentId) => ({ url: `/comments/${commentId}`, method: 'DELETE' })

