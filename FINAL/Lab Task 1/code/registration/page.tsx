import Link from "next/link";
import { student } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: all prerequisites must be completed.</li>
        <li>Seat limit: a course can have at most 40 students.</li>
        <li>Credit limit: total credits must be 17 or less.</li>
      </ol>

      <Link href="/registration/register">
        <button>Start Registration</button>
      </Link>
    </div>
  );
}
