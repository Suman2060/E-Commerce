interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, className, ...props }: InputProps) => (
  <div className="flex flex-col gap-1 w-full">
    {label && <label className="text-sm font-bold text-slate-700">{label}</label>}
    <input 
      className={`border-2 p-2 rounded-lg outline-none focus:border-indigo-600 transition ${error ? 'border-red-500' : 'border-slate-200'} ${className}`}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </div>
);