import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-xl font-bold">
          Slab 1 Project
        </h1>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>

          <Link to="/translator" className="hover:text-yellow-300">
            Translator
          </Link>

          <Link to="/generator" className="hover:text-yellow-300">
            Generator
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;