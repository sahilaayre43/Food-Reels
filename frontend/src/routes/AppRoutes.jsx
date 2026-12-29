import { Link, Route, Routes, useLocation } from 'react-router-dom'

function Brand() {
  return (
    <Link to="/user/login" className="flex items-center gap-2.5 text-stone-950 dark:text-stone-50" aria-label="Bite home">
      <span className="grid size-9 place-items-center rounded-xl bg-orange-500 text-white">
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true"><path d="M5 12.5c0-4.1 3.1-7 7-7s7 2.9 7 7v4H5v-4Z" stroke="currentColor" strokeWidth="1.8"/><path d="M8 4.5v2M12 3v2M16 4.5v2M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
      </span>
      <span className="text-lg font-semibold tracking-tight">bite<span className="text-orange-500">.</span></span>
    </Link>
  )
}

function Field({ label, type = 'text', placeholder, autoComplete }) {
  return <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">{label}<input type={type} placeholder={placeholder} autoComplete={autoComplete} className="mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-3.5 text-[15px] font-normal text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500" /></label>
}

function AuthPage({ role, mode }) {
  const location = useLocation()
  const isPartner = role === 'food-partner'
  const isRegister = mode === 'register'
  const roleLabel = isPartner ? 'food partner' : 'food lover'
  const title = isRegister ? (isPartner ? 'Bring your menu to life.' : 'Good food finds you.') : 'Welcome back.'
  const subtitle = isRegister
    ? (isPartner ? 'Create your partner account and share what makes your kitchen special.' : 'Create an account to save the spots and dishes you love.')
    : 'Sign in to pick up right where you left off.'
  const base = isPartner ? '/food-partner' : '/user'

  return <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-stone-950 dark:text-stone-100">
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10"><Brand /><div className="text-sm text-stone-500 dark:text-stone-400">{isRegister ? 'Already have an account?' : 'New to bite?'} <Link className="ml-1 font-semibold text-stone-900 underline decoration-orange-400 decoration-2 underline-offset-4 hover:text-orange-600 dark:text-stone-100" to={`${base}/${isRegister ? 'login' : 'register'}`}>{isRegister ? 'Sign in' : 'Create account'}</Link></div></header>
    <div className="mx-auto grid min-h-[calc(100svh-89px)] w-full max-w-6xl items-center gap-12 px-6 pb-12 pt-4 sm:px-10 lg:grid-cols-[1fr_460px] lg:gap-20 lg:pb-20">
      <section className="hidden max-w-lg lg:block"><div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-300"><span className="size-1.5 rounded-full bg-orange-500" />A little more delicious</div><h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-stone-950 dark:text-white">{title}</h1><p className="mt-5 max-w-md text-lg leading-8 text-stone-500 dark:text-stone-400">{subtitle}</p><div className="mt-12 flex items-center gap-4"><div className="flex -space-x-2"><span className="grid size-9 place-items-center rounded-full border-2 border-[#faf9f6] bg-amber-200 text-xs dark:border-stone-950">🥑</span><span className="grid size-9 place-items-center rounded-full border-2 border-[#faf9f6] bg-rose-200 text-xs dark:border-stone-950">🍓</span><span className="grid size-9 place-items-center rounded-full border-2 border-[#faf9f6] bg-lime-200 text-xs dark:border-stone-950">🥬</span></div><p className="text-sm text-stone-500 dark:text-stone-400">A fresh way to find your next favorite.</p></div></section>
      <section className="mx-auto w-full max-w-[440px] rounded-3xl border border-stone-200/80 bg-white p-6 shadow-[0_24px_80px_-48px_rgba(28,25,23,0.24)] sm:p-9 dark:border-stone-800 dark:bg-stone-900 dark:shadow-black/30">
        <div className="mb-7 lg:hidden"><h1 className="text-3xl font-semibold tracking-tight text-stone-950 dark:text-white">{title}</h1><p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">{subtitle}</p></div>
        <div className="mb-7 hidden lg:block"><p className="text-sm font-medium capitalize text-orange-600 dark:text-orange-400">{roleLabel} account</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 dark:text-white">{isRegister ? 'Create your account' : 'Sign in'}</h2><p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">{isRegister ? 'It only takes a moment.' : 'Enter your details below.'}</p></div>
        <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
          {isRegister && <Field label={isPartner ? 'Restaurant name' : 'Your name'} placeholder={isPartner ? 'e.g. Sunday Kitchen' : 'Your name'} autoComplete="name" />}
          <Field label="Email address" type="email" placeholder="you@example.com" autoComplete="email" />
          <Field label="Password" type="password" placeholder="At least 8 characters" autoComplete={isRegister ? 'new-password' : 'current-password'} />
          {isPartner && isRegister && <Field label="Restaurant address" placeholder="Street, city, postcode" autoComplete="street-address" />}
          {!isRegister && <div className="flex justify-end"><a href="#forgot-password" className="text-sm font-medium text-orange-600 hover:text-orange-700 dark:text-orange-400">Forgot password?</a></div>}
          <button type="button" className="mt-2 h-12 w-full rounded-xl bg-orange-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">{isRegister ? 'Create account' : 'Sign in'}<span aria-hidden="true" className="ml-2">→</span></button>
        </form>
        <div className="my-6 flex items-center gap-3 text-xs text-stone-400"><span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />OR<span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" /></div>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-stone-100 p-1 dark:bg-stone-800"><Link to={location.pathname.replace('/food-partner', '/user')} className={`rounded-lg px-3 py-2.5 text-center text-xs font-semibold transition sm:text-sm ${!isPartner ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-700 dark:text-white' : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white'}`}>Food lover</Link><Link to={location.pathname.replace('/user', '/food-partner')} className={`rounded-lg px-3 py-2.5 text-center text-xs font-semibold transition sm:text-sm ${isPartner ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-700 dark:text-white' : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white'}`}>Food partner</Link></div>
        <p className="mt-5 text-center text-xs leading-5 text-stone-400">By continuing, you agree to our <a href="#terms" className="underline underline-offset-2 hover:text-stone-600 dark:hover:text-stone-300">Terms</a> and <a href="#privacy" className="underline underline-offset-2 hover:text-stone-600 dark:hover:text-stone-300">Privacy Policy</a>.</p>
      </section>
    </div>
    <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pb-6 text-xs text-stone-400 sm:px-10"><span>© 2026 bite</span><span>Made for the love of food</span></footer>
  </main>
}

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<AuthPage role="user" mode="login" />} />
    <Route path="/user/register" element={<AuthPage role="user" mode="register" />} />
    <Route path="/user/login" element={<AuthPage role="user" mode="login" />} />
    <Route path="/food-partner/register" element={<AuthPage role="food-partner" mode="register" />} />
    <Route path="/food-partner/login" element={<AuthPage role="food-partner" mode="login" />} />
    <Route path="*" element={<AuthPage role="user" mode="login" />} />
  </Routes>
}
