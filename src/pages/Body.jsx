import { createBrowserRouter, RouterProvider, Navigate, useParams } from "react-router-dom"
import { useGetLoggedInUserQuery } from "../redux/api/userApi"
import SideNavbar from "../components/SideNavbar"
import ProtectedRoute from "../components/ProtectedRoute"
import PublicRoute from "../components/PublicRoute"
import Login from "./Login"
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
import JournalFeed from "./JournalFeed"
import JournalOverview from "./JournalOverview"
import JournalEntry from "./JournalEntry"
import JournalLibrary from "./JournalLibrary"
import FollowingFeed from "./FollowingFeed"
import NewJourney from "./NewJourney"
import NewEntry from "./NewEntry"
import DeleteConfirmation from "./DeleteConfirmation"
import JourneySubscribe from "./JourneySubscribe"
import LoadingDots from "../components/LoadingDots"

// Feed tabs used to be paths (/feed/discover), they are hashes now (/feed#discover)
const FeedTabRedirect = () => {
  const { tab } = useParams()
  return <Navigate to={{ pathname: "/feed", hash: `#${tab}` }} replace />
}

const appRouter = createBrowserRouter([
  {
    // Logged-out visitors only: logged-in users are sent on to the app
    element: <PublicRoute />,
    children: [
      { index: true, element: <Landing /> }, // /
      { path: "auth", element: <Login /> } // /auth#login, /auth#signup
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
              { index: true, element: <FollowingFeed /> }, //feed#myfeed, feed#discover
              { path: ":tab", element: <FeedTabRedirect /> } //old links: feed/discover -> feed#discover
            ]
          },
          { path: "library", element: <JournalLibrary /> }, //library
          {
            path: "journal",
            children: [
              { index: true, element: <JournalFeed /> }, //journal
              { path: "new", element: <NewJourney /> }, //journal/new
              { path: "deleted", element: <DeleteConfirmation /> }, //journal/deleted (after deleting a journal or an entry)
              {
                path: ":jid",
                children: [
                  { index: true, element: <JournalOverview /> }, //journal/123
                  { path: "new-entry", element: <NewEntry /> }, //journal/123/new-entry
                  { path: "subscribe", element: <JourneySubscribe /> }, //journal/123/subscribe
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

  let content = null

  if (isLoading) {
    // Preventing Auth hydration race condition
    content = <div
      className='h-screen w-screen bg-zinc-200'
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)`,
        backgroundSize: '20px 20px'
      }}
    >
      <LoadingDots />
    </div>
  } else {
    content = <RouterProvider router={appRouter} />
  }

  return content
}

export default Body