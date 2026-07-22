import { useForm } from 'react-hook-form'

export default function App() {

  {/* here i'm creating the useForm
    which I'll need in order to set up
    my form, and validate fields/submit
  */}
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()


  {/** this method is called whenever
    my form is submited, and it returns
    all values from my inputs if they're ok
  */}
  const onSubmit = (data) => {
    console.log("Form data:", data)
    reset()
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700/60 backdrop-blur-sm">
        
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded-full font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          Tailwind CSS v4 + React Hook Form
        </div>

        <h1 className="text-2xl font-extrabold mb-1 text-white tracking-tight">
          Test Form
        </h1>
        <p className="text-slate-400 text-sm mb-6">
          Please fill all fields below:
        </p>

        {/** calling the handleSubmit here to get form data after clicking submit and calling "onSubmit" method above */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Full Name
            </label>

            {/** here we have the react-hook-form tricks, as using "register" I can set properties
             * to this field, for example this one is called "nome" and it's required (therefore cannot be null)
             * and when submited, if this field is null it'll trigger the "errors" and shows the error paragraph message
             * (same goes for email input and experience select below)
             */}
            <input
              type="text"
              placeholder="Ex: Mac Tonight"
              {...register("nome", { required: "Please, insert your full name." })}
              className="w-full px-3.5 py-2.5 bg-slate-900/60 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            {errors.nome && (
              <p className="text-xs text-rose-400 mt-1 font-medium">{errors.nome.message}</p>
            )}
          </div>

        
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              E-mail
            </label>
            <input
              type="email"
              placeholder="mac_tonight@email.com"
              {...register("email", {
                required: "Please, enter a valid email.",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email."
                }
              })}
              className="w-full px-3.5 py-2.5 bg-slate-900/60 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            {errors.email && (
              <p className="text-xs text-rose-400 mt-1 font-medium">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Your react experience level
            </label>
            <select
              {...register("nivel", { required: "Select your level." })}
              className="w-full px-3.5 py-2.5 bg-slate-900/60 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            >
              <option value="">Choose...</option>
              <option value="Beginner">Beginner</option>
              <option value="Mid_Level">Mid Level</option>
              <option value="The_GOAT">The GOAT</option>
            </select>
            {errors.nivel && (
              <p className="text-xs text-rose-400 mt-1 font-medium">{errors.nivel.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] cursor-pointer"
          >
            Send!
          </button>
        </form>

      </div>
    </div>
  )
}