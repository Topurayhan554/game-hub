import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../components/Home";
import Games from "../pages/Games";
import About from "../pages/About";
import Login from "../pages/LoginRegister/Login";
import Register from "../pages/LoginRegister/Register";
import MyProfile from "../pages/MyProfile";
import GameDetails from "../pages/GameDetails";
import NotFound from "../pages/NotFound";
import NotFoundForId from "../pages/NotFoundForId";
import PrivateRouter from "../PrivateRoutes/PrivateRouter";
import ForgetPassword from "../pages/ForgetPassword";
import TopRated from "../pages/TopRated/TopRated";
import ContactSection from "../pages/ContactSection/ContactSection";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    hydrateFallbackElement: <NotFound />,
    children: [
      {
        index: true,
        loader: () => fetch("/games.json"),
        element: <Home />,
      },
      {
        path: "/games",
        loader: () => fetch("/games.json"),
        element: (
          <PrivateRouter>
            <Games />
          </PrivateRouter>
        ),
      },
      {
        path: "/top-rated",
        loader: () => fetch("/games.json"),
        element: <TopRated />,
      },

      {
        path: "/games/:id",
        loader: () => fetch("/games.json"),
        element: (
          <PrivateRouter>
            <GameDetails />
          </PrivateRouter>
        ),
        errorElement: <NotFoundForId />,
      },
      {
        path: "/about",
        element: (
          <PrivateRouter>
            <About />
          </PrivateRouter>
        ),
      },
      {
        path: "/contact-section",
        element: (
          <PrivateRouter>
            <ContactSection />
          </PrivateRouter>
        ),
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile",
        element: <MyProfile />,
      },
      {
        path: "/forgetpassword",
        element: <ForgetPassword />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
