import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Home from "../pages/Home/Home";
import SignUp from "../pages/Auth/SignUp";
import AuthPage from "../pages/Auth/AuthPage";
import SignIn from "../pages/Auth/SignIn";
import ShareTipPage from "../pages/ShareTip/ShareTipPage";
import ShareTip from "../pages/ShareTip/ShareTip";
import ExploreGardeners from "../pages/ExploreGardeners/ExploreGardeners";
import PrivateRoute from "./PrivateRoute";
import LoadingSpinner from "../utils/LoadingSpinner";
import BrowseTips from "../pages/BrowseTips/BrowseTips";
import TipDetails from "../pages/TipDetails/TipDetails";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: RootLayout,
      children: [
        {
          index: true,
          Component: Home,
        },
        {
          path: "/my-tips",
          element: (
            <PrivateRoute>
              <div className="h-full text-5xl text-center flex justify-center items-center"> My tips shown here...</div>
            </PrivateRoute>
          ),
        },
        {
          path: "/explore-gardeners",
          loader: async () => {
            const res = await fetch("http://localhost:4000/gardeners");
            if (!res.ok) throw new Error("Faild to load Gardeners!");
            return await res.json();
          },
          Component: ExploreGardeners,
        },
        {
          path: "/browse-tips",
          loader: async() =>{
            const res = await fetch("http://localhost:4000/browse-garden-tips");
            if(!res.ok) throw new Error("Faild to load Tips!");
            return await res.json();
          },
          Component: BrowseTips,
        },
        {
            path: "/tip-details/:id",
            loader: async ({params}) =>{
                const res = await fetch(`http://localhost:4000/tip-details/${params.id}`);
                if(!res.ok) throw new Error("Faild to load Tip Details");
                return await res.json();
            },
            element: <PrivateRoute>
                <TipDetails/>
            </PrivateRoute>
        }
      ],
    },
    {
      path: "/auth",
      Component: AuthPage,
      children: [
        {
          path: "/auth/sign-up",
          Component: SignUp,
        },
        {
          path: "/auth/sign-in",
          Component: SignIn,
        },
      ],
    },
    {
      path: "/share-tip",
      element: (
        <PrivateRoute>
          <ShareTipPage />
        </PrivateRoute>
      ),
      children: [{ index: true, Component: ShareTip }],
    },
  ],
  {
    fallbackElement: <LoadingSpinner />,
  }
);
