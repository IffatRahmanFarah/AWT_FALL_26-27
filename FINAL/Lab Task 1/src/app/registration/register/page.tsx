"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          `${MAX_SEATS - course.enrolled} seats left`
        )}
      </td>
      <td>
        <button onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div>
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              {c.code} - {c.name} ({c.credits} cr){" "}
              <button onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p>
        <b>Total credits: {totalCredits} / {MAX_CREDITS}</b>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function showError(text: string) {
    setMessage(text);
    setIsError(true);
  }

  function showSuccess(text: string) {
    setMessage(text);
    setIsError(false);
  }

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.find((c) => c.code === code)) {
      showError(`You have already taken ${code}.`);
      return;
    }

    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      showError(`Cannot take ${code}. Prerequisite not completed: ${missing}.`);
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      showError(`${code} is FULL (40/40).`);
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      showError(`Cannot take ${code}. Credit limit is 17 (you have ${totalCredits} cr).`);
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    showSuccess(`${code} registered successfully.`);
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    showSuccess(`${code} dropped.`);
  }

  return (
    <div>
      <h1>Course Registration</h1>
      <p>
        {student.name} ({student.id})
      </p>

      {message && <p className={isError ? "error" : "success"}>{message}</p>}

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
    </div>
  );
}
