import HomePage from "../pages/HomePage.jsx";
import LeaderboardPage from "../pages/LeaderboardPage.jsx";
import AdminPage from "../pages/AdminPage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";

export const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/leaderboard", element: <LeaderboardPage /> },
  { path: "/admin", element: <AdminPage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "*", element: <NotFoundPage /> },
];