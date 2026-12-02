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
import ProtectedRoute from './context/ProtectedRoute.jsx';


const router= createBrowserRouter([
  {path:'/', element:<LoginPage />},
  {path:'/homePage', element:<HomePage />},
  {path:'/loginPage', element:<LoginPage />},
  {path:'/userRegistrationPage', element:<RegistrationPage />},
  {path:'/humanitarianRegistrationPage', element:<HumanitarianRegistrationPage />},
  {path:'/chooseRole', element:<ChooseRolePage />},
  {path:'/profilePage', element:<ProtectedRoute><ProfilePage /></ProtectedRoute>},
  {path:'/reportPage', element:<ProtectedRoute roles={["ROLE_USER"]}><ReportPage /></ProtectedRoute>},
  {path:'/reportPage/:id/edit', element:<ReportPage />},
  {path:'/posts/:id', element:<PostPage />},
  {path:'/userCreation', element:<ProtectedRoute roles={["ROLE_ADMIN"]}><UserCreation /></ProtectedRoute>},
  {path:'/logs', element:<ProtectedRoute roles={["ROLE_ADMIN"]}><LogsPage /></ProtectedRoute>},
  {path:'/notificationPage', element:<ProtectedRoute roles={["ROLE_EDITOR", "ROLE_ADMIN"]}><NotificationPage /></ProtectedRoute>},
  {path:'/myNotificationPage', element:<ProtectedRoute roles={["ROLE_EDITOR"]}><UserNotificationPage /></ProtectedRoute>},
  {path:'/notificationPage/:id/edit', element:<ProtectedRoute roles={["ROLE_EDITOR", "ROLE_ADMIN"]}><NotificationPage /></ProtectedRoute>},
  {path:'/organizationsPage', element:<ProtectedRoute roles={["ROLE_USER"]}><OrganizationsPage /></ProtectedRoute>},
  {path:'/request/new/:humanitarianId', element:<ProtectedRoute roles={["ROLE_USER"]}><RequestPage /></ProtectedRoute>},
  {path:'/request/:id', element:<ProtectedRoute><RequestDetailsPage /></ProtectedRoute>},
  {path:'/requests/incoming', element:<ProtectedRoute roles={["ROLE_HUMANITARIAN"]} requireApproved={true}><IncomingRequestsPage /></ProtectedRoute>},
  {path:'/requests/accepted', element:<ProtectedRoute roles={["ROLE_HUMANITARIAN"]} requireApproved={true}><AcceptedRequestsPage /></ProtectedRoute>},
  {path:'/notifications', element:<AllNotificationsPage />},
  {path:'/homePage/editor', element:<ProtectedRoute roles={["ROLE_EDITOR"]}><EditorHomePage /></ProtectedRoute>},
  {path:'/homePage/organization', element:<ProtectedRoute roles={["ROLE_HUMANITARIAN"]} requireApproved={true}><OrganizationHomePage /></ProtectedRoute>},
  {path:'/editor/typeControl', element:<ProtectedRoute roles={["ROLE_EDITOR"]}><EditorTypeControlPage /></ProtectedRoute>},
  {path:'/homePage/admin', element:<ProtectedRoute roles={["ROLE_ADMIN"]}><AdminHomePage /></ProtectedRoute>},
  {path:'/information', element:<InfoProjekt /> },
  {path:'/userControl', element:<ProtectedRoute roles={["ROLE_ADMIN"]}><UserControlPage /></ProtectedRoute> },
  {path: '/notificationControl', element: <ProtectedRoute roles={["ROLE_ADMIN"]}><NotificationControl /></ProtectedRoute> }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
