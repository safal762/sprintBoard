export function Inputfeild({
  id,
  label,
  type = "text",
  placeholder,
  ref,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
  <label
    htmlFor={id}
    className="text-sm font-medium text-slate-700"
  >
    {label}
  </label>
  <input
    type={type}
    placeholder={placeholder}
    {...props}
    ref={ref}
    id={id}
    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
  />
</div>
  );
}
