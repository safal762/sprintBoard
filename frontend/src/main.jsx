
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ClerkProvider} from "@clerk/react"
import {createBrowserRouter, Route, createRoutesFromElements, RouterProvider} from "react-router-dom"
import { Home } from './pages/Home.jsx'
import { Register } from './pages/Register.jsx'
import { Login } from './pages/Login.jsx'
import { Dashboard } from './pages/Dashboard.jsx'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import { AuthRoute } from './components/AuthRoute.jsx'
import  Workspace  from './pages/Workspace.jsx'
import { Createworkspace } from './pages/Createworkspace.jsx'

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
    <Route index element={<Home/>}/>

{/* authenticated routes */}
<Route element={<AuthRoute/>}>
    <Route path='register' element={<Register/>}/>
    <Route path='login' element={<Login/>} />
</Route>

{/* protected routes  */}
  <Route element={<ProtectedRoute/>}>
      <Route path='dashboard' element={<Dashboard/>}/>
      <Route path='workspace' element={<Workspace/>}/>
      <Route path='/create-workspace' element={<Createworkspace/>}/>
  </Route>
    </Route>
  )
)
const publishableKey=import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
createRoot(document.getElementById('root')).render(
  
    <ClerkProvider publishableKey={publishableKey}>
       <RouterProvider router={router}/>
    </ClerkProvider>
  
)
