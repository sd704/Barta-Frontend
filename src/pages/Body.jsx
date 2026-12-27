import { useEffect } from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import SideNavbar from "../components/layout/SideNavbar"
import ProtectedRoute from "../components/layout/ProtectedRoute"
import PublicRoute from "../components/layout/PublicRoute"
import FeedTabRedirect from "../components/layout/FeedTabRedirect"
import AppLoadingScreen from "../components/layout/AppLoadingScreen"
import PageError from "../components/layout/PageError"
import Unavailable from "./Unavailable" // Not lazy: it must open when nothing more can be downloaded

// Each page is its own chunk. The router fetches it before switching, so the current page stays on screen meanwhile.
const PAGES = {
  Landing: () => import("./Landing"),
  Auth: () => import("./Auth"),
  Feed: () => import("./Feed"),
  Library: () => import("./Library"),
  MyJournals: () => import("./MyJournals"),
  NewJournal: () => import("./NewJournal"),
  DeleteConfirmation: () => import("./DeleteConfirmation"),
  JournalOverview: () => import("./JournalOverview"),
  NewEntry: () => import("./NewEntry"),
  JournalSubscribe: () => import("./JournalSubscribe"),
  JournalEntry: () => import("./JournalEntry"),
  Messages: () => import("./Messages"),
  Chat: () => import("./Chat"),
  Notifications: () => import("./Notifications"),
  Connections: () => import("./Connections"),
  ConnectionProfile: () => import("./ConnectionProfile"),
  ConnectionProfileInfo: () => import("./ConnectionProfileInfo"),
  Profile: () => import("./Profile"),
  ProfileInfo: () => import("./ProfileInfo"),
  Settings: () => import("./Settings"),
  DeleteAccount: () => import("./DeleteAccount"),
  Logout: () => import("./Logout"),
  NotFound: () => import("./NotFound"),
}

const page = (name) => ({ lazy: async () => ({ Component: (await PAGES[name]()).default }) })

const appRouter = createBrowserRouter([
  {
    // Logged-out visitors only: logged-in users are sent on to the app
    element: <PublicRoute />,
    hydrateFallbackElement: <AppLoadingScreen />,
    errorElement: <PageError />,
    children: [
      { index: true, ...page("Landing") }, // /
      { path: "auth", ...page("Auth") } // /auth#login, /auth#signup
    ],
  },
  { path: "unavailable", element: <Unavailable />, errorElement: <PageError /> }, // Outside both guards: the login check failed
  {
    element: <ProtectedRoute />,
    hydrateFallbackElement: <AppLoadingScreen />,
    errorElement: <PageError />, // The navigation itself crashed
    children: [
      {
        element: <SideNavbar />,
        children: [{
          errorElement: <PageError />, // One page crashed or didn't load, the navigation stays
          children: [
            {
              path: "feed",
              children: [
                { index: true, ...page("Feed") }, //feed#myfeed, feed#discover
                { path: ":tab", element: <FeedTabRedirect /> } //old links: feed/discover -> feed#discover
              ]
            },
            { path: "library", ...page("Library") }, //library
            {
              path: "journal",
              children: [
                { index: true, ...page("MyJournals") }, //journal
                { path: "new", ...page("NewJournal") }, //journal/new
                { path: "deleted", ...page("DeleteConfirmation") }, //journal/deleted (after deleting a journal or an entry)
                {
                  path: ":jid",
                  children: [
                    { index: true, ...page("JournalOverview") }, //journal/123
                    { path: "new-entry", ...page("NewEntry") }, //journal/123/new-entry
                    { path: "subscribe", ...page("JournalSubscribe") }, //journal/123/subscribe
                    { path: "entry/:eid", ...page("JournalEntry") } //journal/123/entry/6853
                  ]
                }
              ]
            },
            {
              path: "messages",
              ...page("Messages"), //messages
              children: [
                { path: ":uid", ...page("Chat") } //messages/john.doe
              ]
            },
            { path: "notification", ...page("Notifications") },
            {
              path: "people",
              children: [
                { index: true, ...page("Connections") },  //connections
                {
                  path: ":uid",
                  children: [
                    { index: true, ...page("ConnectionProfile") },  //connections/john.doe
                    { path: "info", ...page("ConnectionProfileInfo") } //connections/john.doe/info
                  ]
                }
              ]
            },
            {
              path: "profile",
              children: [
                { index: true, ...page("Profile") },  //profile
                { path: "info", ...page("ProfileInfo") } //profile/info
              ]
            },
            { path: "settings", ...page("Settings") },
            { path: "delete", ...page("DeleteAccount") },
            { path: "logout", ...page("Logout") },
            { path: "*", ...page("NotFound") }
          ]
        }]
      }
    ]
  }
])

// Once the first page is up, fetch the other pages in the background so later navigation doesn't wait on the network
const prefetchPages = () => {
  const run = () => Object.values(PAGES).forEach((load) => load().catch(() => {}))
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 3000 })
  else setTimeout(run, 1500)
}

const Body = () => {
  const { isLoading } = useGetLoggedInUserQuery()

  useEffect(() => { if (!isLoading) prefetchPages() }, [isLoading])

  // Preventing Auth hydration race condition
  if (isLoading) return <AppLoadingScreen />

  return <RouterProvider router={appRouter} />
}

export default Body