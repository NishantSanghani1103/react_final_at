import { createBrowserRouter } from "react-router-dom";
import ManinLayouts from "../layouts/ManinLayouts";
import HomePage from "../features/home/pages/HomePage";
import Products from "../features/products/pages/Products";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <ManinLayouts/>,
        children: [
            {
                path:"/",
                element: <HomePage />
            },
            {
                path: "/products",
                element: <Products />
            }
        ]
    }
])