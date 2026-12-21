import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './Components/Homepage/App.jsx'
import Error404 from './Components/404/404.jsx'
import './Components/Shared/index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "./Components/Shared/i18n.js"; // Assuming you have the i18n configuration in a separate file
import Login from './Components/Loginpage/Login.jsx';
import Register from './Components/Registerpage/Register.jsx';

const router = createBrowserRouter([
  {
    path: "*",
    element: <Error404 />,
  },
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>
  </React.StrictMode>
);
