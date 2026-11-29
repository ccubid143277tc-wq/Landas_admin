import { useState } from 'react'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <main className="grid min-h-screen min-h-[100svh] place-items-center box-border bg-[#f6f8f6] px-5 py-8 text-[#1d2922]">
      <section
        className="box-border w-[min(100%,420px)] rounded-[14px] border border-[#e8ede8] bg-white px-10 pb-[30px] pt-[38px] shadow-[0_18px_55px_rgba(31,57,39,0.08)] max-[480px]:rounded-xl max-[480px]:px-6 max-[480px]:pb-[26px] max-[480px]:pt-8"
        aria-labelledby="login-title"
      >
        <div className="mx-auto mb-[34px] flex items-center justify-center gap-3" aria-label="LANDAS Admin">
          <img className="block h-11 w-14 object-contain" src="/LANDAS%20LOGO.png" alt="" />
          <span className="text-[25px] font-extrabold leading-none tracking-[0.04em]">
            <span className="text-[#21863d]">LAN</span>
            <span className="text-[#202a23]">DAS</span>
          </span>
        </div>

        <header className="mb-7 text-center">
          <h1 id="login-title" className="m-0 text-[25px] font-bold leading-tight tracking-[-0.025em] text-[#202a23]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-[1.5] text-[#78827b]">Sign in to your admin account</p>
        </header>

        <form
          className="flex flex-col"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            window.location.assign('/dashboard')
          }}
        >
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold leading-[1.4] text-[#37433b]" htmlFor="email">
              Email address
            </label>
            <input
              className="box-border h-[46px] w-full rounded-[7px] border border-[#dce3dd] bg-white px-[13px] text-sm text-[#202a23] outline-none transition-all duration-150 placeholder:text-[#a0aaa2] focus:border-[#35894b] focus:shadow-[0_0_0_3px_rgba(53,137,75,0.12)]"
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label className="text-[13px] font-semibold leading-[1.4] text-[#37433b]" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                className="box-border h-[46px] w-full rounded-[7px] border border-[#dce3dd] bg-white py-0 pl-[13px] pr-12 text-sm text-[#202a23] outline-none transition-all duration-150 placeholder:text-[#a0aaa2] focus:border-[#35894b] focus:shadow-[0_0_0_3px_rgba(53,137,75,0.12)]"
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
              <button
                className="absolute right-[7px] top-1/2 grid size-[34px] -translate-y-1/2 place-items-center rounded-[5px] border-0 bg-transparent p-0 text-[#77847a] hover:text-[#21863d] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#35894b]"
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? (
                  <svg className="size-[19px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                    <path className="fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]" d="M9.9 5.2A10.7 10.7 0 0112 5c5.2 0 8.5 4.5 9.5 7-.4 1-1.3 2.5-2.7 3.8M6.2 6.2C3.9 7.7 2.8 10 2.5 12c.5 1.2 2.1 3.7 5.1 5.1A10.2 10.2 0 0012 18c.7 0 1.4-.1 2.1-.2" />
                  </svg>
                ) : (
                  <svg className="size-[19px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]" d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7z" />
                    <circle className="fill-none stroke-current stroke-[1.7]" cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-center gap-[9px] text-[13px] text-[#69756d]">
            <input className="m-0 size-4 accent-[#21863d]" type="checkbox" name="remember" />
            <span>Remember me</span>
          </label>

          <button
            className="mt-6 h-[47px] w-full rounded-[7px] border-0 bg-[#21863d] text-sm font-bold text-white shadow-[0_3px_8px_rgba(33,134,61,0.16)] transition-all duration-150 hover:bg-[#196f32] hover:shadow-[0_5px_12px_rgba(33,134,61,0.2)] active:translate-y-px focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[rgba(33,134,61,0.3)]"
            type="submit"
          >
            Sign in
          </button>
        </form>

        <p className="mt-[26px] text-center text-xs text-[#98a19a]">LANDAS Admin Portal</p>
      </section>
    </main>
  )
}