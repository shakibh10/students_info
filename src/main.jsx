import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Students from './Students.jsx';
import Update from './Update.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
  },
  {
    path: "/students",
    element: <Students></Students>,
    loader: ()=>fetch('http://localhost:5000/students')
  },
  {
    path: "/update/:id",
    element: <Update></Update>,
    loader: ({params})=>fetch(`http://localhost:5000/students/${params.id}`)
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
