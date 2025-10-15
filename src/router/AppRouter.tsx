import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../pages/home/home";
import Login from "../pages/login/login";
import Products from "../pages/products/Products";
import Product from "../pages/product/Product";
import Users from "../pages/users/Users";
import User from "../pages/user/User";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/users", element: <Users /> },
      { path: "/users/:id", element: <User /> },
      { path: "/products", element: <Products /> },
      { path: "/products/:id", element: <Product /> },
    ],
  },
  { path: "/login", element: <Login /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
