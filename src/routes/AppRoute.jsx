import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Home from "../pages/Home/Home";
import SignUp from "../pages/Auth/SignUp";
import AuthPage from "../pages/Auth/AuthPage";
import SignIn from "../pages/Auth/SignIn";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
        {
            index: true,
            Component: Home,
        }
    ],
  },
  {
    path:"/auth",
    Component: AuthPage,
    children:[
        {
            path: "/auth/sign-up",
            Component: SignUp
        },
        {
            path: "/auth/sign-in",
            Component: SignIn
        }
    ]
  }
]);
