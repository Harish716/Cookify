import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 justify-center mt-6">
      <input
        type="text"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 rounded w-80"
      />
      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Search
      </button>
    </form>
  );
}
