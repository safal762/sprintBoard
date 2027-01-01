
import { Inputfeild } from '../components/Inputfeild'
import {useForm} from "react-hook-form"
import { Button } from '../components/Button'
import { axiosImplementation } from '../axiosImplementation'
import {useNavigate} from "react-router-dom"
export  function Createworkspace() {
    const {register,handleSubmit,formState:{errors}}=useForm()
    const navigate=useNavigate()
    const createWorkspace=async(data)=>{
      try {
          const response=await axiosImplementation.post("/workspace/create-workspace",data)
        navigate("/workspace",{
          state:response.data
        })
      } catch (error) {
        console.log("createWorkspace::error",error.response?.data?.message || error.message)
      }
          
    }
  return (
  <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-slate-50 px-4 py-12">
  <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
    <form onSubmit={handleSubmit(createWorkspace)} className="space-y-4">
      <div className="space-y-3">
        <Inputfeild
          label="Workspace Name"
          placeholder="Enter workspace name"
          {...register("workspace", {
            required: "workspace name is required",
          })}
        />

        {errors?.workspace && (
          <p className="text-xs font-medium text-red-600">
            {errors.workspace.message}
          </p>
        )}
      </div>

      <div className="flex justify-end pt-1">
        <Button type="submit" className="w-full sm:w-auto">
          create workspace
        </Button>
      </div>
    </form>
  </div>
</div>
  )
}
