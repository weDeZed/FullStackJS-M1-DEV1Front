// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import Login from './pages/Login';
import Register from './pages/Register';
import Contacts from './pages/Contacts';
import Users from './pages/Users';
import ProtectedRoute from './components/ProtectedRoute';

const router = createBrowserRouter([
  { path: '/', element: <Login /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    element: <ProtectedRoute />, // tout ce qui suit requiert d'être connecté
    children: [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <Contacts /> },
          { path: 'contacts', element: <Contacts /> },
          { path: 'users', element: <Users /> },
        ],
      },
    ],
  },
  { path: '*', element: <p>404 — Oups</p> },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
