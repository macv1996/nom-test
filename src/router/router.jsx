import { LoginPage } from "../pages/loginPage/LoginPage";
import { HomePage } from "../pages/homePage/HomePage";
import { DownloadPage } from "../pages/downloadPage/DownloadPage";
import { UploadPage } from "../pages/uploadPage/UploadPage";
import { NotFoundPage } from "../pages/notFoundPage/NotFoundPage";
import { ProfilePage } from "../pages/profilePage/ProfilePage";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { PrivateRoute } from "../components/PrivateRoute";

export const menuRoutes = [
  {
    path: "profile",
    icon: "profile",
    title: "Profile",
    description: "Go to profile",
    private: true,
    element: <ProfilePage />,
  },
  {
   path: "download",
    icon: "download",
    title: "Download",
    description: "Go to download",
    private: true,
    element: <DownloadPage />,
  },
  {
   path: "upload",
    icon: "upload",
    title: "Upload",
    description: "Go to upload",
    private: true,
    element: <UploadPage />,
  },  
];

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute requireAuth={false} redirectTo="/home/"> <LoginPage /> </PrivateRoute>,
    children: [],
  },
  {
    path: "/home",
    element:  <PrivateRoute requireAuth={true} redirectTo="/"><HomePage /></PrivateRoute>,
    children: [
      ...menuRoutes.map(route => ({
        path: route.path,
        element: route.element,
        children: route.children || [], 
      })),
      {
        path: "",
        element: <Navigate to="profile" replace />,
      }
    ],
  },
  {
    path: "/*",
    element: <NotFoundPage />,
    children: [],
  },
]);
