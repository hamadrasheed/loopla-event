"use client";

import { useState, useEffect } from "react";

type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
};

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [sortByDate, setSortByDate] = useState(false); // false = sort by title

  const fetchEvents = async () => {
    const sortParam = sortByDate ? "date" : "title";
    const res = await fetch(`/api/events?sort=${sortParam}`);
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    fetchEvents();
  }, [sortByDate]); // refetch whenever sort changes

  const toggleSort = () => {
    setSortByDate(prev => !prev);
  };

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Upcoming Events</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full p-2 mb-4 border rounded-xl shadow-sm"
      />

      {/* Sort Button */}
      <button
        onClick={toggleSort}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        {sortByDate ? "Sort by Title" : "Sort by Date"}
      </button>

      {/* Events List */}
      <ul className="space-y-4">
        {filteredEvents.map(event => (
          <li
            key={event.id}
            className="p-4 border rounded-xl shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="text-gray-600">{event.date}</p>
            <p className="text-gray-800">{event.location}</p>
          </li>
        ))}
      </ul>

      {filteredEvents.length === 0 && (
        <p className="text-gray-500 text-center mt-6">No events found.</p>
      )}
    </main>
  );
}
