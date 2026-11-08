import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css';
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './homePage/HomePage.jsx';
import LoginPage from './loginPage/LoginPage.jsx';

const router= createBrowserRouter([
  {path:'/', element:<App />},
  {path:'/homePage', element:<HomePage />},
  {path:'/loginPage', element:<LoginPage />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
