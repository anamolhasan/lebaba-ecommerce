import { createBrowserRouter } from "react-router";
import App from '../App'
import Home from "../pages/Home/Home";
import ShopPage from "../pages/shop/ShopPage";
import Login from "../pages/authentication/Login";
import Register from "../pages/authentication/Register";
import ErrorPage from "../pages/error/ErrorPage";
import CategoryPage from "../pages/category/CategoryPage";
import Blogs from "../pages/blogs/Blogs";
import Contact from "../pages/contact/Contact";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children:[
        {
            index:true,
            element: <Home />
        },
        {
            path:'shop-page',
            element: <ShopPage />
        },
        {
          path:'/categories/:categoryName',
          element: <CategoryPage />
        },
        {
          path:'blog-page',
          element: <Blogs />
        },
        {
          path:'contact-page',
          element: <Contact />
        }
    ]
  },
  {
    path:'/login',
    element: <Login />
  },
  {
    path:'/register',
    element: <Register />
  }
]);

export default router