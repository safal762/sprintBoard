import React from 'react'
import { SignIn } from '@clerk/react'
export function Login() {
  return (
   <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-slate-50 px-4 py-12">
  <div className="w-full max-w-md flex justify-center">
    <SignIn
      signUpUrl="/register"
      forceRedirectUrl="/dashboard"
    />
  </div>
</div>
  )
}

