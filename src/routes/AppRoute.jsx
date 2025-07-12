import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Home from "../pages/Home/Home";
import SignUp from "../pages/Auth/SignUp";
import AuthPage from "../pages/Auth/AuthPage";
import SignIn from "../pages/Auth/SignIn";
import ShareTipPage from "../pages/ShareAndUpdateTip/ShareTipPage";
import ShareTip from "../pages/ShareAndUpdateTip/ShareTip";
import ExploreGardeners from "../pages/ExploreGardeners/ExploreGardeners";
import PrivateRoute from "./PrivateRoute";
import LoadingSpinner from "../utils/LoadingSpinner";
import BrowseTips from "../pages/BrowseTips/BrowseTips";
import TipDetails from "../pages/TipDetails/TipDetails";
import MyTips from "../pages/MyTips/MyTips";
import UpdateTip from "../pages/ShareAndUpdateTip/UpdateTip";
import ErrorPage from "../pages/ErrorPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: RootLayout,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          fallbackElement: <LoadingSpinner />,

          Component: Home,
        },
        {
          path: "/my-tips",
          element: (
            <PrivateRoute>
              <MyTips />
            </PrivateRoute>
          ),
        },
        {
          path: "/explore-gardeners",
          loader: async () => {
            const res = await fetch(
              "https://plantory-server.vercel.app/gardeners"
            );
            if (!res.ok) throw new Error("Faild to load Gardeners!");
            return await res.json();
          },
          Component: ExploreGardeners,
        },
        {
          path: "/browse-tips",
          loader: async () => {
            const res = await fetch(
              "https://plantory-server.vercel.app/browse-garden-tips"
            );
            if (!res.ok) throw new Error("Faild to load Tips!");
            return await res.json();
          },
          hydrateFallback: LoadingSpinner,
          Component: BrowseTips,
        },
        {
          path: "/tip-details/:id",
          loader: async ({ params }) => {
            const res = await fetch(
              `https://plantory-server.vercel.app/tip-details/${params.id}`
            );
            if (!res.ok) throw new Error("Faild to load Tip Details");
            return await res.json();
          },
          element: (
            <PrivateRoute>
              <TipDetails />
            </PrivateRoute>
          ),
        },
        {
          path: "/sign-up",
          Component: SignUp,
        },
        {
          path: "/sign-in",
          Component: SignIn,
        },
      ],
    },
    {
      path: "/tip",
      element: (
        <PrivateRoute>
          <ShareTipPage />
        </PrivateRoute>
      ),
      children: [
        { path: "/tip/share", Component: ShareTip },
        {
          path: "/tip/update/:id",
          loader: async ({ params }) => {
            const res = await fetch(
              `https://plantory-server.vercel.app/tip-details/${params.id}`
            );
            if (!res.ok) throw new Error("Faild to load the data for update!");
            return await res.json();
          },
          Component: UpdateTip,
        },
      ],
    },
  ],
  {
    fallbackElement: <LoadingSpinner />,
  }
);
