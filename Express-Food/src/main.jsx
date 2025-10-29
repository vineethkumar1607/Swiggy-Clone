import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import "../src/index.css"
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import Body from './components/Body';
import RestaurantMenu from './components/RestaurantMenu';
import ShimmerUI from './components/Shimmer';
import Cart from './components/Cart';

const Grocery = lazy(() => import("./components/Grocery"))
const About = lazy(() => import("./components/About"))
const Contact = lazy(() => import("./components/Contact"))


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Body />,
      },
      {
        path: "about",
        element: < Suspense fallback={<ShimmerUI />} > <About /></Suspense>,
      },
      {
        path: "contact",
        element: <Suspense fallback={<ShimmerUI />} ><Contact /></Suspense>,
      },
      {
        path: "grocery",
        element: (<Suspense fallback={<ShimmerUI />}><Grocery /></Suspense>),
      },
      {
        path: "cart",
        element: (<Suspense fallback={<ShimmerUI />}><Cart /></Suspense>),
      },
      {
        path: "restaurants/:restaurantId",
        element: <RestaurantMenu />

      },
      {
        path: "*",
        loader: () => {
          throw new Response("Not Found", {
            status: 404,
            statusText: "Page does not exist",
          });
        },
      },

    ]
  },

]);

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = createRoot(rootElement);
root.render(
  // <React.StrictMode>
  <RouterProvider router={router} />
  // </React.StrictMode>
);