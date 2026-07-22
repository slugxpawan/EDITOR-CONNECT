import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-amber-400">
            EditorConnect
          </h2>

          <p className="text-zinc-500 mt-2">
            Connecting creators with professional video editors.
          </p>
        </div>

        <div className="flex gap-6 mt-6 md:mt-0 text-zinc-400">

          <Link to="/">Home</Link>

          <Link to="/jobs">Jobs</Link>

          <Link to="/login">Login</Link>

          <Link to="/register">Register</Link>

        </div>

      </div>

      <div className="border-t border-white/10 py-5 text-center text-zinc-500">
        © 2026 EditorConnect. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;