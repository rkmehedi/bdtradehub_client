import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Main from "../Layout/Main";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      // Baki page gulo pore add korbo (Training, Blog etc.)
      {
        path: "/login",
        element: <div>Login Page Coming Soon</div>, 
      }
    ],
  },
]);