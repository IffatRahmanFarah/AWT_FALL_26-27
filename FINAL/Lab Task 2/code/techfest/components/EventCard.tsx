import Link from "next/link";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export default function EventCard({ event }: { event: (typeof events)[number] }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <div>
        <CategoryBadge category={event.category} />
      </div>
      <h3 className="text-lg font-bold">{event.title}</h3>
      <p className="text-sm text-gray-600">{event.date} | {event.venue}</p>
      <SeatsBar booked={event.booked} seats={event.seats} />

      {isFull ? (
        <button
          disabled
          className="mt-auto rounded-lg py-2 font-medium text-gray-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Sold out
        </button>
      ) : (
        <Link
          href="/techfest/register"
          className="mt-auto rounded-lg bg-blue-600 py-2 text-center font-medium text-white hover:bg-blue-700"
        >
          Book
        </Link>
      )}
    </div>
  );
}
