
export  function Button({
    children,
    type="submit",
    ...props
}) {
  return (
   <div className="inline-flex">
  <button
    type={type}
    {...props}
    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {children}
  </button>
</div>
  )
}
