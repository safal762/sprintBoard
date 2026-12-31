
import { Inputfeild } from '../components/Inputfeild'
import {useForm} from "react-hook-form"
import { Button } from '../components/Button'
export  function Createworkspace() {
    const {register,handleSubmit,formState:{errors}}=useForm()

    const createWorkspace=async(data)=>{
        console.log(data)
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
            pattern: {
              value: /^\s*\S+(?:\s+\S+){2,49}\s*$/,
              message: "Workspace name must be between 3 and 50 words",
            },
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
