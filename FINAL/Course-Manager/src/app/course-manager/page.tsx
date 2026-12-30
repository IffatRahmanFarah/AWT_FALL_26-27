"use client";

import { useEffect, useState } from "react";

// ---------- Types ----------
type Course = {
  id: number;
  name: string;
  students: number;
};

// ---------- Starting data (Section 5) ----------
const initialCourses: Course[] = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];

// ---------- Step 1: Header component (Component, JSX) ----------
function Header({ total }: { total: number }) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0 }}>Course Manager ⚛️</h1>
      {/* Requirement 8: { } to display values */}
      <p style={{ margin: "4px 0 0", color: "#555" }}>Total courses: {total}</p>
    </header>
  );
}

// ---------- Step 2: CourseCard component (Props) ----------
type CourseCardProps = {
  name: string;
  students: number;
  onAddStudent: () => void; // Extra challenge 1
  onDelete: () => void; // Extra challenge 2
};

function CourseCard({ name, students, onAddStudent, onDelete }: CourseCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "12px 16px",
        marginBottom: 10,
        background: "#fff",
      }}
    >
      <h3 style={{ margin: "0 0 6px" }}>{name}</h3>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>{students} students</span>
        {/* Step 3: Conditional rendering with && */}
        {students >= 40 && <span style={{ color: "#d9480f", fontWeight: 600 }}>🔥 Popular</span>}
        <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <button onClick={onAddStudent}>+1 student</button>
          <button onClick={onDelete}>Delete</button>
        </span>
      </div>
    </div>
  );
}

// ---------- Main page ----------
export default function CourseManagerPage() {
  // Step 5: courses live in state
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  // Step 6: controlled input
  const [newName, setNewName] = useState("");
  // Step 7: boolean state for Hide / Show
  const [showList, setShowList] = useState(true);
  // Extra challenge 3: search
  const [search, setSearch] = useState("");

  // Step 8: useEffect updates the browser tab title after each render where the count changed
  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses.length]);

  // Step 6: add a course with the spread operator
  function handleAdd() {
    const name = newName.trim();
    if (name === "") return; // Requirement 6: do not add an empty name

    const newCourse: Course = { id: Date.now(), name, students: 0 };
    setCourses([...courses, newCourse]);
    setNewName("");
  }

  // Extra challenge 1: +1 student
  function handleAddStudent(id: number) {
    setCourses(courses.map((c) => (c.id === id ? { ...c, students: c.students + 1 } : c)));
  }

  // Extra challenge 2: delete
  function handleDelete(id: number) {
    setCourses(courses.filter((c) => c.id !== id));
  }

  // Extra challenge 3: filter by search text
  const visibleCourses = courses.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main
      style={{
        maxWidth: 560,
        margin: "40px auto",
        padding: 24,
        fontFamily: "system-ui, sans-serif",
        background: "#f8f9fa",
        borderRadius: 12,
        color: "#222",
      }}
    >
      <Header total={courses.length} />

      {/* Step 6: input + Add button, Step 7: Hide/Show button */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          placeholder="New course name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{ flex: 1, padding: 6 }}
        />
        <button onClick={handleAdd}>Add</button>
        <button onClick={() => setShowList(!showList)}>{showList ? "Hide" : "Show"}</button>
      </div>

      {/* Extra challenge 3: search box */}
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 6, marginBottom: 16, boxSizing: "border-box" }}
      />

      {/* Step 7: ternary ? : to show or hide the list */}
      {showList ? (
        courses.length === 0 ? (
          // Extra challenge 4: empty message
          <p>No courses yet</p>
        ) : visibleCourses.length === 0 ? (
          <p>No courses match “{search}”</p>
        ) : (
          // Step 4: render the list with .map() and a key
          visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              name={course.name}
              students={course.students}
              onAddStudent={() => handleAddStudent(course.id)}
              onDelete={() => handleDelete(course.id)}
            />
          ))
        )
      ) : (
        <p style={{ color: "#888" }}>List is hidden</p>
      )}
    </main>
  );
}
