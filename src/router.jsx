
import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

import VerifyEmail from './components/VerifyEmail';
import Layout from './components/Layout';
import SignUp from './components/SignUp';
import Login from './components/Login';
import DriverUI from './components/DriverUI';
import AdminUI from './components/AdminUI';
import Form from './components/Form';
import PasswordReset from './components/PasswordReset';
import CreateNewPassword from './components/CreateNewPassword';
import Error from './components/Error';
import ProtectedRoute from './components/ProtectedRoute';

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Login />
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        path: 'signup',
        element: <SignUp />
      },

      // Driver routes
      {
        element: <ProtectedRoute role="driver" />,
        children: [
          {
            path: 'driverui',
            element: <DriverUI />
          },
          {
            path: 'driverui/create-pod',
            element: <Form />
          }
        ]
      },

      // Admin routes
      {
        element: <ProtectedRoute role="admin" />,
        children: [
          {
            path: 'adminui',
            element: <AdminUI />
          }
        ]
      },

      // Public routes
      {
        path: 'forgotpassword',
        element: <PasswordReset />
      },
      {
        path: 'resetpassword/:token',
        element: <CreateNewPassword />
      },
      {
        path: 'verifyemail/:token',
        element: <VerifyEmail />
      },
      {
        path: '*',
        element: <Error />
      }
    ]
  }
]);

export default appRouter;
