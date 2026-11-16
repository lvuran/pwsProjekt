import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css';
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './homePage/HomePage.jsx';
import LoginPage from './loginPage/LoginPage.jsx';
import RegistrationPage from './registrationPage/RegistrationPage.jsx';
import PostPage from './postPage/PostPage.jsx';

const router= createBrowserRouter([
  {path:'/', element:<App />},
  {path:'/homePage', element:<HomePage />},
  {path:'/loginPage', element:<LoginPage />},
  {path:'/registrationPage', element:<RegistrationPage />},
  {path:'/posts/:id', element:<PostPage />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
