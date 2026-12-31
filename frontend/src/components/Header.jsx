import { Show, useClerk } from "@clerk/react";
import React from "react";
import { Link, NavLink } from "react-router-dom";
export function Header() {
  const { signOut } = useClerk();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <h1 className="text-lg font-semibold tracking-tight text-slate-900 capitalize">
          sprintboard
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            to="/"
            className="rounded-md px-3 py-1.5 text-sm font-medium capitalize text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            home
          </Link>

          <Show when="signed-out">
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-md px-3 py-1.5 text-sm font-medium capitalize text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-indigo-600 px-3.5 py-1.5 text-sm font-medium capitalize text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                register
              </Link>
            </div>
          </Show>

          <Show when="signed-in">
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                Dashboard
              </Link>

              <Link
                to="/workspace"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
              Workspace
              </Link>

              <button
                onClick={() => {
                  signOut({
                    redirectUrl: "/login",
                  });
                }}
                className="cursor-pointer rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-red-600"
              >
                Logout
              </button>
            </div>
          </Show>
        </nav>
      </div>
    </header>
  );
}
