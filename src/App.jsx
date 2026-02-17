import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout/Layout'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import NotFound from './Component/NotFound/NotFound'
import Home from './Pages/Home/Home'
import { Toaster } from 'react-hot-toast'
import PostDetails from './Pages/postDetails/postDetails'
import UserContextProvider from './Context/UserContextProvider'
import '@fortawesome/fontawesome-free/css/all.min.css';
import Profile from './Component/Profile/Profile'
import EditProfile from './Component/EditProfile/EditProfile'
import ProtectedRouting from './ProtectedRouting/ProtectedRouting'
import {QueryClient,QueryClientProvider}from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
export default function App() {
  let Routes = createBrowserRouter([
    {
      path: "/", element: <Layout />, children: [
        { index: true, element: <ProtectedRouting><Home /></ProtectedRouting>  },
        { path: "postDetails/:id", element: <ProtectedRouting><PostDetails /></ProtectedRouting> },
        { path: "profile", element: <ProtectedRouting><Profile /></ProtectedRouting> },
        { path: "editProfile", element: <ProtectedRouting><EditProfile /></ProtectedRouting> },
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
        { path: "*", element: <NotFound /> },
      ]
    }
  ])
  let queryClient=new QueryClient()
  return (
    <>

    <QueryClientProvider client={queryClient}>
      <UserContextProvider>
        <RouterProvider router={Routes}></RouterProvider>
        <Toaster
          position="top-center"
          reverseOrder={false}

          toasterId="default"
          toastOptions={{
            className: '',
            duration: 5000,
            removeDelay: 1000,
            style: {
              background: '#363636',
              color: '#fff',
            },

            success: {
              duration: 3000,
              iconTheme: {
                primary: 'green',
                secondary: 'black',
              },
            },
            error: {
              duration: 3000,
              iconTheme: {
                primary: 'red',
                secondary: 'black',
              },
            }
          }}
        />
        <ReactQueryDevtools/>
      </UserContextProvider>
      </QueryClientProvider>
    </>
  )
}
