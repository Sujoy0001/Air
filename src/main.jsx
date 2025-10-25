import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout01 from "./layout/Layout01.jsx";
import FlightResults from "./components2/FlightResults.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Booking from "./pages/Booking.jsx";
import Index from "./pages/Index.jsx";
import Layout02 from "./layout/Layout02.jsx";
import ConfirmationPage from "./pages/ConfirmationPage.jsx";
import BookedFlights from "./pages/BookedFlights.jsx";
import CancelledFlights from "./pages/CancelledFlights.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/index",
    element: <Layout01 />,
    children: [
      { path: "/index/register", element: <Register /> },
      { path: "/index/login", element: <Login /> },
    ],
  },
  {
    path: "/home",
    element: <Layout02 />,
    children: [
      { index: true, element: <Index /> },
      { path: "results", element: <FlightResults /> },
      { path: "booking", element: <Booking /> },
      { path: "confirmation", element: <ConfirmationPage /> },
      { path: "book-flights", element: <BookedFlights /> },
      { path: "cancel-flights", element: <CancelledFlights /> },
    ],
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);