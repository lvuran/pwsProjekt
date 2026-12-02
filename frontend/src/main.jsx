import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css';
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './homePage/HomePage.jsx';
import LoginPage from './loginPage/LoginPage.jsx';
import RegistrationPage from './registrationPage/RegistrationPage.jsx';
import HumanitarianRegistrationPage from './humanitarianRegistration/HumanitarianRegistration.jsx';
import PostPage from './postPage/PostPage.jsx';
import ChooseRolePage from './chooseRolePage/ChooseRolePage.jsx';
import ProfilePage from './profilePage/ProfilePage.jsx';
import ReportPage from './reportPage/Reportpage.jsx';
import UserCreation from './userCreation/UserCreation.jsx';
import LogsPage from './logsPage/LogsPage.jsx';
import NotificationPage from './notificationPage/NotificationPage.jsx';
import UserNotificationPage from './userNotificationsTable/UserNotificationsTable.jsx';
import OrganizationsPage from './organizationsPage/OrganizationsPage.jsx';
import RequestPage from './requestPage/RequestPage.jsx';
import RequestDetailsPage from './requestDetailsPage/RequestDetailsPage.jsx';
import IncomingRequestsPage from './incomingRequestsPage/IncomingRequestsPage.jsx';
import AcceptedRequestsPage from './acceptedRequestsPage/AcceptedRequestsPage.jsx';
import AllNotificationsPage from './allNotificationsPage/AllNotificationsPage.jsx';
import EditorHomePage from './editorHomePage/EditorHomePage.jsx';
import OrganizationHomePage from './organizationHomePage/OrganizationHomePage.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import EditorTypeControlPage from './editorTypeControlPage/EditorTypeControlPage.jsx';
import AdminHomePage from './adminHomePage/AdminHomePage.jsx'
import InfoProjekt from './infoProjekt/InfoProjekt.jsx';
import UserControlPage from './userControlPage/UserControlPage.jsx';
import NotificationControl from './notificationControl/NotificationControl.jsx';


const router= createBrowserRouter([
  {path:'/', element:<LoginPage />},
  {path:'/homePage', element:<HomePage />},
  {path:'/loginPage', element:<LoginPage />},
  {path:'/userRegistrationPage', element:<RegistrationPage />},
  {path:'/humanitarianRegistrationPage', element:<HumanitarianRegistrationPage />},
  {path:'/chooseRole', element:<ChooseRolePage />},
  {path:'/profilePage', element:<ProfilePage />},
  {path:'/reportPage', element:<ReportPage />},
  {path:'/reportPage/:id/edit', element:<ReportPage />},
  {path:'/posts/:id', element:<PostPage />},
  {path:'/userCreation', element:<UserCreation />},
  {path:'/logs', element:<LogsPage />},
  {path:'/notificationPage', element:<NotificationPage />},
  {path:'/myNotificationPage', element:<UserNotificationPage />},
  {path:'/notificationPage/:id/edit', element:<NotificationPage />},
  {path:'/organizationsPage', element:<OrganizationsPage />},
  {path:'/request/new/:humanitarianId', element:<RequestPage />},
  {path:'/request/:id', element:<RequestDetailsPage />},
  {path:'/requests/incoming', element:<IncomingRequestsPage />},
  {path:'/requests/accepted', element:<AcceptedRequestsPage />},
  {path:'/notifications', element:<AllNotificationsPage />},
  {path:'/homePage/editor', element:<EditorHomePage />},
  {path:'/homePage/organization', element:<OrganizationHomePage />},
  {path:'/editor/typeControl', element:<EditorTypeControlPage />},
  {path:'/homePage/admin', element:<AdminHomePage />},
  {path:'/information', element:<InfoProjekt /> },
  {path:'/userControl', element:<UserControlPage /> },
  {path: '/notificationControl', element: <NotificationControl />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
