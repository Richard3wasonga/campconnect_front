import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import ErrorPage from "./pages/ErrorPage";
import Layout from "./components/Layout";
import Splash from "./pages/Splash";
import Login from "./pages/Login";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Splash />},
        { path: 'auth', element: <Login /> },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
