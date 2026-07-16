import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="relative">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chocolates..."
            className="w-full border border-gray-300 rounded-full py-4 pl-14 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <FaSearch className="absolute left-5 top-5 text-gray-400 text-xl" />

        </div>

      </div>
    </section>
  );
}

export default SearchBar;