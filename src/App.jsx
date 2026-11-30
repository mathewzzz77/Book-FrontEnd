import { useEffect, useState, useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
// user
import Home from './User/pages/Home'
import Contact from './User/pages/Contact'

import Preloader from './Components/Preloader'
import Books from './User/pages/Books'
import View from './User/pages/View'
import Profile from './User/pages/Profile'

//Admin
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminResources from './Admin/Pages/AdminResources'
import AdminSettings from './Admin/Pages/AdminSettings'

//guest users
import Auth from './Pages/Auth'

import PaymentSuccess from './User/pages/PaymentSuccess'
import PaymentError from './User/pages/PaymentError'
import { routeGuardContext } from './ContextAPI/RouteGuard'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [role] = useContext(routeGuardContext)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsLoading(false)
    }, 5000)

    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <>
      <Routes>
        <Route path='/' element={isLoading ? <Preloader /> : <Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister/>} />

{
       role=="user" && <>
       <Route path='/profile/:id' element={<Profile/>} />
        <Route path='/books/:id' element={<View/>} />
        <Route path='/payment-success' element={<PaymentSuccess/>} />
        <Route path='/payment-failed' element={<PaymentError/>} />
        </>
        }


       {
       role=="admin" && <> 
        <Route path='/admin/dashboard' element={isLoading ? <Preloader /> : <AdminDashboard />} />
        <Route path='/admin/resources' element={<AdminResources/>} />
        <Route path='/admin/settings' element={<AdminSettings/>} />
        </>
        }

      </Routes>
      
    </>
  )
}

export default App
