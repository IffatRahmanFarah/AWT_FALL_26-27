"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { categories, events } from "../data";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const visible =
    selected === "All" ? events : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Events</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelected(c)}
            className={
              selected === c
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm text-white"
                : "rounded-full border border-blue-600 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50"
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
