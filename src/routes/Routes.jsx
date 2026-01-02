import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Login from "../pages/Login"; // ১. ইম্পোর্ট করো
import Main from "../Layout/Main";
import SignUp from "../pages/SignUp";
import Training from "../pages/Training";
import ManageOrders from "../pages/dashboard/ManageOrders";
import Dashboard from "../Layout/Dashboard";
import MyCourses from "../pages/dashboard/MyCourses";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />, // ২. এখানে সেট করো
      },
      {
    path: "/training",
    element: <Training />,
},

      {
    path: "/signup", // ২. নতুন রাউট
    element: <SignUp />
}
    ],
  },
  // --- Admin Dashboard Routes ---
  {
    path: "dashboard",
    element: <Dashboard />, 
    children: [
      {
        path: "manage-orders",
        element: <ManageOrders />
      },
      {
    path: "my-courses", // নতুন রাউট
    element: <MyCourses />
},
      // এখানে পরে manage-users বা add-blog যোগ করা যাবে
    ]
  }
]);