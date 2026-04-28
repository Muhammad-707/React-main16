
import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Blog from './pages/Blog'
import About from './pages/about'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Layot from './pages/Layot'

export default function App() {
  let route = createBrowserRouter([
    {
      path: "/",
      element: <Layot />,
      children: [
        {
          path: "/About",
          element: <About />,
        },
        {
          path: "/Contact",
          element: <Contact />,
        },
        {
          index: true,
          element: <Home />,
        }
      ]
    }
  ])
  return (
    <RouterProvider router={route} />
  )
}
