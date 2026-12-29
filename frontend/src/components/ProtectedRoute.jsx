import { Outlet,useNavigate } from "react-router-dom"
import { useAuth } from "@clerk/react"
export function ProtectedRoute() {
    const {isLoaded,isSignedIn}=useAuth()
    if(!isLoaded){
        return (
            <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-3 bg-slate-50 px-4">
  <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600" />
  <p className="text-sm font-medium text-slate-500">Loading...</p>
</div>
        )
    }
    if(!isSignedIn){
     useNavigate("/login")
    }
  return (
  <Outlet/>
  )
}
