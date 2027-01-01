import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom"; // or your router's Link
import { axiosImplementation } from "../axiosImplementation";


export default function Workspaces() {
  const [workspaces,setWorkspaces] = useState([]);

  useEffect(()=>{
    ;(async()=>{
      try {
        const response = await axiosImplementation.get("/workspace/get-allworkspaces")
        console.log(response.data.data)
        setWorkspaces(response.data.data)
      } catch (error) {
        console.log("workspace::error",error.response?.data?.message || error.message)
      }
    })()

    console.log(typeof workspaces)
  },[])
  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Workspaces
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Select a workspace to manage your boards, sprints, and tasks.
            </p>
          </div>

         <Link to="/create-workspace">
             <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <span>+</span>
            <span>New Workspace</span>
          </button>
         </Link>
        </div>

        {/* Workspaces Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workspaces && (
            workspaces.map((ws) => (
            <Link
              key={ws.id}
              to={`/workspace/${ws.id}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 shrink-0 rounded-full ${ws.color}`}
                    />
                    <div
  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold text-white`}
  style={{
    backgroundColor:ws.color
  }}
>
  {ws.initials}
</div>
                    <h2 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-indigo-600">
                      {ws.workspace}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {new Date(ws.updatedAt).toLocaleTimeString()}
                  </span>
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                  {ws.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <span>{ws.boards} boards</span>
                <span>{ws.members} members</span>
              </div>
            </Link>
          ))
          )}

        </div>
      </div>
    </main>
  );
}