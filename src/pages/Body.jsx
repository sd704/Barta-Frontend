import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import SideNavbar from "../components/layout/SideNavbar"
import ProtectedRoute from "../components/layout/ProtectedRoute"
import PublicRoute from "../components/layout/PublicRoute"
import FeedTabRedirect from "../components/layout/FeedTabRedirect"
import AppLoadingScreen from "../components/layout/AppLoadingScreen"
import Auth from "./Auth"
import Messages from "./Messages"
import Chat from "./Chat"
import Notifications from "./Notifications"
import Connections from "./Connections"
import ConnectionProfile from "./ConnectionProfile"
import ConnectionProfileInfo from "./ConnectionProfileInfo"
import Profile from "./Profile"
import ProfileInfo from "./ProfileInfo"
import Logout from "./Logout"
import NotFound from "./NotFound"
import Landing from "./Landing"
import MyJournals from "./MyJournals"
import JournalOverview from "./JournalOverview"
import JournalEntry from "./JournalEntry"
import Library from "./Library"
import Feed from "./Feed"
import NewJournal from "./NewJournal"
import NewEntry from "./NewEntry"
import DeleteConfirmation from "./DeleteConfirmation"
import JournalSubscribe from "./JournalSubscribe"

const appRouter = createBrowserRouter([
  {
    // Logged-out visitors only: logged-in users are sent on to the app
    element: <PublicRoute />,
    children: [
      { index: true, element: <Landing /> }, // /
      { path: "auth", element: <Auth /> } // /auth#login, /auth#signup
    ],
  }, {
    element: <ProtectedRoute />,
    children: [
      {
        element: <SideNavbar />,
        children: [
          {
            path: "feed",
            children: [
              { index: true, element: <Feed /> }, //feed#myfeed, feed#discover
              { path: ":tab", element: <FeedTabRedirect /> } //old links: feed/discover -> feed#discover
            ]
          },
          { path: "library", element: <Library /> }, //library
          {
            path: "journal",
            children: [
              { index: true, element: <MyJournals /> }, //journal
              { path: "new", element: <NewJournal /> }, //journal/new
              { path: "deleted", element: <DeleteConfirmation /> }, //journal/deleted (after deleting a journal or an entry)
              {
                path: ":jid",
                children: [
                  { index: true, element: <JournalOverview /> }, //journal/123
                  { path: "new-entry", element: <NewEntry /> }, //journal/123/new-entry
                  { path: "subscribe", element: <JournalSubscribe /> }, //journal/123/subscribe
                  { path: "entry/:eid", element: <JournalEntry /> } //journal/123/entry/6853
                ]
              }
            ]
          },
          {
            path: "messages",
            element: <Messages />, //messages
            children: [
              { path: ":uid", element: <Chat /> } //messages/john.doe
            ]
          },
          { path: "notification", element: <Notifications /> },
          {
            path: "people",
            children: [
              { index: true, element: <Connections /> },  //connections
              {
                path: ":uid",
                children: [
                  { index: true, element: <ConnectionProfile /> },  //connections/john.doe
                  { path: "info", element: <ConnectionProfileInfo /> } //connections/john.doe/info
                ]
              }
            ]
          },
          {
            path: "profile",
            children: [
              { index: true, element: <Profile /> },  //profile
              { path: "info", element: <ProfileInfo /> } //profile/info
            ]
          },
          { path: "logout", element: <Logout /> },
          { path: "*", element: <NotFound /> }
        ]
      }
    ]
  }
])

const Body = () => {
  const { isLoading } = useGetLoggedInUserQuery()

  // Preventing Auth hydration race condition
  if (isLoading) return <AppLoadingScreen />

  return <RouterProvider router={appRouter} />
}

export default Body