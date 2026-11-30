import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="text-2xl font-bold tracking-wide text-white">
            BOOK STORE
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Find your next favorite read, explore new ideas, and share the joy
            of books.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" to="/">Home</Link></li>
            <li><Link className="transition hover:text-white" to="/books">Browse books</Link></li>
            <li><Link className="transition hover:text-white" to="/contact">Contact us</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-white">Help</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" to="/contact">Customer support</Link></li>
            <li><Link className="transition hover:text-white" to="/login">Sign in</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white">Get in touch</h2>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Have a question or a book recommendation? We would love to hear
            from you.
          </p>
          <Link
            className="mt-4 inline-block text-sm font-semibold text-white underline decoration-slate-500 underline-offset-4 transition hover:decoration-white"
            to="/contact"
          >
            Contact our team
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-slate-500 lg:px-10">
          &copy; {new Date().getFullYear()} Book Store. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
