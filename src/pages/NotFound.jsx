import { NavLink } from 'react-router-dom'

function NotFound() {
  return (
    <div className="bg-slate-50">
      <section className="px-4 py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Page not found</h2>
          <p className="mt-2 text-sm text-slate-600">
            The page you’re looking for doesn’t exist. Use the menu or go back home.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <NavLink
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Go to Home
            </NavLink>
            <NavLink
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-emerald-500 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NotFound

