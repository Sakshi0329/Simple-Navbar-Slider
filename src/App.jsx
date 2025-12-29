import React, { useState } from 'react'
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import { RoutersLayout } from './Components/RoutersLayout'
import { Home } from './Pages/Home'
import { About } from './Pages/About'
import { Contact } from './Pages/Contact'
import { Services } from './Pages/Services'
import { Images } from './Pages/Images'
import { Profile } from './Pages/Profile'
import { Register } from './Pages/Register'
import { Login } from './Pages/Login';

 export const App = () => {
    const [user, setUser] = useState(null);
    const[registeredUser,setRegisteredUser]=useState(null);
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RoutersLayout/>}>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/Images' element={<Images/>}/>
         <Route
          path="register"
          element={
            !user ? (
              <Register setRegisteredUser={setRegisteredUser}  setUser={setUser}/>
            ) : (
              <Navigate to="/profile" />
            )
          }
        />
        <Route
          path="login"
          element={
            !user ? (
              <Login registeredUser={registeredUser} setUser={setUser} />
            ) : (
              <Navigate to="/profile" />
            )
          }
        />
        <Route
          path="profile"
          element={
            user ? (
              <Profile user={user} setUser={setUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Route>
    )
  );

    
  return (
    <div>
      <RouterProvider router={router}/>
      
    </div>
  )
}