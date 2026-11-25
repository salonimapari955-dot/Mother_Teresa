import { SITE_NAME, SITE_TAGLINE } from '../constants/site'

function HomePage() {
  return (
    <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        {SITE_NAME}
      </h1>
      <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
        {SITE_TAGLINE}
      </p>
    </section>
  )
}

export default HomePage
